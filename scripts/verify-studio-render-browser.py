#!/usr/bin/env python3
"""Measure inspector DOM identity and unnecessary listener work on the actual bundle.
Requires Python Playwright and Chromium. Optional baseline uses the same fixture.
"""
import argparse
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--chromium',default=None)
parser.add_argument('--baseline-bundle',type=Path)
args=parser.parse_args()
bundle=Path(__file__).resolve().parents[1]/'dist/frontend.js'
html='''<!doctype html><html><head><meta charset="utf-8"><style>
:root{--lumiverse-bg:#101018;--lumiverse-bg-elevated:#181820;--lumiverse-bg-hover:#242433;--lumiverse-border:#303044;--lumiverse-text:#eeedf5;--lumiverse-text-muted:#b4b3c5;--lumiverse-text-dim:#828194;--lumiverse-primary:#b2a2f8;--lumiverse-primary-015:#b2a2f822;--lumiverse-radius:8px;--lumiverse-radius-sm:6px;--lumiverse-font-family:system-ui,sans-serif;--lumiverse-ui-scale:1;color:var(--lumiverse-text);font-family:system-ui,sans-serif;background:#0b0b10}
*{box-sizing:border-box}body{margin:0;display:flex;height:100dvh;overflow:hidden}.mock-main{flex:1;min-width:0;padding:24px;background:#191822}.mock-drawer{width:min(460px,100vw);height:100%;display:flex;flex-direction:column;border-left:1px solid #3a364b;background:#11111a;flex:none}.mock-header{display:flex;align-items:center;justify-content:space-between;padding:16px;font-weight:700;border-bottom:1px solid #45405e;letter-spacing:.08em}.mock-tab{flex:1;min-height:0}.mock-main button{color:white;background:#27243b;border:1px solid #4a4563;padding:10px;border-radius:9px}.mock-main ._card_1hvlc_3{background:#282438;padding:16px;border-radius:12px;margin:12px 0}.mock-main p{line-height:1.5}@media(max-width:600px){.mock-main{display:none}.mock-drawer{width:100vw}}
</style></head><body><main class="mock-main"><h2>Mock Lumiverse host</h2><div data-component="BubbleMessage" class="_card_1hvlc_3 _character_1hvlc_111"><div class="_bubble_1hvlc_4"><div class="_container_1hvlc_5"><button id="toggle" class="_toggle_1hvlc_6" aria-label="Toggle">Toggle <svg width="14" height="14" viewBox="0 0 24 24"><path d="M5 12h14" stroke="currentColor"/></svg></button><p>Palette can edit this component.</p></div></div></div><div data-component="BubbleMessage" class="_card_1hvlc_3 _user_1hvlc_112" data-part="user"><div class="_bubble_1hvlc_4"><div class="_container_1hvlc_5"><button class="_toggle_1hvlc_6" aria-label="Toggle">Toggle</button></div></div></div></main><aside class="mock-drawer"><header class="mock-header">PALETTE <span>×</span></header><div class="mock-tab"></div></aside></body></html>'''
mock='''async () => {const listeners=new Set();const native=[{id:'src/BubbleMessage',label:'BubbleMessage',category:'Messages',selector:'[data-component="BubbleMessage"]',hasCss:true,hasTsx:true},{id:'src/InputArea',label:'InputArea',category:'Chat',selector:'[data-component="InputArea"]',hasCss:true,hasTsx:true}];
native.push(...Array.from({length:202},(_,i)=>({id:`src/Test${i}`,label:`Fixture component ${i}`,category:"Fixture",selector:`[data-component="Test${i}"]`,hasCss:true,hasTsx:true})));
const ctx={host:{capabilities:{'theme-catalog-v1':1}},theme:{catalog:{listComponents:()=>native,listVariables:()=>[]}},dom:{createElement:(tag,attrs={})=>{const el=document.createElement(tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);return el},addStyle:css=>{const s=document.createElement('style');s.textContent=css;document.head.append(s);return()=>s.remove()},cleanup(){}},ui:{registerDrawerTab:()=>({root:document.querySelector('.mock-tab'),destroy(){}}),showConfirm:async()=>({confirmed:true})},deferReady(){},ready(){window.ready=true},onBackendMessage(fn){listeners.add(fn);return()=>listeners.delete(fn)},sendToBackend(msg){let type=msg.type==='theme_studio:load_state'?'theme_studio:state_loaded':msg.type==='theme_studio:save_state'?'theme_studio:state_saved':msg.type==='theme_studio:get_theme_baseline'?'theme_studio:theme_baseline':'theme_studio:theme_ok';queueMicrotask(()=>{for(let fn of listeners)fn({type,requestId:msg.requestId,info:{},variables:{'--lumiverse-bg':'#101018'},state:window.initialState??null})});if(msg.type==='theme_studio:save_state')window.savedState=msg.state}};window.teardown=await window.paletteSetup(ctx)}'''

