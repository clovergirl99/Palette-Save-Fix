import { colorWithAlpha } from '../compiler/color'
import type { LinearGradient, BoxSpacing, AlignmentPacket, LayoutPacket, PlacementPacket, CornersPacket, ShadowPacket, TransformPacket } from '../project/model'

const esc = (value: unknown) => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export const clampVisual = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))
export function gradientAngle(x: number, y: number): number { return (Math.round(Math.atan2(x - .5, .5 - y) * 180 / Math.PI) + 360) % 360 }
export function gradientPaint(gradient: LinearGradient, angle = gradient.angle): string {
  return `linear-gradient(${angle}deg, ${[...gradient.stops].sort((a,b)=>a.position-b.position).map(stop=>`${colorWithAlpha(stop.color,stop.alpha)} ${stop.position}%`).join(', ')})`
}
export function gradientGraphic(gradient: LinearGradient, prefix: string, selected: number): string {
  return `<div class="ts-v-gradient" data-v-gradient="${prefix}"><button type="button" class="ts-v-angle" data-v-drag="angle" aria-label="Gradient direction. Drag or use angle input below" style="--v-angle:${gradient.angle}deg;--v-paint:${esc(gradientPaint(gradient))}"><span class="ts-v-angle-line"></span></button><div class="ts-v-track" style="--v-paint:${esc(gradientPaint(gradient,90))}"><div class="ts-v-track-rail"></div>${gradient.stops.map((stop,i)=>`<button type="button" class="ts-v-stop" data-v-stop="${i}" data-v-drag="stop" aria-label="Gradient stop ${i+1}, ${stop.position}%" aria-pressed="${i===selected}" style="--v-pos:${stop.position}%;--v-color:${esc(colorWithAlpha(stop.color,stop.alpha))}"></button>`).join('')}</div></div>`
}
export function positionGraphic(prefix: string, x: number, y: number, min=0, max=100): string {
  const percent=(n:number)=>clampVisual((n-min)/(max-min)*100,0,100)
  return `<button type="button" class="ts-v-xy ${prefix==='shadow'||prefix==='position-nudge'?'ts-v-shadow-pad':''}" data-v-drag="xy" data-v-prefix="${prefix}" data-v-min="${min}" data-v-max="${max}" aria-label="${prefix==='shadow'?'Shadow offset':prefix==='position-nudge'?'Element nudge':'Image focal position'}; drag or use exact fields" style="--v-x:${percent(x)}%;--v-y:${percent(y)}%">${prefix==='shadow'||prefix==='position-nudge'?'<span class="ts-v-shadow-center"></span>':'<svg viewBox="0 0 240 100" preserveAspectRatio="none" aria-hidden="true"><rect width="240" height="100" fill="#39324c"/><circle cx="184" cy="28" r="18" fill="#d0a1bc"/><path d="M0 90L59 28L109 83L159 43L240 93V100H0Z" fill="#736387"/><path d="M0 88L95 52L157 83L240 61V100H0Z" fill="#51445f"/></svg>'}<span class="ts-v-cross-x"></span><span class="ts-v-cross-y"></span><span class="ts-v-dot"></span></button>`
}
export function spacingGraphic(padding: BoxSpacing, margin: BoxSpacing): string {
  const layer=(kind:'padding'|'margin',value:BoxSpacing,inside:string)=>`<div class="ts-v-box-layer ts-v-${kind}"><span class="ts-v-box-title">${kind}</span>${(['top','right','bottom','left'] as const).map(side=>`<input type="number" class="ts-v-side ts-v-${side}" data-packet-field="spacing-${kind}-${side}" data-v-drag="scrub" title="Drag left or right to adjust; click to type" aria-label="${kind} ${side}" min="${kind==='padding'?0:-500}" max="500" step="1" value="${value[side]}">`).join('')}${inside}</div>`
  return `<div class="ts-v-box-model">${layer('margin',margin,layer('padding',padding,'<div class="ts-v-content-box">Content</div>'))}<div class="ts-v-scrub-hint">Drag numbers to adjust · click to type</div></div>`
}
type AlignAxis = 'start' | 'center' | 'end'
const reverseAxis = (axis: string | undefined) => axis === 'start' ? 'end' : axis === 'end' ? 'start' : axis
export function layoutAxes(packet: LayoutPacket): { horizontal: string | undefined; vertical: string | undefined } {
  const flex = packet.display === 'flex' || packet.display === 'inline-flex'
  const column = flex && packet.direction?.startsWith('column')
  const reverse = flex && packet.direction?.endsWith('reverse')
  const main = reverse ? reverseAxis(packet.justify) : packet.justify
  const cross = flex && packet.wrap === 'wrap-reverse' ? reverseAxis(packet.align) : packet.align
  return column ? {horizontal:cross,vertical:main} : {horizontal:main,vertical:cross}
}
export function layoutAlignment(packet: LayoutPacket, horizontal: AlignAxis, vertical: AlignAxis): LayoutPacket {
  const flex = packet.display === 'flex' || packet.display === 'inline-flex'
  const column = flex && packet.direction?.startsWith('column')
  const reverse = flex && packet.direction?.endsWith('reverse')
  const main = column ? vertical : horizontal
  const cross = column ? horizontal : vertical
  return {...packet,justify:(reverse?reverseAxis(main):main) as AlignAxis,align:(flex&&packet.wrap==='wrap-reverse'?reverseAxis(cross):cross) as AlignAxis}
}
export function alignmentGraphic(packet: AlignmentPacket | PlacementPacket | LayoutPacket): string {
  const {horizontal,vertical}=packet.type==='layout'?layoutAxes(packet):packet
  const label=packet.type==='placement'?'Element placement':'Container alignment (flow axes)'
  return `<div class="ts-v-align" role="group" aria-label="${label}">${(['start','center','end'] as const).flatMap((y)=> (['start','center','end'] as const).map(x=>`<button type="button" data-v-align="${x}:${y}" aria-label="Align ${x}, ${y}" aria-pressed="${horizontal===x&&vertical===y}"><span></span></button>`)).join('')}</div>`
}
export function shadowStrength(packet: ShadowPacket, strength: number): ShadowPacket {
  const ratio=clampVisual(strength,0,100)/100
  if(ratio<=0)return {...packet,x:0,y:0,blur:0,spread:0,alpha:0}
  return {...packet,x:0,y:packet.inset?Math.round(2+ratio*5):Math.round(2+ratio*12),blur:Math.round(4+ratio*42),spread:packet.inset?-Math.round(ratio*7):Math.round(ratio*2),alpha:.08+ratio*.30}
}
export function cornerGraphic(packet: CornersPacket): string {return `<div class="ts-v-sample" aria-label="Corner radius preview"><span data-v-corners style="border-radius:${packet.topLeft}px ${packet.topRight}px ${packet.bottomRight}px ${packet.bottomLeft}px"></span></div>`}
export function shadowGraphic(packet: ShadowPacket): string {return `<div class="ts-v-sample ts-v-shadow-sample" aria-label="Shadow preview"><span data-v-shadow style="box-shadow:${packet.inset?'inset ':''}${packet.x}px ${packet.y}px ${packet.blur}px ${packet.spread}px ${esc(colorWithAlpha(packet.color,packet.alpha))}"></span></div>`}
export function transformGraphic(packet: TransformPacket): string {return `<div class="ts-v-sample ts-v-transform-sample" aria-label="Transform preview"><span data-v-transform style="transform:rotate(${packet.rotate}deg) scale(${packet.scaleX},${packet.scaleY}) skew(${packet.skewX}deg,${packet.skewY}deg)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18m-4-4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></span></div>`}

