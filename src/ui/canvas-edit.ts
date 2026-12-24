import { canvasAxes, canvasPaddingDelta, canvasPixel, canvasRotation, type CanvasHandle, type CanvasPoint } from '../inspector/canvas'
import { createStylePacket, type PacketType, type StylePacket } from '../project/model'

export interface CanvasSample {
  width: number; height: number; scaleX: number; scaleY: number
  padding: { top:number; right:number; bottom:number; left:number }
  translateX: number; translateY: number
  margin?: CanvasSample['padding']
  rowGap?: number; columnGap?: number
  layoutDisplay?: 'flex'|'inline-flex'|'grid'|'inline-grid'
  crop?: { x:number; y:number; freeX:number; freeY:number; fit:'cover'|'contain'|'scale-down' }
  rotation?: number; center?: CanvasPoint
}
export function canvasPacketType(handle: CanvasHandle, layoutGap=false): PacketType {
  if(layoutGap&&(handle==='row-gap'||handle==='column-gap'))return 'layout'
  return handle==='crop'?'image':handle==='rotate'?'transform':handle === 'move' ? 'position' : ['width','height','size'].includes(handle) ? 'size' : 'spacing'
}
export function sampleCanvas(target: HTMLElement): CanvasSample | null {
  const style = getComputedStyle(target), rect = target.getBoundingClientRect()
  const width = Number.parseFloat(style.width), height = Number.parseFloat(style.height)
  const padding = {top:parseFloat(style.paddingTop), right:parseFloat(style.paddingRight), bottom:parseFloat(style.paddingBottom), left:parseFloat(style.paddingLeft)}
  const scaleX=rect.width/target.offsetWidth, scaleY=rect.height/target.offsetHeight
  if (![width,height,scaleX,scaleY,...Object.values(padding)].every(Number.isFinite) || scaleX<=0 || scaleY<=0) return null
  // Unsupported relative or 3D native translations cannot be replaced losslessly.
  const translate=style.translate === 'none' || !style.translate ? ['0px','0px'] : style.translate.split(/\s+/)
  const supported=translate.length<=2 && translate.every(value=>/^-?(?:\d+(?:\.\d+)?|\.\d+)px$/.test(value))
  const margin={top:parseFloat(style.marginTop),right:parseFloat(style.marginRight),bottom:parseFloat(style.marginBottom),left:parseFloat(style.marginLeft)}
  const gap=(v:string)=>v==='normal'?0:/^-?(?:\d+(?:\.\d+)?|\.\d+)px$/.test(v)?parseFloat(v):NaN
  let crop:CanvasSample['crop']
  const natural=target instanceof HTMLImageElement?[target.naturalWidth,target.naturalHeight]:target instanceof HTMLVideoElement?[target.videoWidth,target.videoHeight]:null
  const fit=style.objectFit
  const focal=style.objectPosition.split(/\s+/)
  if(natural&&natural.every(n=>n>0)&& (fit==='cover'||fit==='contain'||fit==='scale-down') && focal.length===2&&focal.every(v=>/^-?(?:\d+(?:\.\d+)?|\.\d+)%$/.test(v))) {
    const w=target.clientWidth-padding.left-padding.right,h=target.clientHeight-padding.top-padding.bottom
    const ratio=fit==='cover'?Math.max(w/natural[0],h/natural[1]):Math.min(w/natural[0],h/natural[1],fit==='scale-down'?1:Infinity)
    if(w>0&&h>0&&Number.isFinite(ratio))crop={x:parseFloat(focal[0]),y:parseFloat(focal[1]),freeX:w-natural[0]*ratio,freeY:h-natural[1]*ratio,fit}
    if(crop&&([crop.x,crop.y].some(v=>v<0||v>100)||Math.abs(crop.freeX)<.5&&Math.abs(crop.freeY)<.5))crop=undefined
  }
  return {width,height,scaleX,scaleY,padding,margin,rowGap:gap(style.rowGap),columnGap:gap(style.columnGap),layoutDisplay:['flex','inline-flex','grid','inline-grid'].includes(style.display)?style.display as CanvasSample['layoutDisplay']:undefined,crop,rotation:canvasRotation(target),center:{left:rect.left+rect.width/2,top:rect.top+rect.height/2},translateX:supported?parseFloat(translate[0]):NaN,translateY:supported?parseFloat(translate[1]??'0px'):NaN}
}

