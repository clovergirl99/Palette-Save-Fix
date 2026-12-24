import { compileBorderPacket, compileGlassPacket, compileMaskPacket, compileOverflowPacket, compilePatternPacket, compileTypographyPacket } from '../compiler/compiler'
import type { StylePacket, MaskPacket, PositionPacket, BorderPacket } from '../project/model'

const esc = (v: unknown) => String(v).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const landscape = `<svg viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="240" height="120" fill="#594a73"/><circle cx="184" cy="32" r="22" fill="#e7a9b8"/><path d="M0 105L55 29L112 93L158 43L240 100V120H0Z" fill="#9a83b0"/><path d="M0 110L83 63L139 100L240 74V120H0Z" fill="#403a60"/><path d="M0 120L80 89L150 112L240 95V120Z" fill="#292b46"/></svg>`

/** Use the same declarations as the compiler, but only on isolated local specimens. */
export function specimenCss(packet: StylePacket): string {
  switch (packet.type) {
    case 'mask': return compileMaskPacket(packet)
    case 'glass': return compileGlassPacket(packet)
    case 'pattern': return compilePatternPacket(packet)
    case 'border': return compileBorderPacket(packet)
    case 'typography': return compileTypographyPacket(packet)
    case 'overflow': return compileOverflowPacket(packet)
    default: return ''
  }
}
export const borderEdges = ['top','right','bottom','left'] as const
export function toggleBorderEdge(packet: BorderPacket, index: number): BorderPacket {
  return index >= 0 && index < 4 && Number.isInteger(index) ? {...packet,edgeMask:(packet.edgeMask ?? 15) ^ (1 << index)} : packet
}

