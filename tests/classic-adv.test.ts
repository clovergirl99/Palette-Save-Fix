import { describe, expect, test } from 'bun:test'
import { compileOverflowPacket, compileThemeProject } from '../src/compiler/compiler'
import { COMMON_PART_PRESETS, targetForKnownRole } from '../src/presets/common-parts'
import { packForId, packDefaultPresetIdsForLayout, packCompatiblePresetIds, selectCompatibleRecipe, VN_CLASSIC_ADV, VN_LONG_FORM } from '../src/presets/style-library'
import { normalizePacket, normalizeState } from '../src/project/migrations'
import { createStylePacket, PROJECT_VERSION, STATE_VERSION } from '../src/project/model'
import { ProjectStore } from '../src/project/store'
import { compileDimension } from '../src/project/values'
import { buildCodeAudit } from '../src/ui/code-audit'

const classic = COMMON_PART_PRESETS.find((preset) => preset.id === VN_CLASSIC_ADV)!

describe('Classic ADV and reusable overflow', () => {
  test('native overflow writes nothing; invalid serialized values cannot author CSS', () => {
    const packet = createStylePacket('overflow')
    if (packet.type !== 'overflow') throw new Error('Expected Overflow')
    expect(compileOverflowPacket(packet)).toBe('')
    const restored = normalizePacket({ ...packet, x: 'hidden', y: 'auto', overscrollY: 'contain', scrollbarWidth: 'thin' })
    if (restored?.type !== 'overflow') throw new Error('Expected Overflow')
    expect(compileOverflowPacket(restored)).toBe('overflow-x: hidden;\noverflow-y: auto;\noverscroll-behavior-y: contain;\nscrollbar-width: thin;')
    const invalid = normalizePacket({ ...packet, x: 'auto; color:red', y: 'garbage', overscrollY: 'garbage', scrollbarWidth: 'garbage' })
    if (invalid?.type !== 'overflow') throw new Error('Expected Overflow')
    expect(compileOverflowPacket(invalid)).toBe('')
  })

  test('sparse overflow ownership and code audit keep a single declaration editable', () => {
    const store = new ProjectStore()
    const packet = createStylePacket('overflow')
    if (packet.type !== 'overflow') throw new Error('Expected Overflow')
    packet.x = 'hidden'; packet.y = 'auto'; packet.overscrollY = 'contain'; packet.scrollbarWidth = 'thin'; packet.editedFields = ['y']
    store.upsertPacket(targetForKnownRole('assistant.content.mount'), packet)
    const css = compileThemeProject(store.activeProject)
    expect(css).toContain('overflow-y: auto !important;')
    expect(css).not.toContain('overflow-x:')
    expect(css).not.toContain('overscroll-behavior-y:')
    expect(css).not.toContain('scrollbar-width:')
    const blocks = buildCodeAudit(store.activeProject)
    expect(blocks.some((block) => block.css.includes('overflow-y: auto'))).toBe(true)
  })

  test('chat units compile against the measured composer clearance and persist with viewport containment', () => {
    expect(compileDimension({ mode: 'fixed', value: 40, unit: 'chat%' })).toBe('max(0px, calc((100cqh - var(--lcs-input-safe-zone, 100px) - 24px) * 0.4))')
    expect(compileDimension({ mode: 'fixed', value: 60, unit: 'dvh' })).toBe('60dvh')
    expect(compileDimension({ mode: 'fixed', value: 80, unit: 'cqh' })).toBe('80cqh')
    const store = new ProjectStore()
    for (const step of classic.steps) {
      const target = targetForKnownRole(step.role)
      for (const packet of step.createPackets()) store.upsertPacket(target, packet, 'normal', 'base')
      for (const packet of step.createMobilePackets?.() ?? []) store.upsertPacket(target, packet, 'normal', 'mobile')
    }
    const target = targetForKnownRole('assistant.content.mount')
    const overflow = store.activeProject.componentOverrides.find((entry) => entry.target.selector === target.selector)!.states.normal.find((packet) => packet.type === 'overflow')!
    store.setRecipeSlots([{ id: 'adv-overflow', target, type: 'overflow', scope: 'base', layers: [{ presetId: VN_CLASSIC_ADV, packet: overflow }] }])
    const snapshot = normalizeState(JSON.parse(JSON.stringify(store.snapshot)))
    expect(snapshot.version).toBe(STATE_VERSION)
    expect(snapshot.projects[0].version).toBe(PROJECT_VERSION)
    expect(snapshot.projects[0].recipeSlots[0].layers[0].packet).toEqual(overflow)
    const css = compileThemeProject(snapshot.projects[0])
    expect(css).toContain('container-type: size !important;')
    expect(css).toContain('overflow-y: auto !important;')
    expect(css).toContain('max-height: none !important;')
    expect(css).toContain('mask-image: none !important;')
    expect(css).toContain('100cqh - var(--lcs-input-safe-zone, 100px)')
    expect(css).toContain('@media (max-width: 720px)')
    expect(snapshot.projects[0].customCss).toBe('')
  })

  test('v46 cinematic projects migrate without automatically acquiring Classic ADV', () => {
    const store = new ProjectStore()
    const legacy = COMMON_PART_PRESETS.find((preset) => preset.id === 'visual-novel-stage')!
    for (const step of legacy.steps) for (const packet of step.createPackets()) store.upsertPacket(targetForKnownRole(step.role), packet)
    const old = { ...store.snapshot, version: 46, projects: [{ ...store.activeProject, version: 46 }] }
    const restored = normalizeState(old)
    expect(restored.version).toBe(47)
    expect(restored.projects[0].version).toBe(47)
    expect(restored.projects[0].componentOverrides.map((entry) => entry.target.selector)).toEqual(store.activeProject.componentOverrides.map((entry) => entry.target.selector))
    expect(compileThemeProject(restored.projects[0])).not.toContain('100cqh - var(--lcs-input-safe-zone')
  })

  test('only normal assistant Bubble prose owns the new scroll frame', () => {
    const scrollRoles = classic.steps.filter((step) => step.createPackets().some((packet) => packet.type === 'overflow'))
    expect(scrollRoles.map((step) => step.role)).toEqual(['assistant.content.mount'])
    const target = targetForKnownRole('assistant.content.mount')
    expect(target.selector).toContain(':not([data-part="user"])')
    expect(target.selector).toContain(':has(> [data-component="MessageContent"])')
    expect(classic.steps.some((step) => step.role === 'assistant.meta.row')).toBe(true)
    expect(classic.steps.some((step) => step.role === 'assistant.long.viewport')).toBe(true)
    expect(classic.steps.some((step) => step.role === 'assistant.long.toggle')).toBe(true)
  })

  test('seamless scene authors a single outer boundary and local nameplate without changing the scroll owner', () => {
    const store = new ProjectStore()
    for (const step of classic.steps) {
      const target = targetForKnownRole(step.role)
      for (const packet of step.createPackets()) store.upsertPacket(target, packet, 'normal', 'base')
      for (const packet of step.createMobilePackets?.() ?? []) store.upsertPacket(target, packet, 'normal', 'mobile')
    }
    const css = compileThemeProject(store.activeProject)
    expect(css).toContain('max-width: 800px !important;')
    expect(css).toContain('object-fit: cover !important;')
    expect(css).toContain('mask-image: linear-gradient(to bottom, #000 0%, #000 45%, transparent 100%) !important;')
    const packets = (role: Parameters<typeof targetForKnownRole>[0]) => classic.steps.find((step) => step.role === role)!.createPackets()
    expect(packets('assistant.meta.row').find(p => p.type === 'position')?.mode).toBe('anchored')
    for (const role of ['assistant.meta.row','assistant.content.mount','assistant.swipes','assistant.actions.pill','assistant.thinking.toggle'] as const) {
      expect(packets(role).find(p => p.type === 'border')?.width).toBe(0)
    }
    expect(css).not.toContain('position: fixed')
  })

  test('legacy VN remains selectable without stacking competing scene ownership', () => {
    const pack = packForId('visual-novel')!
    const defaults = packDefaultPresetIdsForLayout(pack, 'bubble')
    expect(defaults).toContain(VN_CLASSIC_ADV)
    for (const id of VN_LONG_FORM) expect(defaults).not.toContain(id)
    expect(packCompatiblePresetIds(pack, 'bubble')).toContain('visual-novel-stage')
    expect(packCompatiblePresetIds(pack, 'minimal')).not.toContain(VN_CLASSIC_ADV)
    const selected = new Set<string>([...defaults])
    selectCompatibleRecipe(selected, 'visual-novel-stage')
    expect(selected.has(VN_CLASSIC_ADV)).toBe(false)
    selectCompatibleRecipe(selected, 'visual-novel-hud')
    expect(selected.has('visual-novel-stage')).toBe(true)
    selectCompatibleRecipe(selected, VN_CLASSIC_ADV)
    expect(selected.has('visual-novel-stage')).toBe(false)
    expect(selected.has('visual-novel-hud')).toBe(false)
    expect(selected.has('visual-novel-prose')).toBe(true)
  })
})
