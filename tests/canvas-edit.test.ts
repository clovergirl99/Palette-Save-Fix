import { describe, expect, test } from 'bun:test'
import { snapCanvasMove } from '../src/inspector/canvas'
import { makeCanvasEdit, type CanvasSample } from '../src/ui/canvas-edit'
import { createStylePacket, type StylePacket } from '../src/project/model'
import { ProjectStore } from '../src/project/store'
import { compileThemeProject } from '../src/compiler/compiler'
import { targetForKnownRole } from '../src/presets/common-parts'
import { normalizePacket } from '../src/project/migrations'

// Preserve the shared sparse-ownership metadata when narrowing packet types.
type SizePacket = Extract<StylePacket, { type: 'size' }>
type SpacingPacket = Extract<StylePacket, { type: 'spacing' }>
type PositionPacket = Extract<StylePacket, { type: 'position' }>
const sample: CanvasSample={width:180,height:85,scaleX:1.25,scaleY:.8,padding:{top:8,right:12,bottom:10,left:16},translateX:4,translateY:-2}
const target=targetForKnownRole('assistant.content.mount')

describe('Canvas semantic edits',()=>{
  test('viewport deltas become CSS pixels and one axis owns only its own dimension',()=>{
    const edit=makeCanvasEdit('width',sample), next=edit(25,99)!
    expect(next.type).toBe('size'); expect(next.editedFields).toEqual(['width'])
    expect((next as SizePacket).width).toEqual({mode:'fixed',unit:'px',value:200})
    expect((next as SizePacket).mobileSafe).toBe(false)
    const s=new ProjectStore();s.upsertPacket(target,next);const css=compileThemeProject(s.activeProject)
    expect(css).toContain('width: 200px');expect(css).not.toContain('height:');expect(css).not.toContain('max-width:')
  })
  test('corner is one sparse packet and unchanged axis stays native',()=>{
    const edit=makeCanvasEdit('size',sample)
    expect(edit(0,0)).toBe(null);expect(edit(0,8)!.editedFields).toEqual(['height'])
    const both=edit(25,8)! as SizePacket
    expect(both.editedFields).toEqual(['width','height']);expect(both.width).toEqual({mode:'fixed',unit:'px',value:200});expect(both.height).toEqual({mode:'fixed',unit:'px',value:95})
  })
  test('existing packet identity, width constraint and untouched responsive height survive',()=>{
    const p={...createStylePacket('size') as SizePacket,maxWidth:{mode:'fixed' as const,value:800,unit:'px' as const},height:{mode:'fixed' as const,value:45,unit:'chat%' as const},editedFields:['maxWidth','height']}
    const next=makeCanvasEdit('width',sample,p)(25,0)! as SizePacket
    expect(next.id).toBe(p.id);expect(next.height).toEqual(p.height);expect(next.maxWidth).toEqual(p.maxWidth);expect(p.editedFields).toEqual(['maxWidth','height'])
    expect(next.editedFields).toEqual(['maxWidth','height','width'])
  })
  test('padding edges invert right and bottom and retain other sampled sides',()=>{
    const next=makeCanvasEdit('right',sample)(-12.5,0)! as SpacingPacket
    expect(next.padding).toEqual({top:8,right:22,bottom:10,left:16,linked:false,unit:'px'})
    expect(next.editedFields).toEqual(['padding']);expect(next.gap).toBe(undefined);expect(next.margin).toBe(undefined)
    const bottom=makeCanvasEdit('bottom',sample)(0,8)! as SpacingPacket;expect(bottom.padding?.bottom).toBe(0)
    const top=makeCanvasEdit('top',sample)(0,800)! as SpacingPacket;expect(top.padding?.top).toBe(500);expect(normalizePacket(top)?.editedFields).toEqual(['padding'])
  })
  test('spacing updates preserve authored gap, margin, and packet ID',()=>{
    const p={...createStylePacket('spacing') as SpacingPacket,margin:{top:-4,right:0,bottom:8,left:0,linked:false,unit:'px' as const},gap:13,editedFields:['margin','gap']}
    const next=makeCanvasEdit('left',sample,p)(12.5,0)! as SpacingPacket
    expect(next.id).toBe(p.id);expect(next.margin).toEqual(p.margin);expect(next.gap).toBe(13);expect(next.editedFields).toEqual(['margin','gap','padding'])
  })
  test('native positioned nudge does not emit position or inset declarations',()=>{
    const p=makeCanvasEdit('move',sample)(25,8)! as PositionPacket
    expect(p.mode).toBe('nudge');expect(p.nudgeX).toBe(24);expect(p.nudgeY).toBe(8)
    const s=new ProjectStore();s.upsertPacket(target,p);const css=compileThemeProject(s.activeProject)
    expect(css).toContain('translate: 24px 8px');expect(css).not.toContain('position:');expect(css).not.toContain('top:');expect(css).not.toContain('z-index:')
    expect(makeCanvasEdit('move',{...sample,translateX:NaN})(10,0)).toBe(null)
  })
  test('anchored nudge preserves native anchor fields and undo restores exact prior project',()=>{
    const p={...createStylePacket('position') as PositionPacket,mode:'anchored' as const,top:9,left:12,layer:'raised' as const}
    const next=makeCanvasEdit('move',sample,p)(25,8)! as PositionPacket
    expect(next.id).toBe(p.id);expect(next.mode).toBe('anchored');expect(next.top).toBe(9);expect(next.left).toBe(12);expect(next.layer).toBe('raised')
    const s=new ProjectStore();s.upsertPacket(target,p);const before=JSON.stringify(s.activeProject.componentOverrides)
    s.transaction('Move on canvas',()=>s.upsertPacket(target,next));const after=JSON.stringify(s.activeProject.componentOverrides)
    expect(s.history.past.length).toBe(2);s.undo();expect(JSON.stringify(s.activeProject.componentOverrides)).toBe(before);s.redo();expect(JSON.stringify(s.activeProject.componentOverrides)).toBe(after)
  })
})

