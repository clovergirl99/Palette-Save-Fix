import { describe, expect, test } from 'bun:test'
import { compileBorderPacket, compileGlassPacket, compileMaskPacket, compileOverflowPacket, compilePatternPacket, compileThemeProject, compileTypographyPacket } from '../src/compiler/compiler'
import { createStylePacket, type BorderPacket, type MaskPacket, type GlassPacket, type OverflowPacket, type PatternPacket, type TypographyPacket } from '../src/project/model'
import { normalizePacket, normalizeState } from '../src/project/migrations'
import { ProjectStore } from '../src/project/store'
import { targetForKnownRole } from '../src/presets/common-parts'
import { maskHandles, maskHandlePosition, propertySpecimen, specimenCss, toggleBorderEdge } from '../src/ui/property-specimens'

const target = targetForKnownRole('assistant.content.mount')
const border = (): BorderPacket => ({...createStylePacket('border') as BorderPacket, color:'#ffffff',alpha:1,width:4,style:'dashed'})

describe('Extended visual property specimens', () => {
  test('legacy uniform border CSS stays identical; explicit all edges is equivalent', () => {
    const p=border()
    expect(compileBorderPacket(p)).toBe('border: 4px dashed #ffffff;')
    expect(compileBorderPacket({...p,edgeMask:15})).toBe(compileBorderPacket(p))
    expect((normalizePacket(p) as BorderPacket).edgeMask).toBe(undefined)
  })
  test('edge toggle is reversible and does not mutate the packet or its identity', () => {
    const p=border(), changed=toggleBorderEdge(toggleBorderEdge(p,0),2)
    expect(changed.edgeMask).toBe(10)
    expect(p.edgeMask).toBe(undefined)
    expect(changed.id).toBe(p.id)
    expect(compileBorderPacket(changed)).toContain('border-style: none dashed none dashed;')
    expect(toggleBorderEdge(toggleBorderEdge(changed,0),2).edgeMask).toBe(15)
    expect(toggleBorderEdge(p,4)).toBe(p)
  })
  test('edge masks persist through project normalization, including all disabled', () => {
    for(const mask of [0,1,10,15]) {
      const store=new ProjectStore(), p={...border(),edgeMask:mask}
      store.upsertPacket(target,p)
      const saved=normalizeState(store.snapshot).projects[0].componentOverrides[0].states.normal[0] as BorderPacket
      expect(saved.edgeMask).toBe(mask)
      expect(saved.id).toBe(p.id)
    }
    for(const mask of [-1,16,1.2,NaN,'10']) expect((normalizePacket({...border(),edgeMask:mask}) as BorderPacket).edgeMask).toBe(undefined)
  })
  test('sparse edge edits emit only border-style and preserve other field ownership', () => {
    const store=new ProjectStore()
    const p={...border(),edgeMask:10,editedFields:['edgeMask']}
    store.upsertPacket(target,p)
    const css=compileThemeProject(store.activeProject)
    expect(css).toContain('border-style: none dashed none dashed !important;')
    expect(css).not.toContain('border-width:')
    expect(css).not.toContain('border-color:')
    expect(css).not.toContain('border: 4px')
    const widthOnly=new ProjectStore()
    widthOnly.upsertPacket(target,{...p,editedFields:['width']})
    expect(compileThemeProject(widthOnly.activeProject)).toContain('border-width: 4px !important;')
    expect(compileThemeProject(widthOnly.activeProject)).not.toContain('border-style:')
  })
  test('mask boundaries follow the same directional convention as compiler fade stops', () => {
    const p=createStylePacket('mask') as MaskPacket
    for(const [direction,position] of [['top','30%'],['left','30%'],['right','70%'],['bottom','70%']] as const){
      const mask={...p,maskMode:'fade' as const,fade:{direction,amount:30}}
      const handle=maskHandles(mask)[0]
      expect(maskHandlePosition(handle)).toBe(position)
      expect(specimenCss(mask)).toBe(compileMaskPacket(mask))
      expect(specimenCss(mask)).toContain('70%')
    }
    expect(maskHandles({...p,maskMode:'fade',fade:{direction:'radial',amount:30}})).toEqual([])
    expect(maskHandles({...p,maskMode:'native'})).toEqual([])
  })
  test('Both side fade uses one symmetric layer and mirrored stops after normalization', () => {
    const p: MaskPacket = {...createStylePacket('mask') as MaskPacket,maskMode:'custom',customMask:{horizontal:{enabled:true,side:'both',solidUntil:68,fadeUntil:90},top:{enabled:false,solidUntil:60,fadeUntil:90},bottom:{enabled:false,solidUntil:50,fadeUntil:100},combine:'intersect'}}
    const saved=normalizePacket(p) as MaskPacket
    expect(saved.customMask?.horizontal.side).toBe('both')
    const css=compileMaskPacket(saved)
    expect(css).toContain('linear-gradient(to right, transparent 5%, #000 16%, #000 84%, transparent 95%)')
    expect(css).not.toContain('mask-composite:')
    expect(maskHandles(saved).map(maskHandlePosition)).toEqual(['16%','5%','84%','95%'])
    for(const combine of ['intersect','add','subtract','exclude'] as const) {
      const layered={...p,customMask:{...p.customMask!,top:{enabled:true,solidUntil:60,fadeUntil:90},combine}}
      expect(compileMaskPacket(layered)).toContain(`mask-composite: ${combine};`)
      expect(maskHandles(layered).length).toBe(6)
    }
    const disabled={...p,customMask:{...p.customMask!,horizontal:{...p.customMask!.horizontal,enabled:false}}}
    expect(compileMaskPacket(disabled)).toContain('mask-image: none;')
    expect(maskHandles(disabled)).toEqual([])
  })
  test('custom mask handle bounds respect companion stop and disabled edges', () => {
    const p={...createStylePacket('mask') as MaskPacket,maskMode:'custom' as const,customMask:{horizontal:{enabled:true,side:'left' as const,solidUntil:30,fadeUntil:70},top:{enabled:false,solidUntil:60,fadeUntil:90},bottom:{enabled:true,solidUntil:50,fadeUntil:100},combine:'intersect' as const}}
    const handles=maskHandles(p)
    expect(handles.map(h=>h.field)).toEqual(['image-mask-horizontal-solid','image-mask-horizontal-fade','image-mask-bottom-solid','image-mask-bottom-fade'])
    expect(handles[0].max).toBe(69)
    expect(handles[1].min).toBe(31)
    expect(maskHandlePosition(handles[0])).toBe('70%')
    expect(specimenCss(p)).toContain('mask-composite: intersect;')
  })
  test('specimens share the compiler declarations for all supported packet families', () => {
    const glass=createStylePacket('glass') as GlassPacket, pattern=createStylePacket('pattern') as PatternPacket, type=createStylePacket('typography') as TypographyPacket, overflow=createStylePacket('overflow') as OverflowPacket
    expect(specimenCss(glass)).toBe(compileGlassPacket(glass))
    expect(specimenCss(pattern)).toBe(compilePatternPacket(pattern))
    expect(specimenCss(type)).toBe(compileTypographyPacket(type))
    expect(specimenCss(overflow)).toBe(compileOverflowPacket(overflow))
    expect(propertySpecimen({...border(),edgeMask:10})).toContain('data-v-border-edge="0"')
  })
})
