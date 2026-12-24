/** Contextual editing handles. Geometry is in viewport pixels; authored values
 * remain in target CSS pixels. No native DOM mutations other than Palette's overlay. */
import { studioIcon, type StudioIcon } from '../ui/icons'

export type CanvasTool = 'resize' | 'padding' | 'move' | 'margin' | 'gap' | 'crop' | 'rotate'
export type CanvasHandle = 'width' | 'height' | 'size' | 'top' | 'right' | 'bottom' | 'left' | 'move' | 'margin-top' | 'margin-right' | 'margin-bottom' | 'margin-left' | 'row-gap' | 'column-gap' | 'crop' | 'rotate'
export interface CanvasGesture {
  update(dx: number, dy: number): void | SnapLine[]
  finish(commit: boolean): void
}
export interface CanvasConfiguration {
  tool: CanvasTool
  begin(target: HTMLElement, handle: CanvasHandle, start?: CanvasPoint): CanvasGesture | null
  reason?: string
  selectTool?(tool: CanvasTool): void
  snapping?: boolean
  toggleSnap?(): void
  history?(redo: boolean): void
  canUndo?: boolean
  canRedo?: boolean
  exit?(): void
}
export interface CanvasPoint { left: number; top: number }
export const CANVAS_HANDLE_LABELS: Record<CanvasHandle, string> = {
  width: 'Resize width', height: 'Resize height', size: 'Resize width and height',
  top: 'Top padding', right: 'Right padding', bottom: 'Bottom padding', left: 'Left padding', move: 'Nudge positioned element',
  'margin-top':'Top margin','margin-right':'Right margin','margin-bottom':'Bottom margin','margin-left':'Left margin',
  'row-gap':'Row gap','column-gap':'Column gap',crop:'Reposition image',rotate:'Rotate element',
}
export const CANVAS_TOOLS: readonly [CanvasTool, StudioIcon, string][] = [
  ['resize','size','Resize'],['padding','spacing','Padding'],['margin','margin','Margin'],['gap','gap','Gap'],['crop','crop','Image crop'],['rotate','transform','Rotate'],['move','position','Move'],
]
export function isCanvasSpacingTool(tool: CanvasTool): boolean { return tool==='padding'||tool==='margin'||tool==='gap' }
export const CANVAS_SPACING_TOOLS = CANVAS_TOOLS.filter(([tool])=>isCanvasSpacingTool(tool))
export const CANVAS_MAIN_TOOLS: readonly [CanvasTool|'spacing', StudioIcon, string][] = [
  ['resize','size','Resize'],['spacing','spacing','Spacing'],['crop','crop','Image crop'],['rotate','transform','Rotate'],['move','position','Move'],
]
export interface SnapLine { axis: 'x'|'y'; at: number; from: number; to: number }
/** Freeze the candidate geometry before movement. Snap only axes the user moved. */
export function snapCanvasMove(rect: DOMRect, candidates: DOMRect[], dx: number, dy: number, threshold=6): {dx:number;dy:number;lines:SnapLine[]} {
  const lines:SnapLine[]=[]
  const axis=(key:'x'|'y',delta:number)=>{
    if (Math.abs(delta)<.01) return delta
    const start=key==='x'?'left':'top', end=key==='x'?'right':'bottom', crossStart=key==='x'?'top':'left',crossEnd=key==='x'?'bottom':'right'
    const anchors=(r:DOMRect)=>[r[start],(r[start]+r[end])/2,r[end]]
    let best:{error:number;at:number;r:DOMRect}|undefined
    for(const r of candidates) for(const a of anchors(rect)) for(const b of anchors(r)) {
      const error=b-a-delta
      if(Math.abs(error)<=threshold && (!best||Math.abs(error)<Math.abs(best.error))) best={error,at:b,r}
    }
    if(!best) return delta
    const crossDelta=key==='x'?dy:dx
    lines.push({axis:key,at:best.at,from:Math.min(rect[crossStart]+crossDelta,best.r[crossStart]),to:Math.max(rect[crossEnd]+crossDelta,best.r[crossEnd])})
    return delta+best.error
  }
  return {dx:axis('x',dx),dy:axis('y',dy),lines}
}
export function canvasRotation(target: HTMLElement): number {
  const value=getComputedStyle(target).rotate
  return !value||value==='none'?0:/^-?(?:\d+(?:\.\d+)?|\.\d+)deg$/.test(value)?parseFloat(value):NaN
}
export function canvasPixel(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Math.round(value * 100) / 100))
}
export function canvasPaddingDelta(handle: CanvasHandle, dx: number, dy: number): number {
  return handle === 'left' ? dx : handle === 'right' ? -dx : handle === 'top' ? dy : -dy
}
export function canvasAxes(handle: CanvasHandle): { x: boolean; y: boolean } {
  return { x: ['width','size','left','right','move','margin-left','margin-right','column-gap','crop','rotate'].includes(handle), y: ['height','size','top','bottom','move','margin-top','margin-bottom','row-gap','crop','rotate'].includes(handle) }
}
function px(style: CSSStyleDeclaration, property: string): number { return Number.parseFloat(style.getPropertyValue(property)) || 0 }

