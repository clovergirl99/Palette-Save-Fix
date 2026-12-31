/** Keep each frontend message well below Lumiverse's 4 MiB backend-message cap. */
export const SAVE_CHUNK_CHARS = 384 * 1024
export const DIRECT_SAVE_CHARS = 256 * 1024
export const MAX_SAVE_CHARS = 16 * 1024 * 1024
const TTL_MS = 60_000

interface Transfer { userId: string; chunks: string[]; length: number; count: number; received: number; expires: number }

export class SaveTransfers {
  private readonly transfers = new Map<string, Transfer>()
  private readonly timer: ReturnType<typeof setInterval>
  constructor(private readonly now = Date.now) {
    this.timer = setInterval(() => this.prune(), 15_000)
    ;(this.timer as unknown as { unref?: () => void }).unref?.()
  }
  destroy(): void { clearInterval(this.timer); this.transfers.clear() }
  prune(): void { for (const [key, value] of this.transfers) if (value.expires <= this.now()) this.transfers.delete(key) }
  private key(userId: string, id: unknown): string {
    if (typeof id !== 'string' || !/^[a-zA-Z0-9_-]{6,100}$/.test(id)) throw new Error('Invalid save transfer ID')
    return `${userId}:${id}`
  }
  async handle(userId: string, payload: Record<string, unknown>, save: (state: unknown) => Promise<void>): Promise<boolean> {
    if (!['theme_studio:save_state_begin','theme_studio:save_state_chunk','theme_studio:save_state_commit','theme_studio:save_state_abort'].includes(String(payload.type))) return false
    this.prune()
    const key = this.key(userId, payload.transferId)
    if (payload.type === 'theme_studio:save_state_abort') { this.transfers.delete(key); return true }
    if (payload.type === 'theme_studio:save_state_begin') {
      const length = Number(payload.length), count = Number(payload.count)
      if (!Number.isSafeInteger(length) || length < 2 || length > MAX_SAVE_CHARS || !Number.isSafeInteger(count) || count !== Math.ceil(length / SAVE_CHUNK_CHARS)) throw new Error('Palette collection is too large or its transfer is invalid')
      if (this.transfers.has(key)) throw new Error('Save transfer already exists')
      const reserved = [...this.transfers.values()].reduce((n, t) => n + t.length, 0)
      if (this.transfers.size >= 8 || reserved + length > 2 * MAX_SAVE_CHARS) throw new Error('Other Palette saves are in progress. Please retry shortly.')
      this.transfers.set(key, { userId, chunks: [], length, count, received: 0, expires: this.now() + TTL_MS })
      return true
    }
    const transfer = this.transfers.get(key)
    if (!transfer) throw new Error('Save transfer expired; please retry')
    if (payload.type === 'theme_studio:save_state_chunk') {
      const index = Number(payload.index), data = payload.data
      const expectedLength = index === transfer.count - 1 ? transfer.length - index * SAVE_CHUNK_CHARS : SAVE_CHUNK_CHARS
      if (!Number.isSafeInteger(index) || index !== transfer.chunks.length || typeof data !== 'string' || data.length !== expectedLength) throw new Error('Invalid or out-of-order save chunk')
      transfer.chunks.push(data); transfer.received += data.length; transfer.expires = this.now() + TTL_MS
      return true
    }
    if (transfer.chunks.length !== transfer.count || transfer.received !== transfer.length) throw new Error('Save is incomplete; existing projects were not changed')
    const state: unknown = JSON.parse(transfer.chunks.join(''))
    if (!state || typeof state !== 'object' || !Array.isArray((state as { projects?: unknown }).projects)) throw new Error('Invalid Palette state')
    this.transfers.delete(key)
    await save(state)
    return true
  }
}