describe('Expanded canvas semantic edits',()=>{
  test('negative margin retains three sides and does not claim padding or gap',()=>{
    const p=makeCanvasEdit('margin-left',{...sample,margin:{top:5,right:8,bottom:12,left:4}})(12.5,0)! as SpacingPacket
    expect(p.margin).toEqual({top:5,right:8,bottom:12,left:-6,linked:false,unit:'px'})
    expect(p.editedFields).toEqual(['margin']);expect(p.padding).toBe(undefined)
    expect((normalizePacket(p) as SpacingPacket).margin?.left).toBe(-6)
  })
  test('axis gaps compile and persist independently alongside existing uniform gap',()=>{
    const initial={...createStylePacket('spacing') as SpacingPacket,gap:12,editedFields:['gap']}
    const row=makeCanvasEdit('row-gap',{...sample,rowGap:12},initial)(0,8)! as SpacingPacket
    const column=makeCanvasEdit('column-gap',{...sample,columnGap:12},row)(25,0)! as SpacingPacket
    expect(column.id).toBe(initial.id);expect(column.editedFields).toEqual(['gap','rowGap','columnGap']);expect(column.rowGap).toBe(22);expect(column.columnGap).toBe(32)
    const store=new ProjectStore();store.upsertPacket(target,column);const css=compileThemeProject(store.activeProject)
    expect(css).toContain('gap: 12px');expect(css).toContain('row-gap: 22px');expect(css).toContain('column-gap: 32px');expect(css).not.toContain('padding:')
    expect(makeCanvasEdit('column-gap',{...sample,columnGap:NaN})(25,0)).toBe(null)
  })
  test('new native crop owns position only and preserves frame geometry',()=>{
    const p=makeCanvasEdit('crop',{...sample,crop:{x:50,y:50,freeX:0,freeY:-200,fit:'cover'}})(25,40)!
    expect(p.editedFields).toEqual(['objectPositionX','objectPositionY'])
    const store=new ProjectStore();store.upsertPacket(target,p);const css=compileThemeProject(store.activeProject)
    expect(css).toContain('object-position: 50% 25%');expect(css).not.toContain('object-fit:');expect(css).not.toContain('width:');expect(css).not.toContain('height:')
  })
  test('crop can extend an existing full native-tone packet without taking fit ownership',()=>{
    const old=createStylePacket('image');if(old.type!=='image')throw new Error();old.brightness=1.4
    const p=makeCanvasEdit('crop',{...sample,crop:{x:50,y:50,freeX:-100,freeY:0,fit:'cover'}},old)(25,0)!
    expect(p.id).toBe(old.id);const store=new ProjectStore();store.upsertPacket(target,p);const css=compileThemeProject(store.activeProject)
    expect(css).toContain('brightness(1.4)');expect(css).toContain('object-position: 30% 50%');expect(css).not.toContain('object-fit:')
  })
  test('rotation gesture writes only angle, including explicit zero to reset a native rotation',()=>{
    const p=makeCanvasEdit('rotate',{...sample,rotation:30,center:{left:0,top:0}},undefined,{left:0,top:-100})(100,100)!
    if(p.type!=='transform')throw new Error();expect(p.rotate).toBe(120);expect(p.editedFields).toEqual(['rotate'])
    const reset=makeCanvasEdit('rotate',{...sample,rotation:120},p)(-120,0)!
    const store=new ProjectStore();store.upsertPacket(target,reset);const css=compileThemeProject(store.activeProject)
    expect(css).toContain('rotate: 0deg');expect(css).not.toContain('scale:');expect(css).not.toContain('translate:');expect(css).not.toContain('transform:')
  })
})