/** Rotated/skewed local axes cannot be edited with viewport-aligned handles.
 * Positive axis-aligned scale, including Lumiverse's body scale, is supported. */
export function canvasGeometrySupported(target: Element, allowRotation=false): target is HTMLElement {
  if (!(target instanceof HTMLElement) || !target.isConnected || !target.offsetWidth || !target.offsetHeight) return false
  const own = getComputedStyle(target)
  if (['inline','contents','none','table-row','table-row-group','table-column','table-column-group'].includes(own.display) || own.writingMode !== 'horizontal-tb') return false
  if (target.getClientRects().length !== 1) return false
  for (let node: Element | null = target; node; node = node.parentElement) {
    const style = getComputedStyle(node)
    if (style.rotate && style.rotate !== 'none' && style.rotate !== '0deg' && !(allowRotation && node===target && Number.isFinite(canvasRotation(target)))) return false
    if (style.perspective && style.perspective !== 'none') return false
    if (style.scale && style.scale !== 'none' && style.scale.split(/\s+/).some(v => !Number.isFinite(Number(v)) || Number(v) <= 0)) return false
    if (style.transform !== 'none') {
      try {
        const m = new DOMMatrixReadOnly(style.transform)
        if (!m.is2D || Math.abs(m.b) > .0001 || Math.abs(m.c) > .0001 || m.a <= 0 || m.d <= 0) return false
      } catch { return false }
    }
  }
  return true
}

