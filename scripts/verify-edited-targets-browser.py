#!/usr/bin/env python3
"""Edited-target navigation regression against the built frontend and mocked Spindle host.
Requires Python Playwright and Chromium; no live Lumiverse installation is used.
"""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--chromium',default=None)
parser.add_argument('--preview',type=Path)
parser.add_argument('--quick-preview',type=Path)
args=parser.parse_args()
bundle=(Path(__file__).resolve().parents[1]/'dist/frontend.js').read_text()
html='''<!doctype html><html><head><meta charset="utf-8"><style>
:root{--lumiverse-bg:#101018;--lumiverse-bg-elevated:#181820;--lumiverse-bg-hover:#242433;--lumiverse-border:#303044;--lumiverse-text:#eeedf5;--lumiverse-text-muted:#b4b3c5;--lumiverse-text-dim:#828194;--lumiverse-primary:#b2a2f8;--lumiverse-primary-015:#b2a2f822;--lumiverse-radius:8px;--lumiverse-radius-sm:6px;--lumiverse-font-family:system-ui,sans-serif;--lumiverse-ui-scale:1;color:var(--lumiverse-text);font-family:system-ui,sans-serif;background:#0b0b10}
*{box-sizing:border-box}body{margin:0;display:flex;height:100dvh;overflow:hidden}.mock-main{flex:1;min-width:0;padding:24px;background:#191822}.mock-drawer{width:min(460px,100vw);height:100%;display:flex;flex-direction:column;border-left:1px solid #3a364b;background:#11111a;flex:none}.mock-header{display:flex;align-items:center;justify-content:space-between;padding:16px;font-weight:700;border-bottom:1px solid #45405e;letter-spacing:.08em}.mock-tab{flex:1;min-height:0}.mock-main button{color:white;background:#27243b;border:1px solid #4a4563;padding:10px;border-radius:9px}.mock-main ._card_1hvlc_3{background:#282438;padding:16px;border-radius:12px;margin:12px 0}.mock-main p{line-height:1.5}@media(max-width:600px){.mock-main{display:none}.mock-drawer{width:100vw}}
</style></head><body><main class="mock-main"><h2>Mock Lumiverse host</h2><div data-component="BubbleMessage" class="_card_1hvlc_3 _character_1hvlc_111"><div class="_bubble_1hvlc_4"><div class="_container_1hvlc_5"><button id="toggle" class="_toggle_1hvlc_6" aria-label="Toggle">Toggle <svg width="14" height="14" viewBox="0 0 24 24"><path d="M5 12h14" stroke="currentColor"/></svg></button><p>Palette can edit this component.</p></div></div></div><div data-component="BubbleMessage" class="_card_1hvlc_3 _user_1hvlc_112" data-part="user"><div class="_bubble_1hvlc_4"><div class="_container_1hvlc_5"><button class="_toggle_1hvlc_6" aria-label="Toggle">Toggle</button></div></div></div></main><aside class="mock-drawer"><header class="mock-header">PALETTE <span>×</span></header><div class="mock-tab"></div></aside></body></html>'''
mock='''async () => {const listeners=new Set();const native=[{id:'src/BubbleMessage',label:'BubbleMessage',category:'Messages',selector:'[data-component="BubbleMessage"]',hasCss:true,hasTsx:true},{id:'src/InputArea',label:'InputArea',category:'Chat',selector:'[data-component="InputArea"]',hasCss:true,hasTsx:true}];
const ctx={host:{capabilities:{'theme-catalog-v1':1}},theme:{catalog:{listComponents:()=>native,listVariables:()=>[]}},dom:{createElement:(tag,attrs={})=>{const el=document.createElement(tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);return el},addStyle:css=>{const s=document.createElement('style');s.textContent=css;document.head.append(s);return()=>s.remove()},cleanup(){}},ui:{registerDrawerTab:()=>({root:document.querySelector('.mock-tab'),destroy(){}}),showConfirm:async()=>({confirmed:true})},deferReady(){},ready(){window.ready=true},onBackendMessage(fn){listeners.add(fn);return()=>listeners.delete(fn)},sendToBackend(msg){let type=msg.type==='theme_studio:load_state'?'theme_studio:state_loaded':msg.type==='theme_studio:save_state'?'theme_studio:state_saved':msg.type==='theme_studio:get_theme_baseline'?'theme_studio:theme_baseline':'theme_studio:theme_ok';queueMicrotask(()=>{for(let fn of listeners)fn({type,requestId:msg.requestId,info:{},variables:{'--lumiverse-bg':'#101018'},state:window.initialState??null})});if(msg.type==='theme_studio:save_state')window.savedState=msg.state}};window.teardown=await window.paletteSetup(ctx)}'''
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=args.chromium,headless=True,args=['--no-sandbox'])
 page=browser.new_page(viewport={'width':1050,'height':850});page.set_default_timeout(8000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def start(state=None):
  page.set_content(html)
  if state is not None: page.evaluate('state=>window.initialState=state',state)
  page.evaluate("async src => {const url = URL.createObjectURL(new Blob([src], {type:'text/javascript'})); try {window.paletteSetup = (await import(url)).setup} finally {URL.revokeObjectURL(url)}}",bundle)
  page.evaluate(mock);page.locator('.ts-style-map-disclosure summary').wait_for()
 start();root=page.locator('[data-theme-studio-root]');quick=root.locator('.ts-style-map-inline-body');shortcut=root.locator('.ts-style-map-disclosure summary')
 shortcut.click();quick.locator('[data-map-tab="authored"]').wait_for();assert 'No saved edits' in quick.inner_text();shortcut.click()
 root.locator('[data-action="pick-element"]').first.click();page.locator('#toggle').click();root.locator('[data-action="pick-element"]').first.click()
 root.locator('[data-inspector-view="computed"]').click();field=root.locator('[data-inspector-value="opacity"]');field.fill('60');field.press('Tab');page.wait_for_timeout(450)
 state=page.evaluate('savedState');owner=state['projects'][0]['componentOverrides'][0];pid=owner['states']['normal'][0]['id'];ownerid=owner['id']
 # Seed a mobile-only unmounted pseudo-surface and a hidden target. Keep exact saved IDs.
 import copy
 ghost=copy.deepcopy(owner);ghost['id']='ghost-owner';ghost['target']['selector']='#not-mounted::after';ghost['target']['label']='Missing decoration';ghost['states']={'normal':[]};ghost['mobileStates']={'hover':[dict(owner['states']['normal'][0],id='ghost-packet')]}
 hidden=copy.deepcopy(owner);hidden['id']='hidden-owner';hidden['target']['selector']='#hidden-node';hidden['target']['label']='Hidden control';hidden['states']={'normal':[dict(owner['states']['normal'][0],id='hidden-packet')]}
 state['projects'][0]['componentOverrides'] += [ghost,hidden]
 group_parent=dict(owner['target'],selector='#group-parent',label='Shared parent')
 group_members=[{'id':'member-'+str(i),'label':'Member '+str(i),'target':dict(owner['target'],selector='#member-'+str(i))} for i in range(2)]
 group_layout={'mode':'row','columns':2,'gap':{'mode':'fixed','value':8,'unit':'px'},'justify':'stretch','align':'stretch','otherSiblings':'full-width'}
 state['projects'][0]['layoutGroups']=[{'id':'group-owner','name':'Saved layout','parent':group_parent,'members':group_members,'base':group_layout,'mobile':dict(group_layout,mode='column',columns=1)}]
 page.evaluate('window.teardown()');page.reload();start(state);root=page.locator('[data-theme-studio-root]');quick=root.locator('.ts-style-map-inline-body');shortcut=root.locator('.ts-style-map-disclosure summary')
 page.evaluate("document.querySelector('.mock-main').insertAdjacentHTML('beforeend','<button id=hidden-node style=display:none>Hidden</button>');window.mapScans=0;const q=document.querySelectorAll.bind(document);document.querySelectorAll=(selector)=>{if(typeof selector==='string'&&selector.startsWith('[data-component],h1,h2'))window.mapScans++;return q(selector)}")
 shortcut.click();quick.locator('[data-map-tab="authored"]').wait_for();assert quick.locator('[data-edited-target]').count()==4;assert page.evaluate('mapScans')==0
 quick.locator('[data-style-map-search]').fill('missing');assert quick.locator('[data-edited-target]').count()==1
 quick.locator('[data-style-map-search]').fill('');assert quick.locator('[data-edited-target]').count()==4
 if args.quick_preview: page.locator('.mock-drawer').screenshot(path=str(args.quick_preview))
 assert quick.locator('[data-map-tab="authored"]').get_attribute('aria-pressed')=='true'
 quick.locator('[data-map-tab="dom"]').click();assert page.evaluate('mapScans')==1;assert quick.locator('[data-style-map-inspect]').count()>0;assert quick.locator('[data-edited-target]').count()==0
 search=quick.locator('[data-style-map-search]');search.fill('Missing decoration');assert quick.locator('[data-style-map-inspect]').count()==0;search.fill('')
 if args.preview: page.locator('.mock-drawer').screenshot(path=str(args.preview))
 quick.locator('[data-map-refresh]').click();assert page.evaluate('mapScans')==2
 quick.locator('[data-map-tab="authored"]').click();assert page.evaluate('mapScans')==2;assert quick.locator('[data-edited-target]').count()==4
 quick.locator('.ts-edited-target-locations [data-audit-owner="ghost-owner"]').click();assert not quick.is_visible();assert root.locator('[data-responsive-scope="mobile"]').get_attribute('aria-pressed')=='true';assert root.locator('[data-style-state="hover"]').get_attribute('aria-pressed')=='true';assert root.locator('[data-packet-id="ghost-packet"]').is_visible()
 shortcut.click();quick.locator('.ts-edited-target-main[data-audit-owner="'+ownerid+'"]').click();assert not quick.is_visible();assert root.locator('[data-packet-id="'+pid+'"]').is_visible();assert root.locator('[data-responsive-scope="base"]').get_attribute('aria-pressed')=='true';assert page.evaluate('mapScans')==2
 # Re-edit original owner and verify no duplicated override or packet.
 root.locator('[data-inspector-view="computed"]').click();field=root.locator('[data-inspector-value="opacity"]');field.fill('45');field.press('Tab');page.wait_for_timeout(450)
 saved=page.evaluate('savedState.projects[0].componentOverrides');assert len(saved)==3;updated=next(o for o in saved if o['id']==ownerid);assert updated['states']['normal'][0]['id']==pid and updated['states']['normal'][0]['value']==.45,updated
 shortcut.click();quick.locator('.ts-edited-target-locations [data-audit-owner="group-owner"][data-audit-scope="mobile"]').click();assert root.locator('[data-layout-group-id="group-owner"]').is_visible();assert root.locator('[data-group-responsive-scope="mobile"]').get_attribute('aria-pressed')=='true'
 shortcut.click();quick.locator('[data-map-tab="dom"]').click();quick.locator('[data-style-map-inspect]').first.click();assert not root.locator('[data-layout-group-id]').count();assert not quick.is_visible()
 shortcut.click();quick.locator('.ts-edited-target-main[data-audit-owner="'+ownerid+'"]').click();assert root.locator('[data-packet-id="'+pid+'"]').is_visible()
 assert root.locator('.ts-style-stack-tools summary').inner_text()=='Save style'
 assert root.locator('.ts-style-stack-tools [data-action]').count()==4
 assert root.locator('.ts-style-stack-tools [data-action="reverse-engineer"]').inner_text()=='Read base'
 assert root.locator('.ts-element-browser').count()==0
 assert root.locator('[data-action="edited-targets"]').count()==0
 for width in (390,320):
  page.set_viewport_size({'width':width,'height':750});page.wait_for_timeout(200);shortcut.click();quick.locator('[data-map-tab="authored"]').wait_for();assert quick.is_visible();assert quick.evaluate('el=>el.scrollWidth<=el.clientWidth+2');assert root.locator('.ts-workbar').evaluate('el=>el.scrollWidth<=el.clientWidth+2');quick.locator('[data-style-map-search]').press('Escape');assert not quick.is_visible();assert root.locator('.ts-property-context').evaluate('el=>el.scrollWidth<=el.clientWidth+2')
 # Both header actions fit; the Save style menu opens inward in a narrow drawer.
 assert root.locator('.ts-style-stack-head').evaluate('el=>el.scrollWidth<=el.clientWidth+2')
 save=root.locator('.ts-save-style-menu > summary');save.click();popover=root.locator('.ts-save-style-popover');assert popover.is_visible()
 assert popover.evaluate('el=>{const b=el.getBoundingClientRect(),r=el.closest("[data-theme-studio-root]").getBoundingClientRect();return b.left>=r.left-1 && b.right<=r.right+1}')
 save.click()
 assert not errors,errors;print('PASS edited owners, search, hidden/unmounted pseudo, direct jump, exact identity, mobile geometry, no discovery scan on quick navigation')
 page.evaluate('window.teardown()');browser.close()
