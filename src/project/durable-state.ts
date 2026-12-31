export const STATE_PATH = 'theme-studio/projects.json'
export const PREVIOUS_PATH = 'theme-studio/projects.previous.json'
const NEXT_PATH = 'theme-studio/projects.pending.json'
const PREVIOUS_NEXT_PATH = 'theme-studio/projects.previous.pending.json'

export interface UserFiles {
  exists(path: string, userId?: string): Promise<boolean>
  read(path: string, userId?: string): Promise<string>
  write(path: string, data: string, userId?: string): Promise<void>
  move(from: string, to: string, userId?: string): Promise<void>
}
function parse(raw: string): unknown {
  const value: unknown = JSON.parse(raw)
  if (!value || typeof value !== 'object' || !Array.isArray((value as { projects?: unknown }).projects) || !(value as { projects: unknown[] }).projects.length) throw new Error('Saved Palette collection is invalid')
  return value
}
export async function loadDurableState(files: UserFiles, userId: string): Promise<unknown> {
  let failure: unknown
  let found = false
  for (const path of [STATE_PATH, PREVIOUS_PATH, NEXT_PATH]) {
    // Storage errors are not equivalent to a genuinely absent first-install file.
    const exists = await files.exists(path, userId)
    if (!exists) continue
    found = true
    try { return parse(await files.read(path, userId)) } catch (error) { failure = error }
  }
  if (found) throw new Error(`Palette could not read its saved collection. Existing files were preserved. ${String((failure as Error)?.message || failure)}`)
  return null
}
/** Stage and verify new data; only a completed rename replaces the live collection. */
export async function saveDurableState(files: UserFiles, userId: string, state: unknown): Promise<void> {
  const raw = JSON.stringify(state)
  parse(raw)
  const stage = async (path: string, text: string) => {
    await files.write(path, text, userId)
    if (await files.read(path, userId) !== text) throw new Error('Palette save verification failed; previous projects were preserved')
  }

  if (await files.exists(STATE_PATH, userId)) {
    const previous = await files.read(STATE_PATH, userId)
    // A lost commit reply can cause a retry. Preserve the distinct backup.
    if (previous === raw) return
    let valid = false
    try { parse(previous); valid = true } catch { /* Keep an existing good backup when the live file is damaged. */ }
    if (valid) {
      await stage(PREVIOUS_NEXT_PATH, previous)
      await files.move(PREVIOUS_NEXT_PATH, PREVIOUS_PATH, userId)
    }
  }
  await stage(NEXT_PATH, raw)
  await files.move(NEXT_PATH, STATE_PATH, userId)
}
