import type { SpindleFrontendContext } from 'lumiverse-spindle-types'

/** Device identity, never viewport width: narrow desktop windows stay inactive. */
export function isMobileClient(
  ctx: Pick<SpindleFrontendContext, 'client'>,
  device: { userAgent: string; platform: string; maxTouchPoints: number } | undefined = globalThis.navigator,
): boolean {
  try {
    if (ctx.client?.getInfo) return ctx.client.getInfo().isMobile
  } catch {
    // Older hosts may not expose client identity yet.
  }
  if (!device) return false
  return /Android|iPhone|iPad|iPod/i.test(device.userAgent)
    || (device.platform === 'MacIntel' && device.maxTouchPoints > 1)
}
