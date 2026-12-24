import { describe, expect, test } from 'bun:test'
import { compileThemeProject } from '../src/compiler/compiler'
import { createStylePacket } from '../src/project/model'
import { normalizeState } from '../src/project/migrations'
import { ProjectStore } from '../src/project/store'
import { targetForKnownRole } from '../src/presets/common-parts'
import { INSPECTOR_PROPERTIES, ownsInspectorProperty, releaseInspectorProperty, writeInspectorProperty } from '../src/ui/property-inspector'
const prop = (id: string) => INSPECTOR_PROPERTIES.find(p => p.id === id)!
const target = targetForKnownRole('assistant.content.mount')

describe('Native-value-first inspector ownership', () => {
  test('new edits own only their declaration group and merge into existing identity', () => {
    const store = new ProjectStore()
    const padding = writeInspectorProperty(prop('padding'), '12px 8px')!
    store.upsertPacket(target, padding)
    const css = compileThemeProject(store.activeProject)
    expect(css).toContain('padding: 12px 8px 12px 8px !important;')
    expect(css).not.toContain('gap:')
    expect(css).not.toContain('margin:')
    const gap = writeInspectorProperty(prop('gap'), '4', padding)!
    expect(gap.id).toBe(padding.id)
    expect(gap.editedFields).toEqual(['padding','gap'])
    store.upsertPacket(target, gap)
    const override = store.activeProject.componentOverrides[0]
    const release = releaseInspectorProperty(prop('padding'),gap)!
    store.releasePacketFields(override.id,gap.id,release,'normal','base')
    const restored = normalizeState(store.snapshot).projects[0].componentOverrides[0]
    expect(restored.id).toBe(override.id)
    expect(restored.states.normal[0].id).toBe(padding.id)
    expect(restored.states.normal[0].editedFields).toEqual(['gap'])
    expect(compileThemeProject(store.activeProject)).not.toContain('padding:')
    expect(compileThemeProject(store.activeProject)).toContain('gap: 4px !important;')
    expect(releaseInspectorProperty(prop('gap'),release)).toBe(null)
  })
  test('releasing one legacy full typography group retains all other authored values', () => {
    const packet = createStylePacket('typography')
    if(packet.type!=='typography') throw new Error('Expected typography')
    packet.fontFamily='Georgia'; packet.fontWeight=700; packet.fontSize=20; packet.fontSizeUnit='px'; packet.fontStyle='italic'
    const updated = releaseInspectorProperty(prop('font-size'),packet)!
    expect(ownsInspectorProperty(updated,prop('font-size'))).toBe(false)
    expect(ownsInspectorProperty(updated,prop('font-weight'))).toBe(true)
    const store = new ProjectStore();store.upsertPacket(target,updated)
    const css = compileThemeProject(store.activeProject)
    expect(css).not.toContain('font-size:')
    expect(css).toContain('font-family: Georgia !important;')
    expect(css).toContain('font-weight: 700 !important;')
    expect(css).toContain('font-style: italic !important;')
  })
  test('new size is sparse without unrelated mobile safety or boundary declarations', () => {
    const size = writeInspectorProperty(prop('height'),'40chat%')!
    const store = new ProjectStore(); store.upsertPacket(target,size)
    const css = compileThemeProject(store.activeProject)
    expect(css).toContain('100cqh - var(--lcs-input-safe-zone, 100px) - 24px')
    expect(css).not.toContain('max-height:')
    expect(css).not.toContain('container-type:')
    expect(css).not.toContain('@media')
    const existing = createStylePacket('size')
    expect(writeInspectorProperty(prop('height'),'60px',existing)).toBe(undefined)
  })
  test('color groups preserve text shadow on reset and reject malformed values', () => {
    const packet = createStylePacket('text')
    if(packet.type!=='text') throw new Error('Expected text')
    packet.colorMode='gradient';packet.shadow={x:0,y:2,blur:5,color:'#000000',alpha:0.5}
    const next = releaseInspectorProperty(prop('ink'),packet)!
    const store = new ProjectStore();store.upsertPacket(target,next)
    const css=compileThemeProject(store.activeProject)
    expect(css).not.toContain('background-image:')
    expect(css).not.toContain('text-fill-color:')
    expect(css).toContain('text-shadow:')
    expect(writeInspectorProperty(prop('fill'),'#00ff0055')?.editedFields).toEqual(['mode','solid','gradient','image'])
    expect(writeInspectorProperty(prop('opacity'),'110%')).toBe(undefined)
    expect(writeInspectorProperty(prop('padding'),'1px; color:red')).toBe(undefined)
    expect(writeInspectorProperty(prop('fill'),'url(https://example.org)')).toBe(undefined)
  })
  test('resetting a mobile state never erases normal recipe ownership', () => {
    const store=new ProjectStore();const normal=writeInspectorProperty(prop('opacity'),'75%')!;const hover=writeInspectorProperty(prop('opacity'),'50%')!
    store.upsertPacket(target,normal,'normal','mobile');store.upsertPacket(target,hover,'hover','mobile')
    store.setRecipeSlots([{id:'slot-test',target,type:'opacity',scope:'mobile',layers:[{presetId:'test',packet:normal}]}])
    const id=store.activeProject.componentOverrides[0].id
    store.releasePacketFields(id,hover.id,null,'hover','mobile')
    expect(store.activeProject.recipeSlots.length).toBe(1)
    expect(store.activeProject.componentOverrides[0].mobileStates?.normal[0].id).toBe(normal.id)
    store.releasePacketFields(id,normal.id,null,'normal','mobile')
    expect(store.activeProject.recipeSlots.length).toBe(0)
    expect(store.activeProject.componentOverrides.length).toBe(0)
  })
  test('releasing a field does not move the selector to the end of the cascade', () => {
    const store=new ProjectStore(); const first=writeInspectorProperty(prop('padding'),'10')!;const both=writeInspectorProperty(prop('gap'),'4',first)!
    store.upsertPacket(target,both)
    const second={...target,selector:'.other-test'};store.upsertPacket(second,writeInspectorProperty(prop('opacity'),'40%')!)
    const before=store.activeProject.componentOverrides.map(o=>o.id)
    store.releasePacketFields(before[0],both.id,releaseInspectorProperty(prop('padding'),both)!,'normal','base')
    expect(store.activeProject.componentOverrides.map(o=>o.id)).toEqual(before)
  })
})
