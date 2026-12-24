import { createStylePacket, type PacketType, type StylePacket, type DimensionValue } from '../project/model'
import { isDimensionUnit } from '../project/values'
import { studioIcon, type StudioIcon } from './icons'

/** Fields are semantic declaration groups, not individual CSS shorthand fragments. */
export interface InspectorProperty {
  id: string; label: string; group: 'Appearance' | 'Layout' | 'Typography'; icon: StudioIcon
  type: PacketType; fields: string[]; hint: string; options?: string[]
  read: (style: CSSStyleDeclaration) => string
  authored: (packet: StylePacket) => string | undefined
  write: (packet: StylePacket, value: string) => boolean
  complex?: (packet: StylePacket) => boolean
}
const px = (value: number) => `${Math.round(value * 1000) / 1000}px`
function numeric(raw: string, min: number, max: number, suffix = ''): number | undefined {
  const match = raw.trim().match(/^(-?(?:\d+(?:\.\d+)?|\.\d+))\s*(px|%)?$/i)
  if (!match || match[2] && match[2] !== suffix) return undefined
  const n = Number(match[1]); return Number.isFinite(n) && n >= min && n <= max ? n : undefined
}
function colorValue(color: string, alpha: number): string {
  return alpha === 1 ? color : `${color}${Math.round(alpha * 255).toString(16).padStart(2, '0')}`
}
function parseColor(value: string): { color: string; alpha: number } | undefined {
  const raw = value.trim().toLowerCase()
  if (raw === 'transparent') return { color: '#000000', alpha: 0 }
  const hex = raw.match(/^#([\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/)
  if (hex) { const h = hex[1].length === 3 ? [...hex[1]].map(c => c+c).join('') : hex[1]; return { color: `#${h.slice(0,6)}`, alpha: h.length === 8 ? parseInt(h.slice(6),16)/255 : 1 } }
  const rgb = raw.match(/^rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)(?:\s*,\s*(\d*\.?\d+))?\s*\)$/)
  if (!rgb) return undefined
  const channels = rgb.slice(1,4).map(Number), alpha = rgb[4] === undefined ? 1 : Number(rgb[4])
  if (channels.some(n => n > 255) || alpha > 1) return undefined
  return {color: `#${channels.map(n => Math.round(n).toString(16).padStart(2,'0')).join('')}`, alpha}
}
function displayedColor(value: string): string { const parsed = parseColor(value); return parsed ? colorValue(parsed.color, parsed.alpha) : value }
function shorthand(values: string[]): string { return values.every(v => v === values[0]) ? values[0] : values.join(' ') }
function box(raw: string, min: number): number[] | undefined {
  const values = raw.trim().split(/\s+/).map(v => numeric(v,min,10000,'px'))
  if (!values.length || values.length > 4 || values.some(v => v === undefined)) return undefined
  const [a,b=a,c=a,d=b] = values as number[]; return [a,b,c,d]
}
function dimensionText(value: DimensionValue | undefined): string | undefined {
  return !value || value.mode === 'native' ? undefined : value.mode === 'fixed' ? `${value.value}${value.unit}` : value.mode === 'content' ? 'fit-content' : '100%'
}
function dimension(raw: string): DimensionValue | undefined {
  const value = raw.trim().toLowerCase(); if (value === 'fit-content') return { mode: 'content' }; if (value === 'fill') return { mode: 'parent' }
  const match = value.match(/^(\d+(?:\.\d+)?|\.\d+)(px|rem|%|vw|vh|dvh|cqh|chat%|em)?$/)
  if (!match || Number(match[1]) > 100000) return undefined
  const unit = match[2] ?? 'px'; return isDimensionUnit(unit) ? { mode:'fixed', value:Number(match[1]), unit } : undefined
}
const colorHint = 'Hex color (#RRGGBB or #RRGGBBAA), RGB, or transparent.'
const overflowModes = ['visible','hidden','clip','auto','scroll']
export const INSPECTOR_PROPERTIES: InspectorProperty[] = [
  {id:'fill',label:'Fill',group:'Appearance',icon:'fill',type:'background',fields:['mode','solid','gradient','image'],hint:colorHint,read:s=>s.backgroundImage && s.backgroundImage!=='none' ? 'Image / gradient' : displayedColor(s.backgroundColor),authored:p=>p.type==='background' ? p.mode==='solid'?colorValue(p.solid.color,p.solid.alpha):p.mode==='gradient'?'Gradient':'Image':undefined,complex:p=>p.type==='background'&&p.mode!=='solid',write:(p,v)=>{const c=parseColor(v);if(p.type!=='background'||!c)return false;p.mode='solid';p.solid=c;return true}},
  {id:'opacity',label:'Opacity',group:'Appearance',icon:'opacity',type:'opacity',fields:['value'],hint:'0–100%',read:s=>s.opacity ? `${Math.round(Number(s.opacity)*1000)/10}%` : '',authored:p=>p.type==='opacity'?`${Math.round(p.value*1000)/10}%`:undefined,write:(p,v)=>{const n=numeric(v,0,100,'%');if(p.type!=='opacity'||n===undefined)return false;p.value=n/100;return true}},
  {id:'corners',label:'Corners',group:'Appearance',icon:'corners',type:'corners',fields:['linked','topLeft','topRight','bottomRight','bottomLeft'],hint:'1–4 pixel values (top-left, top-right, bottom-right, bottom-left).',read:s=>shorthand([s.borderTopLeftRadius,s.borderTopRightRadius,s.borderBottomRightRadius,s.borderBottomLeftRadius]),authored:p=>p.type==='corners'?shorthand([p.topLeft,p.topRight,p.bottomRight,p.bottomLeft].map(px)):undefined,write:(p,v)=>{const a=box(v,0);if(p.type!=='corners'||!a)return false;[p.topLeft,p.topRight,p.bottomRight,p.bottomLeft]=a;p.linked=a.every(n=>n===a[0]);return true}},
  ...(['width','height'] as const).map((key): InspectorProperty=>({id:key,label:key==='width'?'Width':'Height',group:'Layout',icon:'size',type:'size',fields:[key],hint:'A length (px, %, rem, dvh, chat%, etc.), fit-content or fill. Reset releases the dimension.',read:s=>{const n=numeric(s[key],0,100000,'px');return n===undefined?s[key]:px(Math.round(n*100)/100)},authored:p=>p.type==='size'?dimensionText(p[key]):undefined,complex:p=>p.type==='size'&&Boolean(p.boundary||p.mobileSafe),write:(p,v)=>{const d=dimension(v);if(p.type!=='size'||!d)return false;p[key]=d;return true}})),
  ...(['padding','margin'] as const).map((key): InspectorProperty=>({id:key,label:key==='padding'?'Padding':'Margin',group:'Layout',icon:'spacing',type:'spacing',fields:[key],hint:'1–4 pixel values (top, right, bottom, left).',read:s=>shorthand(['top','right','bottom','left'].map(side=>s.getPropertyValue(`${key}-${side}`))),authored:p=>{const b=p.type==='spacing'?p[key]:undefined;return b?shorthand([b.top,b.right,b.bottom,b.left].map(px)):undefined},write:(p,v)=>{const a=box(v,key==='margin'?-10000:0);if(p.type!=='spacing'||!a)return false;p[key]={top:a[0],right:a[1],bottom:a[2],left:a[3],linked:a.every(n=>n===a[0]),unit:'px'};return true}})),
  {id:'gap',label:'Gap',group:'Layout',icon:'spacing',type:'spacing',fields:['gap'],hint:'Gap in pixels.',read:s=>s.gap,authored:p=>p.type==='spacing'&&p.gap!==undefined?px(p.gap):undefined,write:(p,v)=>{const n=numeric(v,0,10000,'px');if(p.type!=='spacing'||n===undefined)return false;p.gap=n;delete p.rowGap;delete p.columnGap;if(p.editedFields)p.editedFields=p.editedFields.filter(f=>f!=='rowGap'&&f!=='columnGap');return true}},
  ...(['rowGap','columnGap'] as const).map((key):InspectorProperty=>({id:key==='rowGap'?'row-gap':'column-gap',label:key==='rowGap'?'Row gap':'Column gap',group:'Layout',icon:'spacing',type:'spacing',fields:[key],hint:'Gap in pixels.',read:s=>s[key],authored:p=>p.type==='spacing'&&p[key]!==undefined?px(p[key]!):undefined,write:(p,v)=>{const n=numeric(v,0,10000,'px');if(p.type!=='spacing'||n===undefined)return false;p[key]=n;return true}})),
  ...(['x','y'] as const).map((key): InspectorProperty=>({id:`overflow-${key}`,label:`Overflow ${key.toUpperCase()}`,group:'Layout',icon:'overflow',type:'overflow',fields:[key],hint:'Choose how overflowing content is handled.',options:overflowModes,read:s=>s.getPropertyValue(`overflow-${key}`),authored:p=>p.type==='overflow'&&p[key]!=='native'?p[key]:undefined,write:(p,v)=>{if(p.type!=='overflow'||!overflowModes.includes(v))return false;p[key]=v as typeof p.x;return true}})),
  {id:'ink',label:'Text color',group:'Typography',icon:'text',type:'text',fields:['colorMode','solid','gradient','inkMode'],hint:colorHint,read:s=>displayedColor(s.color),authored:p=>p.type==='text'?p.colorMode==='gradient'?'Gradient':colorValue(p.solid.color,p.solid.alpha):undefined,complex:p=>p.type==='text'&&p.colorMode==='gradient',write:(p,v)=>{const c=parseColor(v);if(p.type!=='text'||!c)return false;p.colorMode='solid';p.solid=c;return true}},
  {id:'font-size',label:'Font size',group:'Typography',icon:'text',type:'typography',fields:['fontSize','fontSizeUnit'],hint:'Font size in px or rem.',read:s=>s.fontSize,authored:p=>p.type==='typography'&&p.fontSize!==undefined?`${p.fontSize}${p.fontSizeUnit??'px'}`:undefined,write:(p,v)=>{const d=dimension(v);if(p.type!=='typography'||d?.mode!=='fixed'||!['px','rem'].includes(d.unit)||d.value<1||d.value>10000)return false;p.fontSize=d.value;p.fontSizeUnit=d.unit as 'px'|'rem';return true}},
  {id:'font-weight',label:'Weight',group:'Typography',icon:'text',type:'typography',fields:['fontWeight'],hint:'Font weight from 1 to 1000.',read:s=>s.fontWeight,authored:p=>p.type==='typography'&&p.fontWeight!==undefined?String(p.fontWeight):undefined,write:(p,v)=>{const n=numeric(v,1,1000);if(p.type!=='typography'||n===undefined)return false;p.fontWeight=n;return true}},
  {id:'alignment',label:'Alignment',group:'Typography',icon:'align',type:'typography',fields:['textAlign'],hint:'Text alignment.',options:['left','center','right','justify'],read:s=>s.textAlign,authored:p=>p.type==='typography'?p.textAlign:undefined,write:(p,v)=>{if(p.type!=='typography'||!['left','center','right','justify'].includes(v))return false;p.textAlign=v as typeof p.textAlign;return true}},
]
function overlaps(a: string,b: string): boolean {return a===b||a.startsWith(`${b}.`)||b.startsWith(`${a}.`)}
export function ownsInspectorProperty(packet: StylePacket, property: InspectorProperty): boolean {
  return packet.type===property.type && property.authored(packet)!==undefined && (packet.editedFields===undefined||packet.editedFields.some(f=>property.fields.some(g=>overlaps(f,g))))
}
/** Existing full packets retain full ownership when changed; new ones own only the edited group. */
export function writeInspectorProperty(property: InspectorProperty, value: string, existing?: StylePacket): StylePacket | undefined {
  const packet=existing?structuredClone(existing):createStylePacket(property.type)
  if (!existing && packet.type==='size') packet.mobileSafe=false
  if (packet.type!==property.type || property.complex?.(packet) || !property.write(packet,value)) return undefined
  if (!existing || packet.editedFields!==undefined) packet.editedFields=[...new Set([...(packet.editedFields??[]),...property.fields])]
  return packet
}
/** Full -> sparse conversion preserves all other declaration groups. Clear stale values for helper rules. */
export function releaseInspectorProperty(property: InspectorProperty, packet: StylePacket): StylePacket | null | undefined {
  if (!ownsInspectorProperty(packet,property)||(packet.type==='size'&&property.complex?.(packet))) return undefined
  const next=structuredClone(packet)
  if (next.type==='background'||next.type==='opacity'||next.type==='corners') return null
  const fields=next.editedFields??Object.keys(next).filter(key=>key!=='id'&&key!=='type')
  next.editedFields=fields.filter(field=>!property.fields.some(group=>overlaps(field,group)))
  if(next.type==='size'&&(property.id==='width'||property.id==='height')) delete next[property.id]
  if(next.type==='spacing'&&(property.id==='padding'||property.id==='margin'||property.id==='gap')) delete next[property.id]
  if(next.type==='spacing'&&property.id==='row-gap') delete next.rowGap
  if(next.type==='spacing'&&property.id==='column-gap') delete next.columnGap
  if(next.type==='overflow'&&(property.id==='overflow-x'||property.id==='overflow-y')) next[property.id==='overflow-x'?'x':'y']='native'
  // Defaults and optional undefined fields must not leave an empty phantom packet.
  const remaining=INSPECTOR_PROPERTIES.some(p=>ownsInspectorProperty(next,p))
  const other=next.editedFields.some(f=>{
    if(next.type==='typography') return ['fontFamily','fontStyle','lineHeight','letterSpacing','transform'].some(k=>overlaps(k,f)&&Object.hasOwn(next,k)&&(next as unknown as Record<string,unknown>)[k]!==undefined&&(k!=='transform'||next.transform!=='none'))
    if(next.type==='text') return (f==='shadow'||f.startsWith('shadow.'))&&Boolean(next.shadow)||['outlineMode','strokeWidth','strokeColor','strokeAlpha'].some(k=>overlaps(k,f))&&Boolean(next.strokeWidth)
    if(next.type==='size') return ['minWidth','maxWidth','minHeight','maxHeight','aspectRatio','containerType'].some(k=>overlaps(k,f)&&Boolean((next as unknown as Record<string,unknown>)[k]))
    if(next.type==='overflow') return f==='overscrollY'&&next.overscrollY!=='native'||f==='scrollbarWidth'&&next.scrollbarWidth!=='native'
    return false
  })
  return remaining||other?next:null
}