test('existing Container gap is edited in place and Mobile delta does not author display',()=>{
  const initial=createStylePacket('layout');if(initial.type!=='layout')throw new Error();initial.display='grid';initial.gap={mode:'fixed',value:12,unit:'px'}
  const gap=makeCanvasEdit('row-gap',{...sample,rowGap:12,layoutDisplay:'grid'},initial,undefined,true)(0,8)!
  if(gap.type!=='layout')throw new Error();expect(gap.id).toBe(initial.id);expect(gap.gap).toEqual(initial.gap);expect(gap.rowGap).toEqual({mode:'fixed',value:22,unit:'px'})
  const store=new ProjectStore();store.upsertPacket(target,gap);const css=compileThemeProject(store.activeProject)
  expect(css).toContain('display: grid');expect(css).toContain('gap: 12px');expect(css).toContain('row-gap: 22px')
  const mobile=makeCanvasEdit('column-gap',{...sample,columnGap:12,layoutDisplay:'grid'},undefined,undefined,true)(25,0)!
  expect(mobile.type).toBe('layout');expect(mobile.editedFields).toEqual(['columnGap'])
  const separate=new ProjectStore();separate.upsertPacket(target,mobile,'normal','mobile');const mobileCss=compileThemeProject(separate.activeProject)
  expect(mobileCss).toContain('column-gap: 32px');expect(mobileCss).not.toContain('display:')
})

test('snap chooses nearest edge/center within threshold and leaves untouched axes alone',()=>{
  const rect=(left:number,top:number,width:number,height:number)=>({left,top,right:left+width,bottom:top+height,width,height}) as DOMRect
  const box=rect(10,20,80,40),sibling=rect(120,23,100,50)
  const snap=snapCanvasMove(box,[sibling],27,0)
  expect(snap.dx).toBe(30);expect(snap.dy).toBe(0);expect(snap.lines.length).toBe(1);expect(snap.lines[0].at).toBe(120)
  const outside=snapCanvasMove(box,[sibling],20,0);expect(outside.dx).toBe(20);expect(outside.lines.length).toBe(0)
})
