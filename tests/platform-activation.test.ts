import { expect, test } from 'bun:test'
import type { SpindleFrontendContext } from 'lumiverse-spindle-types'
import { setup } from '../src/frontend'

for (const platform of ['desktop', 'mobile', 'browser', 'older host']) {
  test(`Palette starts on ${platform} without a device restriction`, async () => {
    const started = new Error('Reached Palette UI startup')
    let readyDeferred = false
    const ctx = {
      uuid: { v4: () => 'test-id' },
      get client() { throw new Error('Startup must not filter device identity') },
      deferReady: () => { readyDeferred = true },
      dom: { addStyle: () => { throw started } },
    } as unknown as SpindleFrontendContext
    await expect(setup(ctx)).rejects.toBe(started)
    expect(readyDeferred).toBe(true)
  })
}
