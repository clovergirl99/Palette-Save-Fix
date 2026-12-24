#!/usr/bin/env python3
"""History and snapshot regression against the built frontend and mocked Spindle host.
Requires Python Playwright and Chromium; no live Lumiverse installation is used.
"""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--chromium',default=None)
parser.add_argument('--preview',type=Path)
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
 def wait():page.wait_for_timeout(430)
 def state():return page.evaluate('savedState.projects.find(p=>p.id===savedState.activeProjectId)')
 def packets():return state()['componentOverrides']
 def undo():root.locator('.ts-project-bar [data-history-step="undo"]').click();wait()
 def redo():root.locator('.ts-project-bar [data-history-step="redo"]').click();wait()
 def history():root.locator('[data-workspace="themes"]').click();root.locator('[data-theme-view="history"]').click()
 assert root.locator('[data-history-step="undo"]').is_disabled()
 root.locator('[data-action="pick-element"]').first.click();page.locator('#toggle').click();root.locator('[data-action="pick-element"]').first.click();wait()
 root.locator('[data-add-packet="background"]:visible').first.click();wait();before=packets();assert len(before)==1
 undo();assert not packets();redo();assert packets()==before
 # A multi-event gradient drag is one history transaction, not one entry per pixel.
 bg=root.locator('[data-packet-type="background"]');bg.locator('[data-mode="gradient"]').click();wait();bg.locator('[data-gradient-add]').click();wait();prior_drag=packets()
 stop=bg.locator('[data-v-stop="1"]');rail=bg.locator('.ts-v-track-rail');stop.scroll_into_view_if_needed();rail.scroll_into_view_if_needed();r=stop.bounding_box();dest=rail.bounding_box();saves=page.evaluate('window.saves')
 page.mouse.move(r['x']+r['width']/2,r['y']+r['height']/2);page.mouse.down();page.mouse.move(dest['x']+dest['width']*.65,dest['y']+dest['height']*.5,steps=8);wait();assert packets()==prior_drag and page.evaluate('window.saves')==saves;page.mouse.up();wait();before=packets();assert before!=prior_drag and page.evaluate('window.saves')==saves+1
 undo();assert packets()==prior_drag;redo();assert packets()==before
 # Keyboard shortcut while focus is within Palette; text inputs keep their native undo.
 root.locator('.ts-project-bar [data-history-step="undo"]').focus();page.keyboard.press('Control+z');wait();assert packets()==prior_drag
 root.locator('.ts-project-bar [data-history-step="redo"]').focus();page.keyboard.press('Control+Shift+z');wait();assert packets()==before
 # apply whole pack; undo must clear ALL pack-owned packets and ledger in one step.
 root.locator('[data-workspace="library"]').click();root.locator('[data-landing-pack="visual-novel"]').click()
 # workbench lives outside root; use visible selectors.
 # A changed recipe transaction should render the main inspector exactly once.
 page.evaluate("""() => {window.inspectorRenders=0;const d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');Object.defineProperty(Element.prototype,'innerHTML',{...d,set(value){if(this.matches('[data-theme-studio-root] .ts-inspector-density'))inspectorRenders++;d.set.call(this,value)}})}""")
 page.locator('[data-pack-layout="bubble"]:visible').first.click();page.locator('[data-pack-selection-mode="defaults"]:visible').first.click();saves=page.evaluate('window.saves');page.evaluate('window.inspectorRenders=0');page.locator('[data-pack-apply-selection]:visible').first.click();wait();applied=state();assert applied['recipeSlots'];assert page.evaluate('window.saves')==saves+1;assert page.evaluate('window.inspectorRenders')==1
 page.locator('button[data-library-action="close"]:visible').first.click();undo();assert packets()==before and state()['recipeSlots']==[];redo();assert packets()==applied['componentOverrides'] and state()['recipeSlots']==applied['recipeSlots']
 # Undo/redo must reload recipe ledger into UI; reset pack remains functional.
 root.locator('[data-workspace="library"]').click();root.locator('[data-landing-pack="visual-novel"]').click();page.locator('[data-library-pack-reset]:visible').first.click();wait();assert state()['recipeSlots']==[];page.locator('button[data-library-action="close"]:visible').first.click();undo();assert state()['recipeSlots']==applied['recipeSlots']
 history();form=root.locator('[data-checkpoint-form]');form.locator('input').fill('Before experimenting');form.locator('button').click();wait();snap=state();assert len(snap['checkpoints'])==1
 # Branch, restore named checkpoint and undo the restoration. Snapshot persists after reload.
 undo();changed=state();assert changed['componentOverrides']!=snap['componentOverrides'];root.locator('[data-checkpoint-restore]').click();wait();assert packets()==snap['componentOverrides'];undo();assert packets()==changed['componentOverrides'];redo();assert packets()==snap['componentOverrides']
 if args.preview:root.screenshot(path=str(args.preview))
 for width in [390,320]:
  page.set_viewport_size({'width':width,'height':800});page.wait_for_timeout(150);assert root.locator('.ts-project-bar').evaluate('el=>el.scrollWidth<=el.clientWidth+1');assert root.locator('.ts-history-form').evaluate('el=>el.scrollWidth<=el.clientWidth+1')
 page.set_viewport_size({'width':1050,'height':1010});page.wait_for_timeout(150)
 saved=page.evaluate('savedState');page.evaluate('async state=>{await teardown();window.initialState=state;window.ready=false}',saved);page.evaluate(mock);page.wait_for_function('window.ready===true');history();assert root.locator('.ts-project-bar [data-history-step="undo"]').is_disabled();assert root.locator('[data-checkpoint-restore]').count()==1
 # User typing retains native undo: a key event on a text field must not travel theme history.
 root.locator('[data-workspace="code"]').click();root.locator('.ts-code-custom-section summary').click();css=root.locator('[data-custom-css]');css.fill('.test { color: red; }');wait();assert state()['customCss']=='.test { color: red; }'
 css.press('Control+z');wait();assert root.locator('[data-workspace-view="code"]').count()==1
 history();root.locator('[data-checkpoint-form] input').fill('Another');root.locator('[data-checkpoint-form] button').click();wait();assert len(state()['checkpoints'])==2
 assert not errors,errors
 browser.close();print('History browser regression passed: pack transaction, ledger restoration, snapshot reload, responsive geometry')
