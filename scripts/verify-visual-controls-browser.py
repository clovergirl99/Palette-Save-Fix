#!/usr/bin/env python3
"""Visual property control regression against the built frontend and mocked Spindle host.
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
 add('background');card('background').locator('[data-mode="gradient"]').click();savewait();bg=card('background');identity=packet('background')['id'];assert bg.locator('[data-v-stop-panel]:visible').count()==1
 bg.locator('[data-gradient-add]').click();savewait();assert len(packet('background')['gradient']['stops'])==3;assert bg.locator('[data-v-stop="1"]').get_attribute('aria-pressed')=='true'
 original=packet('background')['gradient']['stops'][1]['position'];before=page.evaluate('window.saves')
 def transient():
  assert packet('background')['gradient']['stops'][1]['position']==original
  assert page.evaluate('window.saves')==before
  assert bg.locator('[data-v-stop="1"]').get_attribute('style').find('--v-pos: 65%')!=-1
  assert '65%' in page.locator('#toggle').evaluate('e=>getComputedStyle(e).backgroundImage')
 drag(bg.locator('[data-v-stop="1"]'),bg.locator('.ts-v-track-rail'),.65,.5,transient)
 assert packet('background')['gradient']['stops'][1]['position']==65;assert packet('background')['id']==identity;assert page.evaluate('window.saves')==before+1
 # Cancel restores UI and app CSS without saving.
 stop=bg.locator('[data-v-stop="1"]');rail=bg.locator('.ts-v-track-rail');stop.scroll_into_view_if_needed();r=stop.bounding_box();dest=rail.bounding_box();page.mouse.move(r['x']+r['width']/2,r['y']+r['height']/2);page.mouse.down();page.mouse.move(dest['x']+dest['width']*.3,dest['y']+7,steps=5);page.keyboard.press('Escape');page.mouse.up();savewait();assert packet('background')['gradient']['stops'][1]['position']==65;assert '65%' in page.locator('#toggle').evaluate('e=>getComputedStyle(e).backgroundImage')
 bg.locator('[data-v-stop="1"]').press('ArrowRight');savewait();assert packet('background')['gradient']['stops'][1]['position']==66
 bg.locator('[data-v-stop-select]').select_option('0');assert bg.locator('[data-v-stop-panel="0"]').is_visible();assert bg.locator('[data-v-stop-panel]:visible').count()==1
 dial=bg.locator('[data-v-drag="angle"]');drag(dial,dial,.9,.5);assert packet('background')['gradient']['angle']==90
 preview('gradient',bg)
 bg.locator('[data-v-stop-select]').select_option('1');bg.locator('[data-gradient-remove="1"]').click();savewait();assert len(packet('background')['gradient']['stops'])==2
 bg.locator('[data-mode="image"]').click();savewait();pad=bg.locator('[data-v-prefix="background-image"]');before=page.evaluate('window.saves');drag(pad,pad,.74,.27);pos=packet('background')['image'];assert abs(pos['positionX']-74)<=1 and abs(pos['positionY']-27)<=1;assert page.evaluate('window.saves')==before+1;preview('image-position',bg)
 add('text');ink=card('text');ink.locator('[data-text-mode="gradient"]').click();savewait();assert ink.locator('[data-v-gradient="text-gradient"]').is_visible();drag(ink.locator('[data-v-stop="0"]'),ink.locator('.ts-v-track-rail'),.2,.5);assert abs(packet('text')['gradient']['stops'][0]['position']-20)<=1
 add('spacing');spacing=card('spacing');padding_id=packet('spacing')['id'];side=spacing.locator('[data-packet-field="spacing-padding-left"]');side.fill('22');side.press('Tab');savewait();assert packet('spacing')['padding']['left']==22;assert packet('spacing')['padding']['top']!=22;assert packet('spacing')['id']==padding_id
 spacing.locator('[data-packet-field="spacing-margin-top"]').fill('-8');spacing.locator('[data-packet-field="spacing-margin-top"]').press('Tab');savewait();assert packet('spacing')['margin']['top']==-8
 # Scrubbing a side previews without persistence, then commits exactly once.
 side=spacing.locator('[data-packet-field="spacing-padding-left"]');side.scroll_into_view_if_needed();r=side.bounding_box();x=r['x']+r['width']/2;y=r['y']+r['height']/2;before=page.evaluate('window.saves');prior=packet('spacing')['padding'].copy()
 page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+30,y,steps=8);page.wait_for_timeout(250)
 assert side.input_value()=='52' and packet('spacing')['padding']==prior and page.evaluate('window.saves')==before
 assert page.locator('#toggle').evaluate('e=>getComputedStyle(e).paddingLeft')=='52px'
 page.mouse.up();savewait();assert packet('spacing')['padding']==dict(prior,left=52) and page.evaluate('window.saves')==before+1
 root.locator('[data-history-step=undo]').first.click();savewait();assert packet('spacing')['padding']==prior
 root.locator('[data-history-step=redo]').first.click();savewait();assert packet('spacing')['padding']==dict(prior,left=52)
 # Cancel restores both the field and actual CSS.
 side=spacing.locator('[data-packet-field="spacing-padding-left"]');r=side.bounding_box();x=r['x']+r['width']/2;y=r['y']+r['height']/2;before=page.evaluate('window.saves');page.mouse.move(x,y);page.mouse.down();page.mouse.move(x-25,y,steps=6);page.keyboard.press('Escape');page.mouse.up();savewait();assert side.input_value()=='52' and page.evaluate('window.saves')==before
 assert page.locator('#toggle').evaluate('e=>getComputedStyle(e).paddingLeft')=='52px'
 # A normal click must still allow exact input and must not save by itself.
 side.click();assert side.evaluate('e=>document.activeElement===e');assert page.evaluate('window.saves')==before;side.fill('22');side.press('Tab');savewait();assert packet('spacing')['padding']['left']==22
 preview('spacing',spacing)
 add('placement');align=card('placement');align.locator('[data-v-align="end:start"]').click();savewait();assert packet('placement')['horizontal']=='end' and packet('placement')['vertical']=='start';assert align.locator('[data-v-align="end:start"]').get_attribute('aria-pressed')=='true';preview('alignment',align)
 add('layout');layout=card('layout');layout.locator('[data-packet-field="layout-display"]').select_option('flex');savewait();layout.locator('[data-packet-field="layout-direction"]').select_option('column-reverse');savewait();layout.locator('[data-v-align="start:end"]').click();savewait();assert packet('layout')['justify']=='start' and packet('layout')['align']=='start';assert layout.locator('[data-v-align="start:end"]').get_attribute('aria-pressed')=='true';preview('container-alignment',layout)
 add('corners');corners=card('corners');corners.locator('input[type=range][data-packet-field="corners-all"]').fill('27');savewait();assert packet('corners')['topLeft']==27;assert corners.locator('[data-v-corners]').evaluate('e=>e.style.borderTopLeftRadius')=='27px';preview('corners',corners)
 add('shadow');shadow=card('shadow');shadow.locator('summary').click();pad=shadow.locator('[data-v-prefix="shadow"]');drag(pad,pad,.65,.35);assert abs(packet('shadow')['x']-30)<=2 and abs(packet('shadow')['y']+30)<=2;preview('shadow',shadow)
 add('transform');transform=card('transform');transform.locator('input[type=range][data-packet-field="transform-rotate"]').fill('22');savewait();assert packet('transform')['rotate']==22;assert '22deg' in transform.locator('[data-v-transform]').evaluate('e=>e.style.transform');preview('transform',transform)
 add('image');image=card('image');image.locator('[data-image-fit="cover"]').click();savewait();focal=image.locator('[data-v-prefix="image-position"]');drag(focal,focal,.36,.71);assert abs(packet('image')['objectPositionX']-36)<=1 and abs(packet('image')['objectPositionY']-71)<=1;preview('media-position',image)
 # Existing controls and persisted source must remain usable at narrow widths.
 root.locator('[data-responsive-scope="base"]').click();page.wait_for_timeout(150)
 for width in [390,320]:
  page.set_viewport_size({'width':width,'height':844});page.wait_for_timeout(180)
  assert root.locator('.ts-scroll').evaluate('e=>e.scrollWidth<=e.clientWidth+2'),width
  for kind in ['background','text','spacing','placement','layout','corners','shadow','transform','image']:
   assert card(kind).evaluate('e=>e.scrollWidth<=e.clientWidth+2'),(kind,width)
  preview(f'width-{width}',spacing)
 # Dispatch a real Chromium touch sequence into the focal pad.
 pad=bg.locator('[data-v-prefix="background-image"]');pad.scroll_into_view_if_needed();r=pad.bounding_box()
 cdp=page.context.new_cdp_session(page);cdp.send('Emulation.setTouchEmulationEnabled',{'enabled':True,'maxTouchPoints':1})
 def touch(kind,x=None,y=None):
  points=[] if x is None else [{'x':r['x']+r['width']*x,'y':r['y']+r['height']*y,'id':1}]
  cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':points})
 before=page.evaluate('window.saves');touch('touchStart',.45,.45);touch('touchMove',.65,.35);touch('touchEnd');savewait();pos=packet('background')['image'];assert abs(pos['positionX']-65)<=2 and abs(pos['positionY']-35)<=2;assert page.evaluate('window.saves')==before+1
 print('PASS visual gradients, pointer preview/commit/cancel, keyboard, two-axis focal position, box model, alignment, corners, shadow, transform, narrow geometry',errors);assert not errors
 page.evaluate('window.teardown()');browser.close()
