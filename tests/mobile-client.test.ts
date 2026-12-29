import { describe, expect, test } from 'bun:test'
import type { SpindleFrontendContext } from 'lumiverse-spindle-types'
import { isMobileClient } from '../src/utils/mobile-client'
import { setup } from '../src/frontend'

const desktop = { userAgent: 'Windows NT 10.0', platform: 'Win32', maxTouchPoints: 10 }
const android = { userAgent: 'Mozilla/5.0 (Linux; Android 15)', platform: 'Linux', maxTouchPoints: 5 }
function host(isMobile: boolean): Pick<SpindleFrontendContext, 'client'> {
  return { client: { getInfo: () => ({ isMobile }) } } as Pick<SpindleFrontendContext, 'client'>
}

describe('mobile-only Palette', () => {
  test('host identity takes precedence over browser hints', () => {
    expect(isMobileClient(host(false), android)).toBe(false)
    expect(isMobileClient(host(true), desktop)).toBe(true)
  })

  test('older hosts support Android, iPhone and desktop-mode iPad', () => {
    expect(isMobileClient({}, android)).toBe(true)
    expect(isMobileClient({}, { ...android, userAgent: 'Mozilla/5.0 (iPhone)' })).toBe(true)
    expect(isMobileClient({}, { userAgent: 'Macintosh', platform: 'MacIntel', maxTouchPoints: 5 })).toBe(true)
    expect(isMobileClient({}, desktop)).toBe(false)
    expect(isMobileClient({}, { userAgent: 'Macintosh', platform: 'MacIntel', maxTouchPoints: 0 })).toBe(false)
    expect(isMobileClient({}, undefined)).toBe(false)
  })

  test('desktop setup and cleanup have no UI, storage or theme side effects', async () => {
    const ctx = new Proxy(host(false), {
      get(target, key) {
        if (key === 'client') return target.client
        throw new Error(`Desktop must not access ${String(key)}`)
      },
    }) as SpindleFrontendContext
    const cleanup = await setup(ctx)
    await cleanup()
  })
})