/** Rotation uses a viewport angle around the native center, not a bounding-box size. */
export function canvasRotationSupported(target: HTMLElement): boolean {
  if(!canvasGeometrySupported(target,true)) return false
  const s=getComputedStyle(target), origin=s.transformOrigin.split(/\s+/).map(parseFloat)
  if(s.transform!=='none'||(s.scale&&s.scale!=='none'&&s.scale!=='1')||!Number.isFinite(canvasRotation(target)) || Math.abs(origin[0]-target.offsetWidth/2)>1 || Math.abs(origin[1]-target.offsetHeight/2)>1) return false
  for(let node=target.parentElement;node;node=node.parentElement){
    const st=getComputedStyle(node)
    if(st.transform!=='none'){const m=new DOMMatrixReadOnly(st.transform);if(Math.abs(m.a-m.d)>.0001)return false}
    if(st.scale&&st.scale!=='none'){const a=st.scale.split(/\s+/).map(Number);if(a.length>1&&Math.abs(a[0]-a[1])>.0001)return false}
  }
  return true
}
export type GapPoint = { handle:'row-gap'|'column-gap'; x:number; y:number; from:number; to:number; crossFrom:number; crossTo:number }
/** One reachable representative per physical axis. Children must share a row or column. */
export function canvasGapPoints(target: HTMLElement): GapPoint[] {
  const style=getComputedStyle(target)
  if(!/^(inline-)?(flex|grid)$/.test(style.display)) return []
  const children=Array.from(target.children).filter((el):el is HTMLElement=>el instanceof HTMLElement && !['absolute','fixed'].includes(getComputedStyle(el).position) && getComputedStyle(el).display!=='none' && canvasGeometrySupported(el)).slice(0,48).map(el=>el.getBoundingClientRect())
  const parent=target.getBoundingClientRect(), result:GapPoint[]=[]
  for(const axis of ['x','y'] as const){
    if(!/^(normal|(?:\d+(?:\.\d+)?|\.\d+)px)$/.test(axis==='x'?style.columnGap:style.rowGap))continue
    if(style.display.includes('flex')&&style.flexWrap==='nowrap'&& (style.flexDirection.startsWith('row')!==(axis==='x'))) continue
    const start=axis==='x'?'left':'top', end=axis==='x'?'right':'bottom', crossStart=axis==='x'?'top':'left',crossEnd=axis==='x'?'bottom':'right'
    let best:GapPoint|undefined, distance=Infinity
    for(const a of children) for(const b of children){
      const from=a[end],to=b[start],crossFrom=Math.max(a[crossStart],b[crossStart]),crossTo=Math.min(a[crossEnd],b[crossEnd])
      if(a===b||to<from-.5||crossTo-crossFrom<4)continue
      if(children.some(c=>c!==a&&c!==b&&c[start]<to-.5&&c[end]>from+.5&&c[crossEnd]>crossFrom&&c[crossStart]<crossTo))continue
      const along=(from+to)/2,cross=(crossFrom+crossTo)/2, x=axis==='x'?along:cross,y=axis==='x'?cross:along
      if(x<Math.max(parent.left,10)||x>Math.min(parent.right,innerWidth-10)||y<Math.max(parent.top,10)||y>Math.min(parent.bottom,innerHeight-10))continue
      const d=Math.hypot(x-(parent.left+parent.right)/2,y-(parent.top+parent.bottom)/2)
      if(d<distance){distance=d;best={handle:axis==='x'?'column-gap':'row-gap',x,y,from,to,crossFrom,crossTo}}
    }
    if(best)result.push(best)
  }
  return result
}

/** Keep handles off clipped/covered parts of native elements. Test just inside
 * the target so a handle centered on an outer edge can still be reachable. */
function pointReachable(target: HTMLElement, r: DOMRect, x: number, y: number): boolean {
  if (x < 9 || y < 9 || x > innerWidth - 9 || y > innerHeight - 9) return false
  let sampleX = Math.max(r.left + Math.min(8,r.width/2), Math.min(r.right - Math.min(8,r.width/2), x))
  let sampleY = Math.max(r.top + Math.min(8,r.height/2), Math.min(r.bottom - Math.min(8,r.height/2), y))
  if (r.width < 2) sampleX = r.left + r.width / 2
  if (r.height < 2) sampleY = r.top + r.height / 2
  const front = (a:number,b:number) => document.elementsFromPoint(a,b).find(el => !el.closest('[data-theme-studio-inspector]'))
  const hit = front(sampleX,sampleY), atHandle = front(x,y)
  return Boolean(hit && (hit === target || target.contains(hit)) && !atHandle?.closest('[data-theme-studio-root],[data-theme-studio-widget]'))
}

