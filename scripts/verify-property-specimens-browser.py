#!/usr/bin/env python3
"""Extended property specimen regression against the built frontend and mocked Spindle host.
Requires Python Playwright and Chromium; no live Lumiverse installation is used.
"""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--chromium',default=None)
parser.add_argument('--preview-dir',type=Path)
args=parser.parse_args()
bundle=(Path(__file__).resolve().parents[1]/'dist/frontend.js').read_text()
html='''<!doctype html><html><head><meta charset="utf-8"><style>
:root{--lumiverse-bg:#101018;--lumiverse-bg-elevated:#181820;--lumiverse-bg-hover:#242433;--lumiverse-border:#303044;--lumiverse-text:#eeedf5;--lumiverse-text-muted:#b4b3c5;--lumiverse-text-dim:#828194;--lumiverse-primary:#b2a2f8;--lumiverse-primary-015:#b2a2f822;--lumiverse-radius:8px;--lumiverse-radius-sm:6px;--lumiverse-font-family:system-ui,sans-serif;--lumiverse-ui-scale:1;color:var(--lumiverse-text);font-family:system-ui,sans-serif;background:#0b0b10}
*{box-sizing:border-box}body{margin:0;display:flex;height:100dvh;overflow:hidden}.mock-main{flex:1;min-width:0;padding:24px;background:#191822}.mock-drawer{width:min(460px,100vw);height:100%;display:flex;flex-direction:column;border-left:1px solid #3a364b;background:#11111a;flex:none}.mock-header{display:flex;align-items:center;justify-content:space-between;padding:16px;font-weight:700;border-bottom:1px solid #45405e;letter-spacing:.08em}.mock-tab{flex:1;min-height:0}.mock-main button{color:white;background:#27243b;border:1px solid #4a4563;padding:10px;border-radius:9px}.mock-main ._card_1hvlc_3{background:#282438;padding:16px;border-radius:12px;margin:12px 0}.mock-main p{line-height:1.5}@media(max-width:600px){.mock-main{display:none}.mock-drawer{width:100vw}}
</style></head><body><main class="mock-main"><h2>Mock Lumiverse host</h2><div data-component="BubbleMessage" class="_card_1hvlc_3 _character_1hvlc_111"><div class="_bubble_1hvlc_4"><div class="_container_1hvlc_5"><button id="toggle" class="_toggle_1hvlc_6" aria-label="Toggle">Toggle <svg width="14" height="14" viewBox="0 0 24 24"><path d="M5 12h14" stroke="currentColor"/></svg></button><p>Palette can edit this component.</p></div></div></div><div data-component="BubbleMessage" class="_card_1hvlc_3 _user_1hvlc_112" data-part="user"><div class="_bubble_1hvlc_4"><div class="_container_1hvlc_5"><button class="_toggle_1hvlc_6" aria-label="Toggle">Toggle</button></div></div></div></main><aside class="mock-drawer"><header class="mock-header">PALETTE <span>×</span></header><div class="mock-tab"></div></aside></body></html>'''
mock='''async () => {const listeners=new Set();const native=[{id:'src/BubbleMessage',label:'BubbleMessage',category:'Messages',selector:'[data-component="BubbleMessage"]',hasCss:true,hasTsx:true},{id:'src/InputArea',label:'InputArea',category:'Chat',selector:'[data-component="InputArea"]',hasCss:true,hasTsx:true}];
const ctx={host:{capabilities:{'theme-catalog-v1':1}},theme:{catalog:{listComponents:()=>native,listVariables:()=>[]}},dom:{createElement:(tag,attrs={})=>{const el=document.createElement(tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);return el},addStyle:css=>{const s=document.createElement('style');s.textContent=css;document.head.append(s);return()=>s.remove()},cleanup(){}},ui:{registerDrawerTab:()=>({root:document.querySelector('.mock-tab'),destroy(){}}),showConfirm:async()=>({confirmed:true})},deferReady(){},ready(){window.ready=true},onBackendMessage(fn){listeners.add(fn);return()=>listeners.delete(fn)},sendToBackend(msg){let type=msg.type==='theme_studio:load_state'?'theme_studio:state_loaded':msg.type==='theme_studio:save_state'?'theme_studio:state_saved':msg.type==='theme_studio:get_theme_baseline'?'theme_studio:theme_baseline':'theme_studio:theme_ok';queueMicrotask(()=>{for(let fn of listeners)fn({type,requestId:msg.requestId,info:{},variables:{'--lumiverse-bg':'#101018'},state:window.initialState??null})});if(msg.type==='theme_studio:save_state')(window.savedState=msg.state,window.saves=(window.saves??0)+1)}};window.teardown=await window.paletteSetup(ctx)}'''
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=args.chromium,headless=True,args=['--no-sandbox']);page=browser.new_page(viewport={'width':1050,'height':1010});page.set_default_timeout(5000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content(html);page.evaluate("async src => {const url = URL.createObjectURL(new Blob([src], {type:'text/javascript'})); try {window.paletteSetup = (await import(url)).setup} finally {URL.revokeObjectURL(url)}}", bundle);page.evaluate(mock);page.wait_for_function('window.ready===true');root=page.locator('[data-theme-studio-root]')
 root.locator('[data-action="pick-element"]').first.click();page.locator('#toggle').click();root.locator('[data-action="pick-element"]').first.click();page.wait_for_timeout(400)
 def packets(): return page.evaluate('savedState.projects[0].componentOverrides.flatMap(o=>o.states.normal)')
 def packet(kind): return next(p for p in packets() if p['type']==kind)
 def card(kind): return root.locator(f'[data-packet-type="{kind}"]')
 def add(kind):
  option=root.locator(f'[data-add-packet="{kind}"]:visible').first
  if option.count()==0:
   root.locator('[data-action="toggle-style-menu"]').click()
  root.locator(f'[data-add-packet="{kind}"]:visible').first.click();page.wait_for_timeout(380)
  assert card(kind).is_visible()
 def savewait(): page.wait_for_timeout(400)
 def preview(name,locator):
  if args.preview_dir:
   args.preview_dir.mkdir(parents=True,exist_ok=True);locator.screenshot(path=str(args.preview_dir/f'{name}.png'))
 def drag(control,target,x,y,verify=None):
  control.scroll_into_view_if_needed();target.scroll_into_view_if_needed();rect=control.bounding_box();dest=target.bounding_box();page.mouse.move(rect['x']+rect['width']/2,rect['y']+rect['height']/2);page.mouse.down();page.mouse.move(dest['x']+dest['width']*x,dest['y']+dest['height']*y,steps=8);page.wait_for_timeout(380)
  if verify: verify()
  page.mouse.up();savewait()
 # Read base recognizes a mirrored native mask without authoring an override.
 page.locator('#toggle').evaluate('e=>e.style.maskImage="linear-gradient(to right, transparent 5%, #000 16%, #000 84%, transparent 95%)"')
 root.locator('[data-action="reverse-engineer"]').click()
 assert card('mask').locator('[data-image-mask-side="both"]').get_attribute('aria-pressed')=='true'
 assert card('mask').locator('input[type=number][data-packet-field="image-mask-horizontal-solid"]').input_value()=='68'
 assert not page.evaluate('window.savedState?.projects[0].componentOverrides?.length || 0')
 root.locator('[data-action="clear-read-style"]').click()
 page.locator('#toggle').evaluate('e=>e.style.removeProperty("mask-image")')
 # Compiler-backed pattern tile, including exact alpha and tile scale.
 add('pattern');pattern=card('pattern');pattern.locator('[data-pattern-type="diamonds"]').click();savewait()
 sample=pattern.locator('[data-v-specimen-style]');pattern.locator('input[type=range][data-packet-field="pattern-scale"]').fill('36');savewait()
 assert packet('pattern')['scale']==36 and '36px' in sample.evaluate('e=>getComputedStyle(e).backgroundSize')
 pattern.locator('input[type=range][data-packet-field="pattern-angle"]').fill('64');savewait();assert packet('pattern')['angle']==64 and '64deg' in sample.evaluate('e=>getComputedStyle(e).backgroundImage');preview('pattern',pattern)
 # Real mask CSS and direct handle gesture. Persist only once on release.
 add('mask');mask=card('mask');mask.locator('[data-image-mask-mode="fade"]').click();savewait();mask.locator('[data-image-fade="bottom"]').click();savewait()
 stage=mask.locator('[data-v-mask-stage]');handle=mask.locator('[data-v-field="image-fade-amount"]');before=page.evaluate('window.saves');original=packet('mask')['fade']['amount'];handle.click();savewait();assert page.evaluate('window.saves')==before
 def transient_mask():
  assert page.evaluate('window.saves')==before and packet('mask')['fade']['amount']==original
  assert '45%' in mask.locator('[data-v-specimen-style]').evaluate('e=>getComputedStyle(e).maskImage')
 drag(handle,stage,.5,.45,transient_mask);assert abs(packet('mask')['fade']['amount']-55)<=1;assert page.evaluate('window.saves')==before+1
 assert '45%' in page.locator('#toggle').evaluate('e=>getComputedStyle(e).maskImage')
 handle.scroll_into_view_if_needed();r=handle.bounding_box();dst=stage.bounding_box();page.mouse.move(r['x']+r['width']/2,r['y']+r['height']/2);page.mouse.down();page.mouse.move(dst['x']+dst['width']*.5,dst['y']+dst['height']*.75,steps=4);page.keyboard.press('Escape');page.mouse.up();savewait();assert packet('mask')['fade']['amount']==55 and page.evaluate('window.saves')==before+1;assert '45%' in mask.locator('[data-v-specimen-style]').evaluate('e=>getComputedStyle(e).maskImage');preview('mask',mask)
 mask.locator('[data-image-mask-mode="custom"]').click();savewait();assert mask.locator('[data-v-field]').count()>=2
 custom=packet('mask')['customMask'];assert custom['horizontal']['enabled'];mask.locator('[data-image-mask-side="right"]').click();savewait()
 handle=mask.locator('[data-v-field="image-mask-horizontal-solid"]');drag(handle,stage,.4,.36);assert abs(packet('mask')['customMask']['horizontal']['solidUntil']-40)<=1
 handle=mask.locator('[data-v-field="image-mask-horizontal-fade"]');handle.press('ArrowLeft');savewait();assert packet('mask')['customMask']['horizontal']['fadeUntil']==custom['horizontal']['fadeUntil']-1
 preview('mask-custom',mask)
 # Symmetric side fade is one layer, with mirrored draggable boundaries.
 mask.locator('[data-image-mask-side="both"]').click();savewait()
 assert packet('mask')['customMask']['horizontal']['side']=='both'
 left=mask.locator('[data-v-field="image-mask-horizontal-solid"][data-v-direction="left"]');right=mask.locator('[data-v-field="image-mask-horizontal-solid"][data-v-direction="right"]')
 assert left.count()==right.count()==1
 before=page.evaluate('window.saves');original=packet('mask')['customMask']['horizontal']['solidUntil']
 def transient_both():
  assert page.evaluate('window.saves')==before and packet('mask')['customMask']['horizontal']['solidUntil']==original
  assert left.evaluate('e=>e.style.getPropertyValue("--v-boundary")')=='20%'
  assert right.evaluate('e=>e.style.getPropertyValue("--v-boundary")')=='80%'
 drag(right,stage,.8,.36,transient_both)
 assert packet('mask')['customMask']['horizontal']['solidUntil']==60 and page.evaluate('window.saves')==before+1
 drag(left,stage,.25,.36)
 assert packet('mask')['customMask']['horizontal']['solidUntil']==50
 right.press('ArrowRight');savewait();assert packet('mask')['customMask']['horizontal']['solidUntil']==51
 assert right.evaluate('e=>e===document.activeElement')
 preview('mask-both',mask)
 # Border edges really compile and survive normalization/persistence.
 add('border');border=card('border');identity=packet('border')['id'];border.locator('[data-packet-field="border-style"]').select_option('dashed');savewait();border.locator('input[type=range][data-packet-field="border-width"]').fill('4');savewait()
 border.locator('[data-v-border-edge="0"]').click();savewait();border.locator('[data-v-border-edge="2"]').click();savewait();assert packet('border')['edgeMask']==10 and packet('border')['id']==identity
 assert page.locator('#toggle').evaluate('e=>[getComputedStyle(e).borderTopStyle,getComputedStyle(e).borderRightStyle,getComputedStyle(e).borderBottomStyle,getComputedStyle(e).borderLeftStyle]')==['none','dashed','none','dashed']
 assert border.locator('[data-v-specimen-style]').evaluate('e=>getComputedStyle(e).borderRightWidth')=='4px'
 border.locator('[data-v-border-edge="0"]').click();savewait();assert packet('border')['edgeMask']==11;preview('border',border)
 # Glass quick strength uses exact multi-field mutation, not an approximate CSS filter.
 add('glass');glass=card('glass');glass.locator('input[type=range][data-packet-field="glass-frost-strength"]').fill('65');savewait();assert packet('glass')['blur']==27 and 'blur(27px)' in glass.locator('[data-v-specimen-style]').evaluate('e=>getComputedStyle(e).backdropFilter');preview('glass',glass)
 add('typography');typ=card('typography');typ.locator('input[type=range][data-packet-field="typography-size"]').fill('24');savewait();assert packet('typography')['fontSize']==24 and typ.locator('[data-v-specimen-style]').evaluate('e=>getComputedStyle(e).fontSize')=='24px'
 typ.locator('[data-packet-field="typography-weight"]').select_option('700');savewait();assert typ.locator('[data-v-specimen-style]').evaluate('e=>getComputedStyle(e).fontWeight')=='700';assert typ.locator('[data-v-specimen-style] span').evaluate('e=>getComputedStyle(e).fontWeight')=='400';assert typ.locator('[data-v-specimen-style] b').evaluate('e=>getComputedStyle(e).fontWeight')=='700';assert typ.locator('[data-v-specimen-style] em').evaluate('e=>getComputedStyle(e).fontStyle')=='italic';typ.locator('[data-typography-align="center"]').click();savewait();assert typ.locator('[data-v-specimen-style]').evaluate('e=>getComputedStyle(e).textAlign')=='center';preview('typography',typ)
 # A real independent scroll box, not a static illustration.
 add('overflow');overflow=card('overflow');overflow.locator('[data-packet-field="overflow-x"]').select_option('hidden');savewait();overflow.locator('[data-packet-field="overflow-y"]').select_option('auto');savewait();overflow.locator('[data-packet-field="overflow-overscrollY"]').select_option('contain');savewait();frame=overflow.locator('[data-v-specimen-style]');assert frame.evaluate('e=>getComputedStyle(e).overflowY')=='auto';frame.evaluate('e=>e.scrollTop=70');assert frame.evaluate('e=>e.scrollTop')==70;preview('overflow',overflow)
 add('position');pos=card('position');pos.locator('[data-position-mode="nudge"]').click();savewait();pad=pos.locator('[data-v-prefix="position-nudge"]');before=page.evaluate('window.saves');drag(pad,pad,.62,.42);assert abs(packet('position')['nudgeX']-48)<=2 and abs(packet('position')['nudgeY']+32)<=2;assert page.evaluate('window.saves')==before+1
 pad.press('ArrowRight');savewait();assert packet('position')['nudgeX']>=47
 before=page.evaluate('window.saves');original=packet('position')['nudgeX'];sample=pos.locator('[data-v-position-item]');initial=sample.get_attribute('style');pad.scroll_into_view_if_needed();r=pad.bounding_box();page.mouse.move(r['x']+r['width']*.5,r['y']+r['height']*.5);page.mouse.down();page.mouse.move(r['x']+r['width']*.4,r['y']+r['height']*.65,steps=5);assert sample.get_attribute('style')!=initial;page.keyboard.press('Escape');page.mouse.up();savewait();assert packet('position')['nudgeX']==original and page.evaluate('window.saves')==before;assert sample.get_attribute('style')==initial
 pos.locator('[data-position-layer="overlay"]').click();savewait();assert pos.locator('[data-v-position-item]').evaluate('e=>getComputedStyle(e).zIndex')=='3';preview('position-nudge',pos)
 pos.locator('[data-position-mode="screen"]').click();savewait();inp=pos.locator('[data-packet-field="position-top"]');inp.fill('12');inp.press('Tab');savewait();assert packet('position')['top']==12;assert pos.locator('[data-v-position-item]').evaluate('e=>e.style.top')=='12px';preview('position-anchor',pos)
 root.locator('[data-responsive-scope="base"]').click();page.wait_for_timeout(150)
 for width in [390,320]:
  page.set_viewport_size({'width':width,'height':844});page.wait_for_timeout(180)
  assert root.locator('.ts-scroll').evaluate('e=>e.scrollWidth<=e.clientWidth+2'),width
  for kind in ['pattern','mask','border','glass','typography','overflow','position']:
   assert card(kind).evaluate('e=>e.scrollWidth<=e.clientWidth+2'),(kind,width)
  preview(f'mask-{width}',mask)
 print('PASS seven property specimens, persistent mask handles, per-edge border, compiler-backed CSS, actual scrolling and nudge; narrow geometry',errors);assert not errors
 page.evaluate('window.teardown()');browser.close()
