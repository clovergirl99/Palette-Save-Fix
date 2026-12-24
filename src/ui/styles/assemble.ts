/** A feature-owned CSS fragment and its stable position in the legacy cascade. */
export type StyleFragment = readonly [order: number, css: string]

/** Compose once, without changing the host's stylesheet injection or priority. */
export function assembleStyleFragments(...groups: readonly (readonly StyleFragment[])[]): string {
  const fragments = groups.flat().sort((a, b) => a[0] - b[0])
  for (let index = 1; index < fragments.length; index++) {
    if (fragments[index - 1][0] === fragments[index][0]) {
      throw new Error(`Duplicate Palette stylesheet fragment: ${fragments[index][0]}`)
    }
  }
  return fragments.map(([, css]) => css).join('\n')
}