export class CanvasOverlay {
  private readonly layer: HTMLDivElement
  private configuration: CanvasConfiguration | null = null
  private target: HTMLElement | null = null
  private handles = new Map<CanvasHandle, HTMLButtonElement>()
  private paddingFrame: HTMLDivElement | null = null
  private paddingContent: HTMLDivElement | null = null
  private toolbar: HTMLDivElement | null = null
  private toolbarKey = ''
  private marks: HTMLDivElement[] = []
  private snaps: HTMLDivElement[] = []
  private map: ((x:number,y:number)=>CanvasPoint) | null = null
  private drag: { cancel(): void } | null = null
  constructor(layer: HTMLDivElement, private readonly refresh: () => void) {
    this.layer = layer
    layer.hidden = true
  }
  configure(configuration: CanvasConfiguration | null): void {
    if (this.configuration?.tool !== configuration?.tool) this.clear()
    this.configuration = configuration
  }
  cancel(): void { this.drag?.cancel() }
  clear(): void {
    this.cancel(); this.target = null; this.layer.hidden = true
    this.handles.clear(); this.paddingFrame=null; this.paddingContent=null; this.toolbar=null; this.toolbarKey=""; this.marks=[]; this.snaps=[]; this.layer.replaceChildren()
  }
  caption(target: Element): string | null {
    if (!this.configuration || !canvasGeometrySupported(target,this.configuration.tool==='rotate')) return null
    const s=getComputedStyle(target), format=(v:number)=>String(Math.round(v*10)/10)
    if (this.configuration.tool==='padding') return `Padding · ${['top','right','bottom','left'].map(side=>format(px(s,`padding-${side}`))).join(' / ')} px`
    if (this.configuration.tool==='margin') return `Margin · ${['top','right','bottom','left'].map(side=>format(px(s,`margin-${side}`))).join(' / ')} px`
    if (this.configuration.tool==='gap') return `Gap · Row ${s.rowGap} · Column ${s.columnGap}`
    if (this.configuration.tool==='crop') return `Crop · ${s.objectPosition}`
    if (this.configuration.tool==='rotate') return `Rotate · ${format(canvasRotation(target))}°`
    if (this.configuration.tool==='move') return `Translate · ${s.translate==='none'?'0px 0px':s.translate}`
    return `Size · ${format(px(s,'width'))} × ${format(px(s,'height'))} px`
  }
  sync(target: Element, map: (x: number,y: number) => CanvasPoint): void {
    const tool = this.configuration?.tool
    if (!tool || !(target instanceof HTMLElement) || !target.isConnected) { this.clear(); return }
    if (this.target !== target) { this.clear(); this.target = target }
    const r = target.getBoundingClientRect(), s = getComputedStyle(target)
    this.map=map
    this.layer.hidden=false
    this.syncToolbar(r,map)
    if (!this.drag && (this.configuration?.reason || !canvasGeometrySupported(target,tool==='rotate'))) { for (const button of this.handles.values()) button.hidden=true; this.marks.forEach(m=>m.remove()); this.marks=[]; return }
    const sx = r.width / target.offsetWidth, sy = r.height / target.offsetHeight
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2
    const gapPoints=tool==='gap'?canvasGapPoints(target):[]
    const rotation=canvasRotation(target)*Math.PI/180
    // The rotation control follows the actual top-center of a centered box.
    const rotationScale=Math.sqrt((r.width*r.width+r.height*r.height)/(target.offsetWidth**2+target.offsetHeight**2+4*target.offsetWidth*target.offsetHeight*Math.abs(Math.cos(rotation)*Math.sin(rotation))))
    const reach=target.offsetHeight*rotationScale/2+22
    const points: [CanvasHandle, number, number][] = tool === 'resize'
      ? [['width',r.right,cy],['height',cx,r.bottom],['size',r.right,r.bottom]]
      : tool === 'padding' ? [
        ['top',cx,Math.min(r.bottom-1,r.top+(px(s,'border-top-width')+px(s,'padding-top'))*sy)],
        ['right',Math.max(r.left+1,r.right-(px(s,'border-right-width')+px(s,'padding-right'))*sx),cy],
        ['bottom',cx,Math.max(r.top+1,r.bottom-(px(s,'border-bottom-width')+px(s,'padding-bottom'))*sy)],
        ['left',Math.min(r.right-1,r.left+(px(s,'border-left-width')+px(s,'padding-left'))*sx),cy],
      ] : tool==='margin' ? [
        ['margin-top',cx,r.top-Math.min(24,Math.max(8,px(s,'margin-top')*sy/2))],
        ['margin-right',r.right+Math.min(24,Math.max(8,px(s,'margin-right')*sx/2)),cy],
        ['margin-bottom',cx,r.bottom+Math.min(24,Math.max(8,px(s,'margin-bottom')*sy/2))],
        ['margin-left',r.left-Math.min(24,Math.max(8,px(s,'margin-left')*sx/2)),cy],
      ] : tool==='gap' ? gapPoints.map(p=>[p.handle,p.x,p.y]) : tool==='crop' ? [['crop',cx,cy]] : tool==='rotate' ? [['rotate',cx+Math.sin(rotation)*reach,cy-Math.cos(rotation)*reach]] : s.position === 'static' ? [] : [['move',cx,r.top+Math.min(r.height/2,15*sy)]]
    this.layer.hidden = false
    if (tool==='padding') {
      if (!this.paddingFrame) {
        this.paddingFrame=document.createElement('div'); this.paddingFrame.dataset.canvasPaddingFrame=''
        this.paddingContent=document.createElement('div'); this.paddingContent.dataset.canvasPaddingContent=''
        this.layer.prepend(this.paddingFrame,this.paddingContent)
      }
      const l=r.left+px(s,'border-left-width')*sx, t=r.top+px(s,'border-top-width')*sy
      const right=r.right-px(s,'border-right-width')*sx, bottom=r.bottom-px(s,'border-bottom-width')*sy
      const a=map(l,t), b=map(right,bottom)
      const c=map(Math.min(right,l+px(s,'padding-left')*sx),Math.min(bottom,t+px(s,'padding-top')*sy))
      const d=map(Math.max(l,right-px(s,'padding-right')*sx),Math.max(t,bottom-px(s,'padding-bottom')*sy))
      const set=(el:HTMLElement,from:CanvasPoint,to:CanvasPoint)=>{el.style.left=`${from.left}px`;el.style.top=`${from.top}px`;el.style.width=`${Math.max(0,to.left-from.left)}px`;el.style.height=`${Math.max(0,to.top-from.top)}px`}
      set(this.paddingFrame,a,b); set(this.paddingContent!,c,d)
      this.paddingFrame.style.borderWidth=`${Math.max(0,c.top-a.top)}px ${Math.max(0,b.left-d.left)}px ${Math.max(0,b.top-d.top)}px ${Math.max(0,c.left-a.left)}px`
    }
    this.marks.forEach(mark=>mark.remove());this.marks=[]
    const mark=(kind:string,x1:number,y1:number,x2:number,y2:number)=>{const el=document.createElement('div');el.dataset.canvasMark=kind;const a=map(x1,y1),b=map(x2,y2);Object.assign(el.style,{left:`${Math.min(a.left,b.left)}px`,top:`${Math.min(a.top,b.top)}px`,width:`${Math.max(1,Math.abs(b.left-a.left))}px`,height:`${Math.max(1,Math.abs(b.top-a.top))}px`});this.layer.prepend(el);this.marks.push(el)}
    if(tool==='rotate') {
      const w=target.offsetWidth*rotationScale,h=target.offsetHeight*rotationScale
      mark('rotated-box',cx-w/2,cy-h/2,cx+w/2,cy+h/2)
      this.marks.at(-1)!.style.transform=`rotate(${canvasRotation(target)}deg)`
      const a=map(cx+Math.sin(rotation)*h/2,cy-Math.cos(rotation)*h/2), b=map(cx+Math.sin(rotation)*reach,cy-Math.cos(rotation)*reach)
      const stem=document.createElement('div');stem.dataset.canvasMark='rotation-stem'
      Object.assign(stem.style,{left:`${a.left}px`,top:`${a.top}px`,width:`${Math.hypot(b.left-a.left,b.top-a.top)}px`,height:'1px',transformOrigin:'left center',transform:`rotate(${Math.atan2(b.top-a.top,b.left-a.left)}rad)`})
      this.layer.prepend(stem);this.marks.push(stem)
    }
    if(tool==='gap')for(const p of gapPoints) {if(p.handle==='column-gap')mark('gap',p.from,p.crossFrom,p.to,p.crossTo);else mark('gap',p.crossFrom,p.from,p.crossTo,p.to)}
    if(tool==='margin') {
      for(const [kind,x,y] of points){if(kind==='margin-top')mark('margin',r.left,r.top-px(s,'margin-top')*sy,r.right,r.top);if(kind==='margin-bottom')mark('margin',r.left,r.bottom,r.right,r.bottom+px(s,'margin-bottom')*sy);if(kind==='margin-left')mark('margin',r.left-px(s,'margin-left')*sx,r.top,r.left,r.bottom);if(kind==='margin-right')mark('margin',r.right,r.top,r.right+px(s,'margin-right')*sx,r.bottom)}
    }
    for (const [kind,x,y] of points) {
      let button = this.handles.get(kind)
      if (!button) {
        button = document.createElement('button'); button.type = 'button'; button.dataset.canvasHandle = kind
        button.setAttribute('aria-label', CANVAS_HANDLE_LABELS[kind]); button.title = `${CANVAS_HANDLE_LABELS[kind]} · drag or arrow keys (Shift: ${kind==='rotate'?'10°':'10px'})`
        button.addEventListener('pointerdown', event => this.pointerDown(event, kind, button!))
        button.addEventListener('keydown', event => this.keyDown(event, kind))
        button.addEventListener('click', event => { event.preventDefault(); event.stopPropagation() })
        this.layer.append(button); this.handles.set(kind,button)
      }
      const position = map(x,y)
      button.style.left = `${position.left}px`; button.style.top = `${position.top}px`
      // Don't break pointer capture if a preview moves an active handle out of view.
      const outside=kind.startsWith('margin-')||kind==='rotate'
      const front=document.elementsFromPoint(x,y).find(el=>!el.closest('[data-theme-studio-inspector]'))
      const reachable=outside?x>=12&&y>=12&&x<=innerWidth-12&&y<=innerHeight-12&&!front?.closest('[data-theme-studio-root],[data-theme-studio-widget]')&&pointReachable(target,r,cx,cy):pointReachable(target,r,x,y)
      button.hidden = !this.drag && !reachable
    }
    for (const [kind,button] of this.handles) if (!this.drag && !points.some(p=>p[0]===kind)) { button.remove(); this.handles.delete(kind) }
  }
  private syncToolbar(r:DOMRect,map:(x:number,y:number)=>CanvasPoint):void {
    const config=this.configuration
    if(!config?.selectTool)return
    const key=[config.tool,config.snapping,config.canUndo,config.canRedo,config.reason].join('|')
    if(!this.toolbar){this.toolbar=document.createElement('div');this.toolbar.dataset.canvasToolbar='';this.toolbar.setAttribute('role','toolbar');this.toolbar.setAttribute('aria-label','Canvas tools');this.layer.append(this.toolbar)}
    if(key!==this.toolbarKey){
      const focused=(document.activeElement as HTMLElement|null)?.dataset.canvasQuick
      this.toolbarKey=key
      const button=(id:string,icon:StudioIcon,label:string,pressed?:boolean,disabled=false)=>`<button type="button" data-canvas-quick="${id}" title="${label}" aria-label="${label}" ${pressed===undefined?'':`aria-pressed="${pressed}"`} ${disabled?'disabled':''}>${studioIcon(icon)}</button>`
      this.toolbar.innerHTML=CANVAS_MAIN_TOOLS.map(([id,icon,label])=>button(id,icon,label,id==='spacing'?isCanvasSpacingTool(config.tool):config.tool===id)).join('')+button('snap','magnet','Snap movement to nearby edges and centers',config.snapping)+button('undo','undo','Undo',undefined,!config.canUndo)+button('redo','redo','Redo',undefined,!config.canRedo)+button('exit','close','Exit canvas editing')+(isCanvasSpacingTool(config.tool)?`<div data-canvas-spacing role="group" aria-label="Spacing tools">${CANVAS_SPACING_TOOLS.map(([id,icon,label])=>button(id,icon,label,config.tool===id).replace('</button>',`<span>${label}</span></button>`)).join('')}</div>`:'')
      if(config.reason){const status=document.createElement('div');status.dataset.canvasToolbarStatus='';status.setAttribute('role','status');status.textContent=config.reason;this.toolbar.append(status)}
      this.toolbar.querySelectorAll<HTMLButtonElement>('button').forEach(b=>{b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const id=b.dataset.canvasQuick!;if(id==='exit')this.configuration?.exit?.();else if(id==='snap')this.configuration?.toggleSnap?.();else if(id==='undo'||id==='redo')this.configuration?.history?.(id==='redo');else if(id==='spacing'){if(!isCanvasSpacingTool(config.tool))this.configuration?.selectTool?.('padding')}else this.configuration?.selectTool?.(id as CanvasTool)})})
      if(focused)this.toolbar.querySelector<HTMLButtonElement>(`[data-canvas-quick="${focused}"]`)?.focus({preventScroll:true})
    }
    if(this.drag){this.toolbar.hidden=true;return}
    this.toolbar.hidden=false
    const available=Math.max(80,map(innerWidth-8,0).left-map(0,0).left)
    const capacity=Math.max(1,Math.min(9,Math.floor((available-8)/27)))
    const columns=Math.ceil(9/Math.ceil(9/capacity))
    this.toolbar.style.maxWidth=`${available}px`;this.toolbar.style.gridTemplateColumns=`repeat(${columns},25px)`
    const width=this.toolbar.getBoundingClientRect().width,height=this.toolbar.getBoundingClientRect().height
    const clampX=(x:number)=>Math.max(4,Math.min(innerWidth-width-4,x))
    const clampY=(y:number)=>Math.max(4,Math.min(innerHeight-height-4,y))
    const offset=config.tool==='rotate'||config.tool==='margin'?38:13
    const xs=[clampX((r.left+r.right-width)/2),clampX(r.left),clampX(r.right-width),clampX(r.left-width/2),clampX(r.right-width/2)]
    const ys=[r.top-height-offset,r.bottom+offset].filter(y=>y>=4&&y+height<=innerHeight-4)
    if(!ys.length)ys.push(clampY(r.top-height-offset))
    const occupied=(x:number,y:number)=>[x+3,x+width/2,x+width-3].some(a=>[y+3,y+height/2,y+height-3].some(b=>document.elementsFromPoint(a,b).find(el=>!el.closest('[data-theme-studio-inspector]'))?.closest('[data-theme-studio-root],[data-theme-studio-widget]')))
    const placement=ys.flatMap(y=>xs.map(x=>({x,y}))).find(({x,y})=>!occupied(x,y))
    if(placement){const pos=map(placement.x,placement.y);this.toolbar.style.left=`${pos.left}px`;this.toolbar.style.top=`${pos.top}px`}
    this.toolbar.hidden=r.bottom<0||r.top>innerHeight||!placement||Boolean(this.drag)
    this.toolbar.title=config.reason||'Canvas tools'
  }
  private renderSnaps(lines:SnapLine[]|void):void {
    this.snaps.forEach(el=>el.remove());this.snaps=[]
    if(!lines||!this.map)return
    for(const line of lines){const el=document.createElement('div');el.dataset.canvasSnapLine=line.axis;const a=this.map(line.axis==='x'?line.at:line.from,line.axis==='x'?line.from:line.at),b=this.map(line.axis==='x'?line.at:line.to,line.axis==='x'?line.to:line.at);Object.assign(el.style,{left:`${a.left}px`,top:`${a.top}px`,width:`${Math.max(1,b.left-a.left)}px`,height:`${Math.max(1,b.top-a.top)}px`});this.layer.prepend(el);this.snaps.push(el)}
  }
  private pointerDown(event: PointerEvent, kind: CanvasHandle, button: HTMLButtonElement): void {
    if (event.button !== 0 || !event.isPrimary || this.drag || !this.target) return
    event.preventDefault(); event.stopImmediatePropagation()
    const target = this.target, session = this.configuration?.begin(target,kind,{left:event.clientX,top:event.clientY})
    if (!session) return
    button.focus({preventScroll:true})
    const startX=event.clientX, startY=event.clientY, pointer=event.pointerId
    let moved=false
    const move = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return
      e.preventDefault(); e.stopImmediatePropagation()
      if (!target.isConnected) { finish(false); return }
      const dx=e.clientX-startX, dy=e.clientY-startY
      if (!moved && Math.hypot(dx,dy)<2) return
      moved=true; this.renderSnaps(session.update(dx,dy)); this.refresh()
    }
    const end = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return
      e.preventDefault(); e.stopImmediatePropagation()
      if (e.type==='pointerup') { move(e); finish(moved && target.isConnected) } else finish(false)
    }
    const key = (e: KeyboardEvent) => { if (e.key==='Escape') { e.preventDefault(); e.stopImmediatePropagation(); finish(false) } }
    const cancel = () => finish(false)
    const observer = new MutationObserver(() => { if (!target.isConnected) finish(false) })
    const finish = (commit:boolean) => {
      if (!this.drag) return
      this.drag=null; this.renderSnaps(); delete button.dataset.dragging
      window.removeEventListener('pointermove',move,true); window.removeEventListener('pointerup',end,true); window.removeEventListener('pointercancel',end,true)
      window.removeEventListener('keydown',key,true); window.removeEventListener('blur',cancel); window.removeEventListener('resize',cancel); document.removeEventListener('visibilitychange',cancel)
      button.removeEventListener('lostpointercapture',cancel); observer.disconnect()
      if (button.hasPointerCapture(pointer)) button.releasePointerCapture(pointer)
      session.finish(commit); this.refresh()
    }
    this.drag={cancel}; button.dataset.dragging='true'
    window.addEventListener('pointermove',move,true); window.addEventListener('pointerup',end,true); window.addEventListener('pointercancel',end,true)
    window.addEventListener('keydown',key,true); window.addEventListener('blur',cancel); window.addEventListener('resize',cancel); document.addEventListener('visibilitychange',cancel)
    button.addEventListener('lostpointercapture',cancel); observer.observe(document.body,{childList:true,subtree:true})
    try { button.setPointerCapture(pointer) } catch { finish(false) }
  }
  private keyDown(event: KeyboardEvent, kind: CanvasHandle): void {
    if (!this.target || this.drag) return
    const axes=canvasAxes(kind), step=event.shiftKey?10:1
    const dx=axes.x?(event.key==='ArrowLeft'?-step:event.key==='ArrowRight'?step:0):0
    const dy=axes.y?(event.key==='ArrowUp'?-step:event.key==='ArrowDown'?step:0):0
    if (!dx&&!dy) return
    event.preventDefault(); event.stopPropagation()
    const target=this.target, session=this.configuration?.begin(target,kind)
    if (!session) return
    const r=target.getBoundingClientRect()
    if(kind==='rotate')session.update(dx||dy,0);else session.update(dx*r.width/target.offsetWidth,dy*r.height/target.offsetHeight); session.finish(true); this.refresh()
  }
}