def run(browser, path, verify):
    page=browser.new_page(viewport={'width':1050,'height':1010});page.set_default_timeout(5000)
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(html)
    page.evaluate("async src => {const url=URL.createObjectURL(new Blob([src],{type:'text/javascript'}));try{window.paletteSetup=(await import(url)).setup}finally{URL.revokeObjectURL(url)}}",path.read_text())
    page.evaluate(r"""() => {window.catalogQueries=0;const query=Document.prototype.querySelectorAll;Document.prototype.querySelectorAll=function(selector){if(/^\[data-component="Test[0-9]+"\]$/.test(selector))catalogQueries++;return query.call(this,selector)}}""")
    page.evaluate(mock);page.wait_for_function('window.ready===true')
    root=page.locator('[data-theme-studio-root]')
    initial_catalog=root.locator('[data-component-id]').count()
    initial_queries=page.evaluate('catalogQueries')
    root.locator('[data-action="pick-element"]').first.click();page.locator('#toggle').click();root.locator('[data-action="pick-element"]').first.click()
    root.locator('.ts-quick-property[data-add-packet="background"]').click()
    page.wait_for_timeout(300)
    card=root.locator('[data-packet-type="background"]');assert card.count()==1
    page.evaluate('''() => {
      window.listenerCount=0;const add=EventTarget.prototype.addEventListener;
      EventTarget.prototype.addEventListener=function(...args){if(this instanceof Element && this.closest('[data-theme-studio-root]'))listenerCount++;return add.apply(this,args)};
      window.capture=()=>({scroll:document.querySelector('.ts-scroll'),tabs:document.querySelector('.ts-tabbar'),widget:document.querySelector('[data-theme-studio-widget="dock"]')?.firstElementChild,card:document.querySelector('[data-packet-type="background"]')});
      window.before=capture();window.replacements={scroll:0,tabs:0,widget:0,card:0};window.track=()=>{const after=capture();for(const k of Object.keys(replacements))if(before[k]!==after[k])replacements[k]++;before=after}
    }''')
    for _ in range(6):
        root.locator('[data-action="toggle-guides"]').click();page.evaluate('track()')
    stats=page.evaluate('({replacements:{...replacements},listener_bindings:listenerCount})');stats['initial_catalog_buttons']=initial_catalog;stats['startup_catalog_queries']=initial_queries;stats['selection_catalog_queries']=page.evaluate('catalogQueries')-initial_queries
    if verify:
        assert stats['replacements']['scroll']==stats['replacements']['tabs']==stats['replacements']['card']==0,stats
        assert initial_catalog==0 and initial_queries==0 and stats['selection_catalog_queries']>=202,stats
        # Inline map filters without replacing the active inspector or scanning the DOM.
        root.locator('.ts-style-map-disclosure summary').click();search=root.locator('[data-style-map-search]');search.wait_for(state="visible")
        assert root.locator('[data-edited-target]').count()==1
        page.evaluate('''window.searchNode=document.querySelector('[data-style-map-search]');window.cardNode=document.querySelector('[data-packet-type="background"]')''')
        search.fill('does not exist');assert root.locator('[data-edited-target]').count()==0
        assert page.evaluate('''searchNode===document.querySelector('[data-style-map-search]') && cardNode===document.querySelector('[data-packet-type="background"]')''')
        search.fill('');assert root.locator('[data-edited-target]').count()==1
        root.locator('.ts-style-map-disclosure summary').click()
        root.locator('[data-action="toggle-canvas"]').click();page.evaluate('window.before=capture()')
        for tool in ['spacing','padding','margin','resize']:
            root.locator(f'[data-canvas-tool="{tool}"]').click();assert page.evaluate('before.card===capture().card')
        root.locator('[data-action="toggle-canvas"]').click()
        card.locator('[data-action="toggle-packet"]').click();assert card.locator('.ts-packet-body').count()==0
        card.locator('[data-action="toggle-packet"]').click();assert card.locator('.ts-packet-body').count()==1
        card.locator('[data-mode="gradient"]').click();page.wait_for_timeout(400);assert card.locator('[data-v-gradient]').count()==1
        assert page.evaluate('savedState.projects[0].componentOverrides[0].states.normal[0].mode')=='gradient'
    page.evaluate('window.before=capture();window.beforeQueries=catalogQueries')
    for _ in range(3):
        root.locator('[data-workspace="themes"]').click();root.locator('[data-workspace="design"]').click()
    stats['navigation_identity']=page.evaluate('({scroll:before.scroll===capture().scroll,tabs:before.tabs===capture().tabs,widget:before.widget===capture().widget})')
    stats['navigation_catalog_queries']=page.evaluate('catalogQueries-beforeQueries')
    if verify:
        assert all(stats['navigation_identity'].values()) and stats['navigation_catalog_queries']==0,stats
        # Catalog selection must still gather fresh mounted evidence after lazy startup.
        root.locator('[data-workspace="code"]').click();assert root.locator('[data-component-id]').count()==0
        root.locator('.ts-element-browser summary').click()
        root.locator('[data-search="components"]').wait_for(state='visible')
        root.locator('[data-resource="reference"]').click()
        assert root.locator('[data-search="variables"]').is_visible()
        root.locator('[data-resource="components"]').click()
        search=root.locator('[data-search="components"]');search.fill('BubbleMessage')
        count=page.evaluate('catalogQueries')
        root.locator('[data-component-id="src/BubbleMessage"]').click()
        assert page.evaluate('catalogQueries')>=count+202
        assert root.locator('.ts-element-browser').count()==0
        assert root.locator('[data-workspace="design"]').get_attribute('aria-selected')=='true'
        assert 'BubbleMessage' in root.locator('.ts-selection-section').inner_text()
    page.evaluate('window.teardown()');page.close();assert not errors,errors
    return stats

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=args.chromium,headless=True,args=['--no-sandbox'])
    if args.baseline_bundle: print('Baseline:',json.dumps(run(browser,args.baseline_bundle,False)))
    print('Optimized:',json.dumps(run(browser,bundle,True)))
    browser.close()
