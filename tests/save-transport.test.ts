import { describe, expect, test } from 'bun:test'
import type { SpindleFrontendContext } from 'lumiverse-spindle-types'
import { createInitialState } from '../src/project/model'
import { ProjectPersistence } from '../src/project/persistence'
import { SaveTransfers, SAVE_CHUNK_CHARS, MAX_SAVE_CHARS } from '../src/project/save-transfer'
import { loadDurableState, saveDurableState, STATE_PATH, PREVIOUS_PATH, type UserFiles } from '../src/project/durable-state'

function memoryFiles() {
  const data = new Map<string, string>()
  let failWrite: string | null = null
  let failMove = false
  const files: UserFiles = {
    async exists(path) { return data.has(path) },
    async read(path) { if (!data.has(path)) throw new Error('Not found'); return data.get(path)! },
    async write(path, text) { if (path === failWrite) { data.set(path, text.slice(0, 20)); throw new Error('Interrupted write') }; data.set(path, text) },
    async move(from, to) { if (failMove && to === STATE_PATH) throw new Error('Interrupted before replacement'); if (!data.has(from)) throw new Error('Not found'); data.set(to, data.get(from)!); data.delete(from) },
  }
  return { files, data, interruptWrite(path: string | null) { failWrite = path }, interruptMove(value: boolean) { failMove = value } }
}

describe('large Palette save compatibility', () => {
  test('a collection over 4 MiB saves and reloads through bounded messages without losing Unicode', async () => {
    const m = memoryFiles(), assembler = new SaveTransfers()
    let listener: (payload: unknown) => void = () => {}
    let maxMessage = 0, sent = 0
    const ctx = {
      onBackendMessage(fn: (payload: unknown) => void) { listener = fn; return () => { listener = () => {} } },
      sendToBackend(payload: Record<string, unknown>) {
        const bytes = Buffer.byteLength(JSON.stringify({ type: 'SPINDLE_BACKEND_MSG', extensionId: 'fixture', payload }))
        maxMessage = Math.max(maxMessage, bytes); sent++
        if (bytes > 4 * 1024 * 1024) throw new Error('APK dropped oversized message')
        queueMicrotask(async () => {
          try {
            if (payload.type === 'theme_studio:load_state') { listener({ type: 'theme_studio:state_loaded', requestId: payload.requestId, state: await loadDurableState(m.files, 'user') }); return }
            if (payload.type === 'theme_studio:save_state') await saveDurableState(m.files, 'user', payload.state)
            else await assembler.handle('user', payload, state => saveDurableState(m.files, 'user', state))
            listener({ type: 'theme_studio:state_saved', requestId: payload.requestId })
          } catch (error) { listener({ type: 'theme_studio:state_error', requestId: payload.requestId, error: String(error) }) }
        })
      },
    } as unknown as SpindleFrontendContext
    const p = new ProjectPersistence(ctx)
    try {
      const state = createInitialState()
      state.projects[0].customCss = ('x'.repeat(65535) + '💗').repeat(80)
      expect(Buffer.byteLength(JSON.stringify(state))).toBeGreaterThan(4 * 1024 * 1024)
      p.scheduleSave(state); await p.flush()
      const restored = await p.load() as typeof state
      expect(restored.projects[0].customCss === state.projects[0].customCss).toBe(true)
      expect(maxMessage).toBeLessThan(1024 * 1024)
      expect(sent).toBe(Math.ceil(JSON.stringify(state).length / SAVE_CHUNK_CHARS) + 3)
    } finally { await p.destroy(); assembler.destroy() }
  })

  test('failed saves retain their snapshot and can be retried', async () => {
    let listener: (payload: unknown) => void = () => {}, attempts = 0
    const ctx = {
      onBackendMessage(fn: (payload: unknown) => void) { listener = fn; return () => {} },
      sendToBackend(payload: Record<string, unknown>) {
        attempts++
        queueMicrotask(() => listener({ type: attempts === 1 ? 'theme_studio:state_error' : 'theme_studio:state_saved', requestId: payload.requestId, error: 'Temporary storage error' }))
      },
    } as unknown as SpindleFrontendContext
    const status: string[] = []
    const p = new ProjectPersistence(ctx, s => status.push(s))
    p.scheduleSave(createInitialState())
    await expect(p.flush()).rejects.toThrow('Temporary storage error')
    await p.flush()
    expect(attempts).toBe(2)
    expect(status).toEqual(['saving', 'error', 'saving', 'saved'])
    await p.destroy()
  })

  test('incomplete transfers and cross-user commits never replace existing data', async () => {
    const a = new SaveTransfers(); let writes = 0
    const save = async () => { writes++ }
    try {
      await a.handle('alice', { type: 'theme_studio:save_state_begin', transferId: 'transfer-one', length: 100, count: 1 }, save)
      await expect(a.handle('bob', { type: 'theme_studio:save_state_commit', transferId: 'transfer-one' }, save)).rejects.toThrow('expired')
      await expect(a.handle('alice', { type: 'theme_studio:save_state_commit', transferId: 'transfer-one' }, save)).rejects.toThrow('incomplete')
      expect(writes).toBe(0)
    } finally { a.destroy() }
  })

  test('transfer limits, ordering and expiry are enforced', async () => {
    let now = 0
    const a = new SaveTransfers(() => now), save = async () => {}
    try {
      await expect(a.handle('user', { type: 'theme_studio:save_state_begin', transferId: 'transfer-large', length: MAX_SAVE_CHARS + 1, count: 1 }, save)).rejects.toThrow()
      await a.handle('user', { type: 'theme_studio:save_state_begin', transferId: 'transfer-ok', length: SAVE_CHUNK_CHARS + 1, count: 2 }, save)
      await expect(a.handle('user', { type: 'theme_studio:save_state_chunk', transferId: 'transfer-ok', index: 1, data: 'x' }, save)).rejects.toThrow('out-of-order')
      now = 61000
      await expect(a.handle('user', { type: 'theme_studio:save_state_commit', transferId: 'transfer-ok' }, save)).rejects.toThrow('expired')
    } finally { a.destroy() }
  })
})

