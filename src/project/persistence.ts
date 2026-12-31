import type { SpindleFrontendContext } from 'lumiverse-spindle-types'
import type { ThemeStudioState } from './model'
import { portableRandomUUID } from '../utils/random-id'
import { DIRECT_SAVE_CHARS, MAX_SAVE_CHARS, SAVE_CHUNK_CHARS } from './save-transfer'

interface StateLoadedMessage {
  type: 'theme_studio:state_loaded'
  requestId: string
  state: unknown
}

interface StateSavedMessage {
  type: 'theme_studio:state_saved'
  requestId: string
}

interface StateErrorMessage {
  type: 'theme_studio:state_error'
  requestId: string
  error: string
}

type BackendMessage = StateLoadedMessage | StateSavedMessage | StateErrorMessage

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isBackendMessage(value: unknown): value is BackendMessage {
  return isRecord(value)
    && typeof value.type === 'string'
    && value.type.startsWith('theme_studio:')
    && typeof value.requestId === 'string'
}

class StorageTimeout extends Error {}

export class ProjectPersistence {
  private failed = false
  private saveTimer: ReturnType<typeof setTimeout> | null = null
  private pendingState: ThemeStudioState | null = null
  private inFlight: Promise<void> | null = null
  private readonly pending = new Map<string, {
    resolve(value: unknown): void
    reject(error: Error): void
    timer: ReturnType<typeof setTimeout>
  }>()
  private readonly unsubscribe: () => void

  constructor(private readonly ctx: SpindleFrontendContext, private readonly onStatus?: (status: 'saving' | 'saved' | 'error', message?: string) => void) {
    this.unsubscribe = ctx.onBackendMessage((payload) => {
      if (!isBackendMessage(payload)) return
      const request = this.pending.get(payload.requestId)
      if (!request) return
      this.pending.delete(payload.requestId)
      clearTimeout(request.timer)
      if (payload.type === 'theme_studio:state_error') request.reject(new Error(payload.error))
      else request.resolve(payload.type === 'theme_studio:state_loaded' ? payload.state : undefined)
    })
  }

  load(): Promise<unknown> {
    return this.request({ type: 'theme_studio:load_state' })
  }

  scheduleSave(state: ThemeStudioState): void {
    if (!this.pendingState && !this.inFlight) this.onStatus?.('saving')
    this.pendingState = structuredClone(state)
    if (this.saveTimer) clearTimeout(this.saveTimer)
    this.saveTimer = setTimeout(() => {
      this.saveTimer = null
      void this.flush().catch((error) => console.error('[Theme Studio] Save failed', error))
    }, 350)
  }

  async flush(): Promise<void> {
    if (this.saveTimer) {
      clearTimeout(this.saveTimer)
      this.saveTimer = null
    }
    if (this.inFlight) return this.inFlight
    if (!this.pendingState) return
    if (this.failed) this.onStatus?.('saving')
    this.failed = false
    const work = this.drain()
    this.inFlight = work
    try { await work } finally { if (this.inFlight === work) this.inFlight = null }
  }

  private async drain(): Promise<void> {
    while (this.pendingState) {
      const state = this.pendingState
      this.pendingState = null
      try {
        try {
          await this.save(state)
        } catch (error) {
          // Restart with a fresh transfer ID. A lost acknowledgement may
          // mean the worker already accepted the last chunk.
          if (!(error instanceof StorageTimeout)) throw error
          if (this.pendingState) continue
          await this.save(state)
        }
        if (!this.pendingState) this.onStatus?.('saved')
      }
      catch (error) {
        if (!this.pendingState) this.pendingState = state
        this.failed = true
        this.onStatus?.('error', error instanceof Error ? error.message : String(error))
        throw error
      }
    }
  }

  private async save(state: ThemeStudioState): Promise<void> {
    const serialized = JSON.stringify(state)
    if (serialized.length > MAX_SAVE_CHARS) throw new Error('Palette collection exceeds the safe save size. Export a full themes backup before splitting the collection.')
    if (serialized.length <= DIRECT_SAVE_CHARS) { await this.request({ type: 'theme_studio:save_state', state }); return }
    const transferId = portableRandomUUID()
    try {
      await this.request({ type: 'theme_studio:save_state_begin', transferId, length: serialized.length, count: Math.ceil(serialized.length / SAVE_CHUNK_CHARS) })
      for (let index = 0, start = 0; start < serialized.length; index++, start += SAVE_CHUNK_CHARS) {
        await this.request({ type: 'theme_studio:save_state_chunk', transferId, index, data: serialized.slice(start, start + SAVE_CHUNK_CHARS) })
      }
      await this.request({ type: 'theme_studio:save_state_commit', transferId })
    } catch (error) {
      // Abort is best-effort; preserve the snapshot for a retry even if disconnected.
      try { this.ctx.sendToBackend({ type: 'theme_studio:save_state_abort', transferId, requestId: portableRandomUUID() }) } catch {}
      throw error
    }
  }

  async destroy(): Promise<void> {
    try {
      await this.flush()
    } finally {
      this.unsubscribe()
      for (const request of this.pending.values()) { clearTimeout(request.timer); request.reject(new Error('Theme Studio unloaded')) }
      this.pending.clear()
    }
  }

  private request(payload: Record<string, unknown>): Promise<unknown> {
    const requestId = portableRandomUUID()
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        const pending = this.pending.get(requestId)
        if (!pending) return
        this.pending.delete(requestId)
        pending.reject(new StorageTimeout('Palette storage request timed out during ' + String(payload.type).replace('theme_studio:', '') + '. Check your connection and retry.'))
      }, payload.type === 'theme_studio:save_state_commit' || payload.type === 'theme_studio:load_state' ? 30_000 : 10_000)
      this.pending.set(requestId, { resolve, reject, timer })
      try { this.ctx.sendToBackend({ ...payload, requestId }) }
      catch (error) { clearTimeout(timer); this.pending.delete(requestId); reject(error instanceof Error ? error : new Error(String(error))) }
    })
  }
}
