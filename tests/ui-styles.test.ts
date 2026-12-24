import { describe, expect, test } from 'bun:test'
import { assembleStyleFragments } from '../src/ui/styles/assemble'
import { THEME_STUDIO_CSS } from '../src/ui/styles'

describe('Palette UI stylesheet composition', () => {
  test('retains explicit cascade order across feature modules', () => {
    const foundation = [[100, '.control { color: red; }'], [300, '.control { color: blue; }']] as const
    const feature = [[200, '@media (max-width: 600px) { .control { color: green; } }']] as const
    expect(assembleStyleFragments(feature, foundation)).toBe([
      foundation[0][1], feature[0][1], foundation[1][1],
    ].join('\n'))
    expect(foundation.map(([order]) => order)).toEqual([100, 300])
  })

  test('rejects accidental reuse of a cascade position', () => {
    expect(() => assembleStyleFragments([[100, '.a {}']], [[100, '.b {}']]))
      .toThrow('Duplicate Palette stylesheet fragment: 100')
  })

  test('keeps host-owned viewport rules, mobile density and library presentations', () => {
    expect(THEME_STUDIO_CSS).toContain('.ts-tab-host > .ts-studio-mount')
    expect(THEME_STUDIO_CSS).toContain('.ts-floating-editor-body > .ts-studio-mount')
    expect(THEME_STUDIO_CSS).toContain('--ts-mobile-scroll-gutter:18px')
    expect(THEME_STUDIO_CSS).toContain('[data-mobile-density="80"]')
    expect(THEME_STUDIO_CSS).toContain('[data-mobile-density="60"]')
    expect(THEME_STUDIO_CSS).toContain('.ts-style-library-root-docked .ts-pack-workspace')
    expect(THEME_STUDIO_CSS).toContain('.ts-library-results.is-mobile-browse-collapsed')
    expect(THEME_STUDIO_CSS).toContain('@keyframes ts-slot-arrive')
    expect(THEME_STUDIO_CSS).not.toContain('--ts-mobile-density-width')
  })
})