type MaskHandle = {field:string; direction:'top'|'right'|'bottom'|'left'; value:number; inverse:boolean; min:number; max:number; label:string; lane:number; half?:boolean}
export function maskHandles(packet: MaskPacket): MaskHandle[] {
  if(packet.maskMode==='fade') {
    const direction=packet.fade.direction
    return direction==='none'||direction==='radial'?[]:[{field:'image-fade-amount',direction,value:packet.fade.amount,inverse:true,min:1,max:90,label:'Fade starts',lane:50}]
  }
  if(packet.maskMode!=='custom')return []
  const mask=packet.customMask
  if(!mask)return []
  return (['horizontal','top','bottom'] as const).flatMap(key=>{
    const edge=mask[key]; if(!edge.enabled)return []
    const side=key==='horizontal'?mask.horizontal.side:key
    const directions: MaskHandle['direction'][]=side==='both'?['left','right']:[side]
    return directions.flatMap(direction=>[{field:`image-mask-${key}-solid`,direction,value:edge.solidUntil,inverse:false,min:0,max:Math.min(99,edge.fadeUntil-1),label:`${direction} solid until`,lane:36,half:side==='both'},{field:`image-mask-${key}-fade`,direction,value:edge.fadeUntil,inverse:false,min:Math.max(1,edge.solidUntil+1),max:100,label:`${direction} transparent by`,lane:64,half:side==='both'}])
  })
}
export function maskHandlePosition(handle: MaskHandle): string {
  const raw=handle.inverse?100-handle.value:handle.value
  const progress=handle.half?50+raw/2:raw
  return `${handle.direction==='left'||handle.direction==='top'?100-progress:progress}%`
}
function maskGraphic(packet: MaskPacket): string {
  const handles=maskHandles(packet)
  return `<div class="ts-v-specimen ts-v-mask" data-v-mask-stage><div class="ts-v-mask-image" data-v-specimen-style style="${esc(specimenCss(packet))}">${landscape}</div>${handles.map(h=>`<button type="button" class="ts-v-mask-handle ts-v-mask-${h.direction} ${h.field.endsWith('-fade')?'ts-v-mask-end':''}" data-v-drag="mask" data-v-field="${h.field}" data-v-direction="${h.direction}" data-v-half="${Boolean(h.half)}" data-v-inverse="${h.inverse}" data-v-min="${h.min}" data-v-max="${h.max}" aria-label="${h.label}: ${h.value}%; drag or use arrow keys" title="${h.label}" style="--v-boundary:${maskHandlePosition(h)};--v-lane:${h.lane}%"><span></span></button>`).join('')}</div><div class="ts-v-specimen-caption">${packet.maskMode==='native'?'Illustration only · native mask not sampled':handles.length?'Drag fade boundaries · filled = solid, outlined = transparent':'Mask specimen'}</div>`
}
export function propertySpecimen(packet: StylePacket): string {
  const style=esc(specimenCss(packet))
  switch(packet.type){
    case 'mask': return maskGraphic(packet)
    case 'pattern': return `<div class="ts-v-specimen ts-v-pattern"><div data-v-specimen-style style="${style}"></div></div><div class="ts-v-specimen-caption">Actual pattern · repeated at authored tile size</div>`
    case 'glass': return `<div class="ts-v-specimen ts-v-glass">${landscape}<div data-v-specimen-style style="${style}"><strong>Frosted glass</strong><span>Backdrop sample</span></div></div><div class="ts-v-specimen-caption">Glass recipe in isolation · other packets may override its tint or border</div>`
    case 'border': return `<div class="ts-v-specimen ts-v-border"><div class="ts-v-border-box"><div data-v-specimen-style style="${style}"></div>${borderEdges.map((side,i)=>`<button type="button" data-v-border-edge="${i}" class="ts-v-border-edge ts-v-border-${side}" aria-label="${side} border" aria-pressed="${Boolean((packet.edgeMask??15)&(1<<i))}" title="Toggle ${side} border"><span></span></button>`).join('')}</div></div><div class="ts-v-specimen-caption">${packet.style==='none'?'Choose a stroke style to paint the enabled edges':'Click an edge to toggle it · shared width, style and color'}</div>`
    case 'typography': return `<div class="ts-v-specimen ts-v-type"><div data-v-specimen-style style="${style}"><strong>Aa</strong><div><span style="font-weight:400;font-style:normal">The night was quiet.</span><br><b style="font-weight:700;font-style:normal">The city was not.</b><br><em style="font-weight:400;font-style:italic">She kept walking.</em></div></div></div><div class="ts-v-specimen-caption">Live type specimen · native fields use the studio font</div>`
    case 'overflow': return `<div class="ts-v-specimen ts-v-overflow"><div class="ts-v-overflow-frame" tabindex="0" role="region" aria-label="Overflow example, scroll with keyboard or pointer" data-v-specimen-style style="${style}"><div class="ts-v-overflow-content">${Array.from({length:7},(_,i)=>`<div><span>${i+1}</span><i></i><i></i></div>`).join('')}</div></div></div><div class="ts-v-specimen-caption">Try scrolling · native uses browser defaults here</div>`
    case 'position': return positionSpecimen(packet)
    default: return ''
  }
}
function positionItemStyle(packet: PositionPacket): string {
  const bounded=(n:number|undefined)=>Math.max(-35,Math.min(35,n??0))
  const layer=packet.layer==='overlay'?100:packet.layer==='raised'?10:packet.layer==='custom'?packet.zIndex??1:0
  const anchored=packet.mode==='anchored'||packet.mode==='screen'||packet.mode==='sticky'
  const style=anchored?['top','right','bottom','left'].map(side=>{const v=packet[side as 'top'|'right'|'bottom'|'left'];return v===undefined?'':`${side}:${bounded(v)}px`}).filter(Boolean).join(';'):''
  return `${style};--v-nudge-x:${bounded(packet.mode==='nudge'||packet.mode==='anchored'?packet.nudgeX:0)}px;--v-nudge-y:${bounded(packet.mode==='nudge'||packet.mode==='anchored'?packet.nudgeY:0)}px;z-index:${layer<0?0:layer>0?3:1};${packet.flowAlign==='center'&&!anchored?'margin-inline:auto':''}`
}
function positionSpecimen(packet: PositionPacket): string {
  return `<div class="ts-v-specimen ts-v-position" data-v-position-mode="${packet.mode}"><div class="ts-v-position-frame"><span class="ts-v-position-origin"></span><div class="ts-v-position-peer"></div><div class="ts-v-position-item" data-v-position-item style="${esc(positionItemStyle(packet))}"></div></div></div><div class="ts-v-specimen-caption">Schematic · offsets and stacking are relative to the real layout</div>`
}
/** Apply the already-mutated model used by the transient compiler. No duplicate field arithmetic. */
export function refreshPropertySpecimen(article: HTMLElement, packet: StylePacket): void {
  const sample=article.querySelector<HTMLElement>('[data-v-specimen-style]')
  if(sample) sample.style.cssText=specimenCss(packet)
  if(packet.type==='position'){const item=article.querySelector<HTMLElement>('[data-v-position-item]');if(item)item.style.cssText=positionItemStyle(packet)}
  if(packet.type==='mask') for(const h of maskHandles(packet)){
    const handle=article.querySelector<HTMLElement>(`[data-v-field="${h.field}"][data-v-direction="${h.direction}"]`)
    handle?.style.setProperty('--v-boundary',maskHandlePosition(h));handle?.setAttribute('aria-label',`${h.label}: ${h.value}%; drag or use arrow keys`)
  }
}
