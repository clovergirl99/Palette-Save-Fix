#!/usr/bin/env python3
"""Native-value-first inspector regression against the built frontend and mocked Spindle host.
Requires Python Playwright and Chromium; no live Lumiverse installation is used.
"""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--chromium',default=None)
parser.add_argument('--preview',type=Path)
parser.add_argument('--modified-preview',type=Path)
parser.add_argument('--visual-preview',type=Path)
parser.add_argument('--visual-edited-preview',type=Path)
args=parser.parse_args()
bundle=(Path(__file__).resolve().parents[1]/'dist/frontend.js').read_text()
html='''<!doctype html><html><head><meta charset="utf-8"><style>
:root{--lumiverse-bg:#101018;--lumiverse-bg-elevated:#181820;--lumiverse-bg-hover:#242433;--lumiverse-border:#303044;--lumiverse-text:#eeedf5;--lumiverse-text-muted:#b4b3c5;--lumiverse-text-dim:#828194;--lumiverse-primary:#b2a2f8;--lumiverse-primary-015:#b2a2f822;--lumiverse-radius:8px;--lumiverse-radius-sm:6px;--lumiverse-font-family:system-ui,sans-serif;--lumiverse-ui-scale:1;color:var(--lumiverse-text);font-family:system-ui,sans-serif;background:#0b0b10}
*{box-sizing:border-box}body{margin:0;display:flex;height:100dvh;overflow:hidden}.mock-main{flex:1;min-width:0;padding:24px;background:#191822}.mock-drawer{width:min(460px,100vw);height:100%;display:flex;flex-direction:column;border-left:1px solid #3a364b;background:#11111a;flex:none}.mock-header{display:flex;align-items:center;justify-content:space-between;padding:16px;font-weight:700;border-bottom:1px solid #45405e;letter-spacing:.08em}.mock-tab{flex:1;min-height:0}.mock-main button{color:white;background:#27243b;border:1px solid #4a4563;padding:10px;border-radius:9px}.mock-main ._card_1hvlc_3{background:#282438;padding:16px;border-radius:12px;margin:12px 0}.mock-main p{line-height:1.5}@media(max-width:600px){.mock-main{display:none}.mock-drawer{width:100vw}}
</style></head><body><main class="mock-main"><h2>Mock Lumiverse host</h2><div data-component="BubbleMessage" class="_card_1hvlc_3 _character_1hvlc_111"><div class="_bubble_1hvlc_4"><div class="_container_1hvlc_5"><button id="toggle" class="_toggle_1hvlc_6" aria-label="Toggle">Toggle <svg width="14" height="14" viewBox="0 0 24 24"><path d="M5 12h14" stroke="currentColor"/></svg></button><p>Palette can edit this component.</p></div></div></div><div data-component="BubbleMessage" class="_card_1hvlc_3 _user_1hvlc_112" data-part="user"><div class="_bubble_1hvlc_4"><div class="_container_1hvlc_5"><button class="_toggle_1hvlc_6" aria-label="Toggle">Toggle</button></div></div></div></main><aside class="mock-drawer"><header class="mock-header">PALETTE <span>×</span></header><div class="mock-tab"></div></aside></body></html>'''
mock='''async () => {const listeners=new Set();const native=[{id:'src/BubbleMessage',label:'BubbleMessage',category:'Messages',selector:'[data-component="BubbleMessage"]',hasCss:true,hasTsx:true},{id:'src/InputArea',label:'InputArea',category:'Chat',selector:'[data-component="InputArea"]',hasCss:true,hasTsx:true}];
const ctx={host:{capabilities:{'theme-catalog-v1':1}},theme:{catalog:{listComponents:()=>native,listVariables:()=>[]}},dom:{createElement:(tag,attrs={})=>{const el=document.createElement(tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);return el},addStyle:css=>{const s=document.createElement('style');s.textContent=css;document.head.append(s);return()=>s.remove()},cleanup(){}},ui:{registerDrawerTab:()=>({root:document.querySelector('.mock-tab'),destroy(){}}),showConfirm:async()=>({confirmed:true})},deferReady(){},ready(){window.ready=true},onBackendMessage(fn){listeners.add(fn);return()=>listeners.delete(fn)},sendToBackend(msg){let type=msg.type==='theme_studio:load_state'?'theme_studio:state_loaded':msg.type==='theme_studio:save_state'?'theme_studio:state_saved':msg.type==='theme_studio:get_theme_baseline'?'theme_studio:theme_baseline':'theme_studio:theme_ok';queueMicrotask(()=>{for(let fn of listeners)fn({type,requestId:msg.requestId,info:{},variables:{'--lumiverse-bg':'#101018'},state:window.initialState??null})});if(msg.type==='theme_studio:save_state')window.savedState=msg.state}};window.teardown=await window.paletteSetup(ctx)}'''
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=args.chromium,headless=True,args=['--no-sandbox']);page=browser.new_page(viewport={'width':1050,'height':1010});page.set_default_timeout(5000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content(html);page.evaluate("async src => {const url = URL.createObjectURL(new Blob([src], {type:'text/javascript'})); try {window.paletteSetup = (await import(url)).setup} finally {URL.revokeObjectURL(url)}}", bundle);page.evaluate(mock);page.wait_for_function('window.ready===true');root=page.locator('[data-theme-studio-root]')
 root.locator('[data-action="pick-element"]').first.click();page.locator('#toggle').click();root.locator('[data-action="pick-element"]').first.click();page.wait_for_timeout(400)
 def view(name):
  root.locator(f'[data-inspector-view="{name}"]').click();page.wait_for_timeout(100);assert root.locator(f'[data-inspector-view="{name}"]').get_attribute('aria-pressed')=='true'
 config=root.locator('.ts-target-config');config.locator('summary').first.click();assert root.locator('[data-target-surface="element"]').is_visible()
 if root.locator('[data-message-side="assistant"]').count(): assert root.locator('[data-message-side="assistant"]').is_visible()
 config.locator('summary').first.click()
 assert root.locator('[data-inspector-view="visual"]').get_attribute('aria-pressed')=='true';assert root.locator('[data-action="toggle-style-menu"]').is_visible();assert root.locator('[data-inspector-value]').count()==0
 if args.visual_preview: page.locator('.mock-drawer').screenshot(path=str(args.visual_preview))
 view('computed');assert root.locator('[data-action="toggle-style-menu"]').count()==0
 search=root.locator('[data-inspector-search]');search.fill('border-radius');assert root.locator('[data-inspector-value="corners"]').is_visible();assert not root.locator('[data-inspector-value="opacity"]').is_visible();search.fill('does not exist');assert root.locator('[data-inspector-no-results]').is_visible();view('visual');view('computed');assert root.locator('[data-inspector-search]').input_value()=='does not exist';root.locator('[data-inspector-search]').fill('')
 def field(key): return root.locator(f'[data-inspector-value="{key}"]')
 def setfield(key,value): field(key).fill(value);field(key).press('Tab');page.wait_for_timeout(500)
 def reset(key): root.locator(f'[data-inspector-reset="{key}"]').click();page.wait_for_timeout(500)
 def packets(): return page.evaluate('savedState.projects[0].componentOverrides.flatMap(o=>o.states.normal)')
 read=root.locator('.ts-style-stack-tools [data-action="reverse-engineer"]');assert read.inner_text()=='Read base';assert read.is_visible();assert root.locator('[data-action="reverse-engineer"]').count()==1;read.click();assert root.locator('[data-inspector-view="visual"]').get_attribute('aria-pressed')=='true';assert root.locator('.ts-observed-banner').filter(has_text='Reading source').is_visible();assert root.locator('[data-packet-type="background"]').is_visible();assert not page.evaluate('window.savedState?.projects[0].componentOverrides?.length || 0');root.locator('[data-action="clear-read-style"]').click();assert not root.locator('[data-action="clear-read-style"]').count();view('computed')
 assert field('opacity').input_value()=='100%',field('opacity').input_value();assert field('fill').input_value()=='#27243b',field('fill').input_value();assert not page.evaluate('window.savedState?.projects[0].componentOverrides?.length || 0')
 if args.preview: page.locator('.mock-drawer').screenshot(path=str(args.preview))
 setfield('padding','20px');assert packets()[0]['editedFields']==['padding'];assert page.locator('#toggle').evaluate('el=>getComputedStyle(el).padding')=='20px';assert page.locator('#toggle').evaluate('el=>getComputedStyle(el).margin')=='0px'
 setfield('gap','9');assert set(packets()[0]['editedFields'])=={'padding','gap'};original=packets()[0]['id'];reset('padding');assert packets()[0]['id']==original;assert packets()[0]['editedFields']==['gap'];assert page.locator('#toggle').evaluate('el=>getComputedStyle(el).padding')=='10px'
 reset('gap');assert not packets()
 setfield('font-size','22px');setfield('font-weight','800');assert len(packets())==1;assert set(packets()[0]['editedFields'])=={'fontSize','fontSizeUnit','fontWeight'};reset('font-size');assert packets()[0]['editedFields']==['fontWeight'];assert page.locator('#toggle').evaluate('el=>getComputedStyle(el).fontWeight')=='800';assert page.locator('#toggle').evaluate('el=>getComputedStyle(el).fontSize')!='22px'
 setfield('width','120px');assert page.locator('#toggle').evaluate('el=>getComputedStyle(el).width')=='120px';setfield('opacity','70%');assert page.locator('#toggle').evaluate('el=>getComputedStyle(el).opacity')=='0.7'
 view('visual');assert root.locator('[data-packet-type="opacity"]').is_visible();slider=root.locator('[data-packet-type="opacity"] input[type=range]');assert slider.count()==1;opacity_id=next(p['id'] for p in packets() if p['type']=='opacity');slider.fill('65');page.wait_for_timeout(500);assert next(p['id'] for p in packets() if p['type']=='opacity')==opacity_id;assert page.locator('#toggle').evaluate('el=>getComputedStyle(el).opacity')=='0.65'
 if args.visual_edited_preview: page.locator('.mock-drawer').screenshot(path=str(args.visual_edited_preview))
 view('computed');assert field('opacity').input_value()=='65%';setfield('opacity','70%')
 field('overflow-y').select_option('auto');page.wait_for_timeout(400);assert next(p for p in packets() if p['type']=='overflow')['editedFields']==['y']
 setfield('fill','#bada55');assert page.locator('#toggle').evaluate('el=>getComputedStyle(el).backgroundColor')=='rgb(186, 218, 85)'
 if args.modified_preview: page.locator('.mock-drawer').screenshot(path=str(args.modified_preview))
 setfield('opacity','234%');assert field('opacity').get_attribute('aria-invalid')=='true';assert next(p for p in packets() if p['type']=='opacity')['value']==.7
 root.locator('[data-inspector-modified]').click();assert root.locator('[data-inspector-value="height"]').count()==0;root.locator('[data-inspector-modified]').click()
 root.locator('[data-responsive-scope="mobile"]').click();root.locator('[data-style-state="hover"]').click();setfield('opacity','40');assert page.evaluate('savedState.projects[0].componentOverrides[0].mobileStates.hover[0].value')==.4
 root.locator('[data-workspace="code"]').click();root.locator('[data-audit-state="hover"]').first.click();page.wait_for_timeout(500);assert root.locator('[data-packet-type="opacity"]').is_visible();view('computed');reset('opacity');assert not page.evaluate('savedState.projects[0].componentOverrides[0].mobileStates?.hover?.length || 0')
 root.locator('[data-responsive-scope="base"]').click();root.locator('[data-style-state="normal"]').click();page.wait_for_timeout(200)
 for width in [390,320]:
  page.set_viewport_size({'width':width,'height':844});page.wait_for_timeout(150);assert root.locator('.ts-scroll').evaluate('el=>el.scrollWidth<=el.clientWidth+2')
 # A saved selector matching the mounted node but not equal to the picker selector must link to its owner.
 page.set_viewport_size({'width':1050,'height':1010})
 state=page.evaluate('savedState'); owner=state['projects'][0]['componentOverrides'][0]; owner['target']['selector']='#toggle'; owner['target']['label']='Saved owner'; owner_id=owner['id']; owner_packet_id=next(p['id'] for p in owner['states']['normal'] if p['type']=='opacity')
 page.evaluate('window.teardown()');page.close()
 page=browser.new_page(viewport={'width':1050,'height':1010});page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content(html);page.evaluate('state=>window.initialState=state',state);page.evaluate("async src => {const url = URL.createObjectURL(new Blob([src], {type:'text/javascript'})); try {window.paletteSetup = (await import(url)).setup} finally {URL.revokeObjectURL(url)}}",bundle);page.evaluate(mock);page.wait_for_function('window.ready===true');root=page.locator('[data-theme-studio-root]')
 root.locator('[data-action="pick-element"]').first.click();page.locator('#toggle').click();root.locator('[data-action="pick-element"]').first.click()
 view('computed');source=root.locator('[data-inspector-advanced="opacity"]');assert source.get_attribute('data-inspector-owner')==owner_id
 source.click();page.wait_for_timeout(250);assert root.locator('[data-packet-type="opacity"]').get_attribute('data-packet-id')==owner_packet_id
 view('computed');setfield('opacity','60');assert page.evaluate('savedState.projects[0].componentOverrides.length')==1;assert next(p['id'] for p in packets() if p['type']=='opacity')==owner_packet_id
 # Audit should still expose saved values after the actual target is unmounted.
 root.locator('[data-workspace="code"]').click();page.evaluate('document.querySelector("#toggle").remove()');root.locator('.ts-audit-head[data-audit-scope="base"]').first.click();view('computed');assert root.locator('.ts-style-stack-tools [data-action="reverse-engineer"]').is_disabled();assert field('opacity').input_value()=='60%';setfield('opacity','55');assert next(p['id'] for p in packets() if p['type']=='opacity')==owner_packet_id
 print('PASS native values, sparse edits, release, scope, code audit, geometry',errors);assert not errors
 page.evaluate('window.teardown()');browser.close()