describe('verified file replacement', () => {
  test('a successful save keeps a previous good collection', async () => {
    const m = memoryFiles(), old = createInitialState(), next = createInitialState()
    old.projects[0].name = 'Previous'; next.projects[0].name = 'Current'
    m.data.set(STATE_PATH, JSON.stringify(old))
    await saveDurableState(m.files, 'user', next)
    expect((await loadDurableState(m.files, 'user') as typeof next).projects[0].name).toBe('Current')
    expect(JSON.parse(m.data.get(PREVIOUS_PATH)!).projects[0].name).toBe('Previous')
  })
  test('an interrupted pending-file write leaves the live collection intact', async () => {
    const m = memoryFiles(), old = createInitialState(); old.projects[0].name = 'Keep me'
    m.data.set(STATE_PATH, JSON.stringify(old)); m.interruptWrite('theme-studio/projects.pending.json')
    await expect(saveDurableState(m.files, 'user', createInitialState())).rejects.toThrow('Interrupted')
    expect((await loadDurableState(m.files, 'user') as typeof old).projects[0].name).toBe('Keep me')
  })
  test('an interrupted final replacement leaves the live collection intact', async () => {
    const m = memoryFiles(), old = createInitialState(); old.projects[0].name = 'Still saved'
    m.data.set(STATE_PATH, JSON.stringify(old)); m.interruptMove(true)
    await expect(saveDurableState(m.files, 'user', createInitialState())).rejects.toThrow('Interrupted')
    expect((await loadDurableState(m.files, 'user') as typeof old).projects[0].name).toBe('Still saved')
  })
  test('damaged live files recover from the previous copy; unrecoverable errors are not empty collections', async () => {
    const m = memoryFiles(), old = createInitialState(); old.projects[0].name = 'Recovered'
    m.data.set(STATE_PATH, '{broken'); m.data.set(PREVIOUS_PATH, JSON.stringify(old))
    expect((await loadDurableState(m.files, 'user') as typeof old).projects[0].name).toBe('Recovered')
    m.data.delete(PREVIOUS_PATH)
    await expect(loadDurableState(m.files, 'user')).rejects.toThrow('preserved')
    expect(m.data.get(STATE_PATH)).toBe('{broken')
  })
  test('a genuine first install remains distinct from a storage permission failure', async () => {
    const m = memoryFiles()
    expect(await loadDurableState(m.files, 'user')).toBeNull()
    m.files.exists = async () => { throw new Error('Permission denied') }
    await expect(loadDurableState(m.files, 'user')).rejects.toThrow('Permission denied')
  })
})

test('a dropped chunk acknowledgement retries with a fresh transfer and saves once', async () => {
  const assembler = new SaveTransfers()
  const ids = new Set<unknown>()
  let receive: (message: unknown) => void = () => {}
  let dropped = false, writes = 0
  const ctx = {
    onBackendMessage(fn: typeof receive) { receive = fn; return () => {} },
    sendToBackend(payload: Record<string, unknown>) {
      if (payload.type === 'theme_studio:save_state_begin') ids.add(payload.transferId)
      void assembler.handle('user', payload, async () => { writes++ }).then(() => {
        if (payload.type === 'theme_studio:save_state_chunk' && !dropped) {
          dropped = true
          return
        }
        receive({ type: 'theme_studio:state_saved', requestId: payload.requestId })
      })
    },
  } as unknown as SpindleFrontendContext
  const p = new ProjectPersistence(ctx)
  try {
    const state = createInitialState()
    state.projects[0].customCss = 'x'.repeat(SAVE_CHUNK_CHARS + 1)
    p.scheduleSave(state)
    await p.flush()
    expect(ids.size).toBe(2)
    expect(writes).toBe(1)
  } finally { assembler.destroy(); await p.destroy() }
}, 15000)