export interface InspectorRow { property: InspectorProperty; value: string; origin: 'Rendered'|'Local'|'Other target'|'Unavailable'|'Mixed'; owner?: string; provenance?: string; complex: boolean; reset: boolean }
const esc=(v:unknown)=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
function cssName(id: string): string {
  return ({fill:'background',corners:'border-radius',ink:'color',alignment:'text-align'} as Record<string,string>)[id] ?? id
}
function rowSearch(row: InspectorRow): string {
  return [cssName(row.property.id),row.property.label,row.property.group,row.value,row.origin,row.provenance ?? ''].join(' ').toLowerCase()
}
function renderRow(row: InspectorRow, query: string): string {
  const p = row.property
  const sourceEditor = row.origin === 'Other target' || row.complex
  const key = esc(p.id), label = esc(cssName(p.id)), value = esc(row.value)
  const origin = row.provenance ? 'Pack' : row.origin
  const choices = p.options
  const swatch = !sourceEditor && (p.id === 'fill' || p.id === 'ink') ? parseColor(row.value) : undefined
  const input = sourceEditor
    ? `<button type="button" class="ts-direct-input ts-direct-source" id="ts-direct-${key}" aria-label="Edit ${label} source" data-inspector-advanced="${key}" ${row.owner ? `data-inspector-owner="${esc(row.owner)}"` : ''} title="Open source editor"><span>${value || 'Edit source'}</span>${studioIcon('next')}</button>`
    : choices
      ? `<select id="ts-direct-${key}" class="ts-direct-input" data-inspector-value="${key}" data-original="${value}" aria-label="${label}">${!choices.includes(row.value) ? `<option value="" selected disabled>${value || (row.origin === 'Mixed' ? 'Mixed' : 'Choose…')}</option>` : ''}${choices.map(c => `<option value="${c}" ${row.value === c ? 'selected' : ''}>${c}</option>`).join('')}</select>`
      : `<input id="ts-direct-${key}" class="ts-direct-input" data-inspector-value="${key}" data-original="${value}" aria-label="${label}" title="${esc(p.hint)}" value="${value}" placeholder="${row.origin === 'Mixed' ? 'Mixed' : 'Set value'}" spellcheck="false">`
  const colorControl = swatch ? `<input class="ts-direct-swatch" style="--ts-swatch-alpha:${swatch.alpha}" type="color" aria-label="Pick solid ${label.toLowerCase()}" title="Pick a solid color; use the value field for alpha" value="${swatch.color}" data-inspector-color="${key}" data-original="${swatch.color}">` : ''
  return `<div class="ts-direct-row ${row.origin === 'Local' ? 'is-local' : ''}" data-inspector-search-row="${esc(rowSearch(row))}" ${rowSearch(row).includes(query) ? '' : 'hidden'}><label class="ts-direct-label" for="ts-direct-${key}" title="${esc(row.provenance ?? p.hint)}"><span>${label}<small>${esc(origin)}</small></span></label><div class="ts-direct-value${swatch ? ' has-swatch' : ''}">${colorControl}${input}</div><button class="ts-direct-reset" type="button" data-inspector-reset="${key}" aria-label="Reset ${label}" title="Release local ${label.toLowerCase()}" ${row.reset ? '' : 'disabled'}>${studioIcon('restore')}</button></div>`
}
export function renderPropertyInspector(rows: InspectorRow[], modifiedOnly: boolean, sampleNote: string, search = ''): string {
  const visible = modifiedOnly ? rows.filter(row => row.origin === 'Local' || row.origin === 'Other target') : rows
  const query = search.trim().toLowerCase()
  const sections = (['Appearance','Layout','Typography'] as const).map(group => {
    const list = visible.filter(row => row.property.group === group)
    const count = list.filter(row => row.origin === 'Local').length
    return list.length ? `<details class="ts-direct-group" data-ui-detail="direct-${group}" open ${list.some(row => rowSearch(row).includes(query)) ? '' : 'hidden'}><summary><strong>${group}</strong><span>${count || ''}</span>${studioIcon('chevron')}</summary>${list.map(row => renderRow(row,query)).join('')}</details>` : ''
  }).join('')
  return `<div class="ts-direct-inspector"><div class="ts-direct-head"><label class="ts-computed-search">${studioIcon('search')}<input class="ts-input" type="search" data-inspector-search aria-label="Filter computed properties" placeholder="Filter properties" value="${esc(search)}"></label><button type="button" class="ts-btn" data-inspector-modified aria-pressed="${modifiedOnly}">${studioIcon('layers')} Modified</button></div><p class="ts-note ts-computed-note">${esc(sampleNote)}. Local and Pack show authored values.</p>${sections}<p class="ts-note" data-inspector-no-results ${visible.some(row => rowSearch(row).includes(query)) ? 'hidden' : ''}>${modifiedOnly ? 'No matching modified properties.' : 'No matching properties.'}</p><p class="ts-note ts-direct-error" role="status" data-inspector-error hidden></p></div>`
}