/** Keep the local diagram in sync during native range scrubs and custom drags. */
export function refreshVisual(article: HTMLElement, changedField?: string): void {
  const field=(name:string)=>article.querySelector<HTMLInputElement>(`input[type="number"][data-packet-field="${name}"]`) ?? article.querySelector<HTMLInputElement|HTMLSelectElement>(`[data-packet-field="${name}"]`)
  const value=(name:string,fallback=0)=>{const el=field(name);return el&&Number.isFinite(Number(el.value))?Number(el.value):fallback}
  const gradient=article.querySelector<HTMLElement>('[data-v-gradient]')
  if(gradient){const prefix=gradient.dataset.vGradient!;const angle=value(`${prefix}-angle`);const stops=Array.from(gradient.querySelectorAll<HTMLElement>('[data-v-stop]')).map((button,i)=>{const position=value(`${prefix}-position-${i}`);const color=article.querySelector<HTMLInputElement>(`input[type="text"][data-packet-field="${prefix}-stop-${i}"]`)?.value??'#ffffff';const alpha=value(`${prefix}-stop-${i}-alpha`,100)/100;button.style.setProperty('--v-pos',`${position}%`);button.style.setProperty('--v-color',colorWithAlpha(color,alpha));button.setAttribute('aria-label',`Gradient stop ${i+1}, ${position}%`);return {position,color,alpha}});const model:LinearGradient={type:'linear',angle,stops};const dial=gradient.querySelector<HTMLElement>('.ts-v-angle');dial?.style.setProperty('--v-angle',`${angle}deg`);dial?.style.setProperty('--v-paint',gradientPaint(model));gradient.querySelector<HTMLElement>('.ts-v-track')?.style.setProperty('--v-paint',gradientPaint(model,90))}
  article.querySelectorAll<HTMLElement>('[data-v-drag="xy"]').forEach(pad=>{const prefix=pad.dataset.vPrefix!;const min=Number(pad.dataset.vMin),max=Number(pad.dataset.vMax);for(const axis of ['x','y'])pad.style.setProperty(`--v-${axis}`,`${clampVisual((value(`${prefix}-${axis}`)-min)/(max-min)*100,0,100)}%`)})
  const corners=article.querySelector<HTMLElement>('[data-v-corners]');if(corners){const all=field('corners-all');corners.style.borderRadius=['topLeft','topRight','bottomRight','bottomLeft'].map(key=>`${all?value('corners-all'):value(`corners-${key}`)}px`).join(' ')}
  const shadow=article.querySelector<HTMLElement>('[data-v-shadow]');if(shadow){
    const color=article.querySelector<HTMLInputElement>('input[type="text"][data-packet-field="shadow-color"]')?.value??'#000000'
    const raw: ShadowPacket={type:'shadow',id:'preview',color,x:value('shadow-x'),y:value('shadow-y'),blur:value('shadow-blur'),spread:value('shadow-spread'),alpha:value('shadow-color-alpha',100)/100,inset:Boolean((field('shadow-inset') as HTMLInputElement)?.checked)}
    const sample=changedField==='shadow-magic-strength'?shadowStrength(raw,value(changedField)):raw
    shadow.style.boxShadow=`${sample.inset?'inset ':''}${sample.x}px ${sample.y}px ${sample.blur}px ${sample.spread}px ${colorWithAlpha(color,sample.alpha)}`
    if(changedField==='shadow-magic-strength'){
      const pad=article.querySelector<HTMLElement>('[data-v-prefix="shadow"]')
      pad?.style.setProperty('--v-x',`${clampVisual((sample.x+100)/2,0,100)}%`);pad?.style.setProperty('--v-y',`${clampVisual((sample.y+100)/2,0,100)}%`)
    }
  }
  const transform=article.querySelector<HTMLElement>('[data-v-transform]');if(transform){const sx=value('transform-scale-x',100)/100;const sy=field('transform-scale-y')?value('transform-scale-y',100)/100:sx;transform.style.transform=`rotate(${value('transform-rotate')}deg) scale(${sx},${sy}) skew(${value('transform-skew-x')}deg,${value('transform-skew-y')}deg)`}
}
