import { describe, expect, test } from 'bun:test'
import { normalizePacket } from '../src/project/migrations'
import { createStylePacket, type LayoutPacket, type ShadowPacket } from '../src/project/model'
import { compileSpacingPacket } from '../src/compiler/compiler'
import { gradientAngle, gradientPaint, layoutAlignment, layoutAxes, shadowStrength } from '../src/ui/visual-controls'

describe('Visual property primitives', () => {
  test('gradient direction follows CSS conventions', () => {
    expect([gradientAngle(.5,0),gradientAngle(1,.5),gradientAngle(.5,1),gradientAngle(0,.5),gradientAngle(1,1)]).toEqual([0,90,180,270,135])
  })
  test('track paint sorts stops without mutating authored handle identity', () => {
    const gradient = { type:'linear' as const, angle:135, stops:[{color:'#ffffff',alpha:1,position:100},{color:'#000000',alpha:.5,position:0}] }
    expect(gradientPaint(gradient,90)).toBe('linear-gradient(90deg, rgba(0, 0, 0, 0.5) 0%, #ffffff 100%)')
    expect(gradient.stops[0].position).toBe(100)
  })
  test('container grid maps horizontal and vertical positions to flex main and cross axes, including reverse', () => {
    for(const direction of ['row','row-reverse','column','column-reverse'] as const){
      const packet = {...createStylePacket('layout') as LayoutPacket,display:'flex' as const,direction}
      const aligned=layoutAlignment(packet,'start','end')
      expect(layoutAxes(aligned)).toEqual({horizontal:'start',vertical:'end'})
      expect(aligned.justify).toBe(direction==='row'?'start':direction==='row-reverse'?'end':direction==='column'?'end':'start')
      expect(aligned.direction).toBe(direction)
    }
    const wrapped={...createStylePacket('layout') as LayoutPacket,display:'flex' as const,direction:'row' as const,wrap:'wrap-reverse' as const}
    expect(layoutAlignment(wrapped,'start','end').align).toBe('start')
    expect(layoutAxes(layoutAlignment(wrapped,'start','end'))).toEqual({horizontal:'start',vertical:'end'})
    const grid={...createStylePacket('layout') as LayoutPacket,display:'grid' as const,direction:'column-reverse' as const}
    expect(layoutAxes(layoutAlignment(grid,'end','center'))).toEqual({horizontal:'end',vertical:'center'})
  })
  test('margin persistence preserves negative sides while padding stays nonnegative', () => {
    const box={linked:false,top:-8,left:-900,right:25,bottom:0,unit:'px' as const}
    const packet=normalizePacket({...createStylePacket('spacing'),margin:box,padding:box})
    if(packet?.type!=='spacing') throw new Error('Expected spacing packet')
    expect(packet.margin?.top).toBe(-8)
    expect(packet.margin?.left).toBe(-500)
    expect(packet.padding?.top).toBe(0)
    expect(compileSpacingPacket(packet)).toContain('margin: -8px 25px 0px -500px;')
  })
  test('shadow sample and slider share the same recipe, including inset and zero strength', () => {
    const packet=createStylePacket('shadow') as ShadowPacket
    expect(shadowStrength(packet,0).alpha).toBe(0)
    expect(shadowStrength({...packet,inset:true},100).spread).toBe(-7)
    expect(shadowStrength(packet,100).blur).toBe(46)
    expect(shadowStrength(packet,100).id).toBe(packet.id)
  })
})