/** Capture the initial packet once. No model or store writes during a scrub. */
export function makeCanvasEdit(handle: CanvasHandle, sample: CanvasSample, existing?: StylePacket, start?:CanvasPoint, layoutGap=false): (dx:number,dy:number)=>StylePacket | null {
  const seed = existing ? structuredClone(existing) : { ...createStylePacket(canvasPacketType(handle,layoutGap)), editedFields: [] as string[] }
  // New size packets must not silently enable the separate mobile-safe helper.
  if (!existing && seed.type==='size') seed.mobileSafe=false
  if (!existing && seed.type==='spacing') { delete seed.gap; delete seed.padding }
  if (!existing && seed.type==='layout') { seed.display=sample.layoutDisplay??'normal'; delete seed.gap }
  // Mobile sparse packets can inherit display from Base. Keep the sampled
  // display as compiler context, without acquiring its ownership.
  if (seed.type==='layout'&&seed.display==='normal'&&seed.editedFields!==undefined&&!seed.editedFields.includes('display')&&sample.layoutDisplay)seed.display=sample.layoutDisplay
  if (handle==='crop'&&seed.type==='image'&&seed.objectFit==='native'&&seed.editedFields===undefined) seed.editedFields=['brightness','saturation','contrast','grayscale','hueRotate','blur','sourceQuality']
  if (handle==='rotate'&&seed.type==='transform'&&seed.editedFields===undefined) seed.editedFields=['rotate','scaleLinked','scaleX','scaleY','skewX','skewY']
  return (viewportX,viewportY) => {
    const axes=canvasAxes(handle), dx=axes.x?viewportX/sample.scaleX:0, dy=axes.y?viewportY/sample.scaleY:0
    if (!Number.isFinite(dx)||!Number.isFinite(dy)) return null
    const next=structuredClone(seed), fields:string[]=[]
    if (next.type==='size') {
      const width=canvasPixel(sample.width+dx,0,100000), height=canvasPixel(sample.height+dy,0,100000)
      if (axes.x && Math.abs(width-sample.width)>=.01) { next.width={mode:'fixed',unit:'px',value:width}; fields.push('width') }
      if (axes.y && Math.abs(height-sample.height)>=.01) { next.height={mode:'fixed',unit:'px',value:height}; fields.push('height') }
    } else if(next.type==='layout'&&(handle==='row-gap'||handle==='column-gap')){
      const key=handle==='row-gap'?'rowGap':'columnGap', initial=sample[key]
      if(initial===undefined||!Number.isFinite(initial)||!sample.layoutDisplay)return null
      const value=canvasPixel(initial+(key==='rowGap'?dy:dx),0,10000)
      if(Math.abs(value-initial)>=.01){next[key]={mode:'fixed',value,unit:'px'};fields.push(key)}
    } else if (next.type==='spacing') {
      if(handle==='row-gap'||handle==='column-gap') {
        const key=handle==='row-gap'?'rowGap':'columnGap', initial=sample[key]
        if(initial===undefined||!Number.isFinite(initial))return null
        const value=canvasPixel(initial+(key==='rowGap'?dy:dx),0,10000)
        if(Math.abs(value-initial)>=.01){next[key]=value;fields.push(key)}
      } else if(handle.startsWith('margin-')) {
        const side=handle.slice(7) as keyof CanvasSample['padding'], box=sample.margin
        if(!box||!Number.isFinite(box[side]))return null
        const value=canvasPixel(box[side]-canvasPaddingDelta(side,dx,dy),-500,500)
        if(Math.abs(value-box[side])>=.01){next.margin={...box,[side]:value,linked:false,unit:'px'};fields.push('margin')}
      } else {
        if (handle!=='top'&&handle!=='right'&&handle!=='bottom'&&handle!=='left') return null
        const value=canvasPixel(sample.padding[handle]+canvasPaddingDelta(handle,dx,dy),0,500)
        if (Math.abs(value-sample.padding[handle])>=.01) {next.padding={...sample.padding,[handle]:value,linked:false,unit:'px'}; fields.push('padding')}
      }
    } else if(next.type==='image'&&handle==='crop'&&sample.crop){
      const c=sample.crop
      const x=Math.abs(c.freeX)<.5?c.x:canvasPixel(c.x+dx/c.freeX*100,0,100),y=Math.abs(c.freeY)<.5?c.y:canvasPixel(c.y+dy/c.freeY*100,0,100)
      if(Math.abs(x-c.x)>=.01||Math.abs(y-c.y)>=.01){
        // Both coordinates belong to one CSS declaration. Keep native fit
        // untouched, including when editing a pre-existing tone-only packet.
        next.objectPositionX=x;next.objectPositionY=y;fields.push('objectPositionX','objectPositionY')
      }
    } else if(next.type==='transform'&&handle==='rotate'&&Number.isFinite(sample.rotation)){
      const center=sample.center
      let delta=viewportX
      if(start&&center){const ax=start.left-center.left,ay=start.top-center.top,bx=ax+viewportX,by=ay+viewportY;if(Math.hypot(bx,by)<3)return null;delta=Math.atan2(ax*by-ay*bx,ax*bx+ay*by)*180/Math.PI}
      const rotation=canvasPixel(sample.rotation!+delta,-3600,3600)
      if(Math.abs(rotation-sample.rotation!)>=.01){next.rotate=rotation;fields.push('rotate')}
    } else if (next.type==='position' && handle==='move') {
      const x=canvasPixel(sample.translateX+dx,-100000,100000), y=canvasPixel(sample.translateY+dy,-100000,100000)
      if (!Number.isFinite(x)||!Number.isFinite(y)) return null
      if (Math.abs(x-sample.translateX)>=.01 || Math.abs(y-sample.translateY)>=.01) {
        // Existing anchored positioning keeps its offsets and mode. A native
        // positioned element receives translate only, never position:absolute.
        if (!existing) { next.mode='nudge'; next.unit='px'; fields.push('mode','unit') }
        next.nudgeX=x; next.nudgeY=y; fields.push('nudgeX','nudgeY')
      }
    }
    if (!fields.length) return null
    if (next.editedFields!==undefined) next.editedFields=[...new Set([...next.editedFields,...fields])]
    return next
  }
}
