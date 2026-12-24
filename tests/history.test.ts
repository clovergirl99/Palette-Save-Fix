import { describe, expect, test } from 'bun:test'
import { ProjectStore } from '../src/project/store'
import { createStylePacket, type OpacityPacket } from '../src/project/model'
import { targetForKnownRole } from '../src/presets/common-parts'
import { compileThemeProject } from '../src/compiler/compiler'
const target = targetForKnownRole('assistant.content.mount')
const opacity = (value: number): OpacityPacket => ({...createStylePacket('opacity') as OpacityPacket, value})
const styling = (s: ProjectStore) => JSON.stringify(s.activeProject.componentOverrides)

describe('Theme history', () => {
  test('undo/redo keeps packet and selector identity and isolates responsive states', () => {
    const s = new ProjectStore(), base = opacity(.7), mobile = opacity(.4)
    s.upsertPacket(target, base); const before = styling(s)
    s.upsertPacket(target, mobile, 'hover', 'mobile'); const after = styling(s)
    expect(s.history.past.length).toBe(2); expect(s.undo()).toBe(true); expect(styling(s)).toBe(before)
    expect(s.redo()).toBe(true); expect(styling(s)).toBe(after)
  })
  test('nested recipe transactions emit once and restore ledger and compiled CSS', () => {
    const s = new ProjectStore(), p = opacity(.6), initial = compileThemeProject(s.activeProject)
    let notifications = 0; s.subscribe(() => notifications++)
    s.transaction('Pack', () => {
      s.upsertPacket(target,p)
      s.transaction('Recipe', () => s.setRecipeSlots([{id:'slot', target, type:'opacity', scope:'base', layers:[{presetId:'recipe',packet:p}]}]))
    })
    const after = compileThemeProject(s.activeProject), ledger = JSON.stringify(s.activeProject.recipeSlots)
    expect(notifications).toBe(1); expect(s.history.past.length).toBe(1); expect(s.history.past[0].label).toBe('Pack')
    s.undo(); expect(compileThemeProject(s.activeProject)).toBe(initial); expect(s.activeProject.recipeSlots.length).toBe(0)
    s.redo(); expect(compileThemeProject(s.activeProject)).toBe(after); expect(JSON.stringify(s.activeProject.recipeSlots)).toBe(ledger)
  })
  test('failed transaction rolls back, without history', () => {
    const s = new ProjectStore(), initial = styling(s)
    expect(() => s.transaction('Failure', () => { s.upsertPacket(target,opacity(.6)); throw new Error('fail') })).toThrow()
    expect(styling(s)).toBe(initial); expect(s.history.past.length).toBe(0)
  })
  test('no-op does not consume history; new edit clears redo', () => {
    const s = new ProjectStore(); s.setCustomCss(''); expect(s.history.past.length).toBe(0)
    s.setCustomCss('a{}'); s.setBoostCanvasEnabled(true); s.undo(); expect(s.history.future.length).toBe(1)
    s.setBoostTypographyEnabled(true); expect(s.history.future.length).toBe(0)
  })
  test('CSS typing coalesces; project histories stay separate', () => {
    const s = new ProjectStore(), id = s.activeProject.id
    s.setCustomCss('a'); s.setCustomCss('ab'); expect(s.history.past.length).toBe(1)
    const second = s.create('Second'); expect(s.history.past.length).toBe(0)
    s.setCustomCss('b{}'); s.selectProject(id); s.undo(); expect(s.activeProject.customCss).toBe('')
    s.selectProject(second.id); expect(s.activeProject.customCss).toBe('b{}'); expect(s.history.past.length).toBe(1)
  })
  test('snapshots persist, preserve current project identity and restore undoably', () => {
    const s = new ProjectStore(); s.upsertPacket(target,opacity(.5)); const before = styling(s)
    expect(s.createCheckpoint('Before')).toBe(true); s.setCustomCss('a{}'); s.rename(s.activeProject.id,'Renamed')
    const copy = new ProjectStore(); copy.hydrate(JSON.parse(JSON.stringify(s.snapshot)))
    expect(copy.history.past.length).toBe(0); expect(copy.checkpoints.length).toBe(1)
    expect(copy.restoreCheckpoint(copy.checkpoints[0].id)).toBe(true); expect(styling(copy)).toBe(before)
    expect(copy.activeProject.customCss).toBe(''); expect(copy.activeProject.name).toBe('Renamed')
    copy.undo(); expect(copy.activeProject.customCss).toBe('a{}'); expect(copy.checkpoints.length).toBe(1)
    copy.redo(); expect(copy.activeProject.customCss).toBe(''); expect(copy.duplicate()?.checkpoints).toBe(undefined)
  })
  test('asset removal invalidates history and disables affected checkpoints; adding assets is not undone', () => {
    const s = new ProjectStore(); const asset = { assetId:'a',path:'assets/a.png',contentUrl:'/a' }
    s.setNativeAssetBundleId('bundle'); s.setAssets([asset]); s.setCustomCss('a{}'); s.createCheckpoint('With asset')
    s.setAssets([asset,{assetId:'b',path:'assets/b.png',contentUrl:'/b'}]); s.undo(); expect(s.activeProject.assets.length).toBe(2)
    s.redo(); s.setAssets([]); expect(s.history.past.length).toBe(0); expect(s.canRestoreCheckpoint(s.checkpoints[0].id)).toBe(false)
    expect(s.restoreCheckpoint(s.checkpoints[0].id)).toBe(false)
  })
  test('identical asset refresh does not notify, dirty the project, or change history', () => {
    const s = new ProjectStore(), asset = { assetId:'a',path:'assets/a.png',contentUrl:'/a' }
    s.setAssets([asset]); s.setCustomCss('a{}'); const before = s.activeProject
    let notifications = 0; s.subscribe(() => notifications++)
    s.setAssets([{...asset}]); expect(notifications).toBe(0); expect(s.activeProject).toBe(before)
    s.setAssets([{...asset,contentUrl:'/new'}]); expect(notifications).toBe(1); expect(s.activeProject.assets[0].contentUrl).toBe('/new')
  })
  test('bounded history and snapshots', () => {
    const s = new ProjectStore(); for(let i=0;i<45;i++) s.setBoostCanvasOpacity(i/45)
    expect(s.history.past.length).toBe(40)
    for(let i=0;i<12;i++) expect(s.createCheckpoint(`Snapshot ${i}`)).toBe(true)
    expect(s.createCheckpoint('Too many')).toBe(false); s.deleteCheckpoint(s.checkpoints[0].id); expect(s.createCheckpoint('New')).toBe(true)
  })
})
