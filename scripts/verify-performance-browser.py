#!/usr/bin/env python3
"""Startup gates and no-op stylesheet work in real Chromium, mocked Spindle host.
Use --baseline-bundle to also report the old behavior with the identical fixture.
"""
import argparse
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--chromium', default=None)
parser.add_argument('--baseline-bundle', type=Path)
parser.add_argument('--deadlock-bundle', type=Path, help='Old bundle expected to deadlock under the readiness gate')
args = parser.parse_args()
bundle = Path(__file__).resolve().parents[1] / 'dist/frontend.js'
HTML = '''<!doctype html><style>
:root{--lumiverse-bg:#101018;--lumiverse-text:#eee;--lumiverse-ui-scale:1;--lumiverse-primary:#b2a2f8;font-family:system-ui;color:#eee;background:#111}
*{box-sizing:border-box}body{margin:0;display:flex;height:100dvh;overflow:hidden}main{flex:1;padding:20px}.mock-drawer{width:460px;height:100%;display:flex;flex-direction:column}.mock-tab{flex:1;min-height:0}
</style><main><div data-component="BubbleMessage"><div id="target" class="_target_abcd_1">Test target</div><img id="image" src="http://localhost/api/v1/images/test?size=sm"></div></main><aside class="mock-drawer"><div class="mock-tab"></div></aside>'''
MOCK = '''() => {
  const listeners=new Set(), native=[{id:'src/BubbleMessage',label:'BubbleMessage',category:'Messages',selector:'[data-component="BubbleMessage"]',hasCss:true,hasTsx:true}];
  const target = (selector,i) => ({id:'override-'+i,target:{selector,strategy:'css-module',stability:'medium',persistence:'persistent',source:'dom-scoped',label:'Target '+i},states:{normal:[{id:'packet-'+i,type:'opacity',value:.6}]}});
  const project = {version:47,id:'perf',name:'Performance fixture',componentOverrides:[target('#target',0),...Array.from({length:120},(_,i)=>target('.unused-'+i,i+1))],nativeAssetBundleId:'owned',assets:[{assetId:'a',path:'./assets/a.png',name:'a.png',mimeType:'image/png',contentUrl:'/old.png'}],customCss:'#not-mounted { background-image: url("./assets/a.png"); }',boost:{enabled:false}};
  project.componentOverrides.push({...target('#image',999),states:{normal:[]},mobileStates:{normal:[{id:'image-packet',type:'image',sourceQuality:'full'}]}});
  window.initialState={version:47,activeProjectId:'perf',projects:[project],savedStyles:[]};
  window.counts={parses:0,writes:0,saves:0,assetCalls:0,imageObserves:0,baselineReads:0,clearCalls:0};
  const observe=MutationObserver.prototype.observe;MutationObserver.prototype.observe=function(target,options){if(options?.attributeFilter?.includes('src')&&options?.attributeFilter?.includes('srcset')) counts.imageObserves++;return observe.call(this,target,options)};
  const replace=CSSStyleSheet.prototype.replaceSync; CSSStyleSheet.prototype.replaceSync=function(...args){counts.parses++;return replace.apply(this,args)};
  const observer=new MutationObserver(records=>{for(const r of records)if(r.target instanceof HTMLStyleElement && r.target.hasAttribute('data-theme-studio-preview'))counts.writes++});observer.observe(document.head,{subtree:true,childList:true});
  // Mirror Spindle's startup queue: RPC replies are not exempt from readiness.
  const queue=[]; window.transport={deferred:false,ready:false,queued:0,requestsBeforeReady:0,readyCalls:0,listenersAtReady:0};
  const dispatch=payload=>{for(const fn of listeners)fn(payload)};
  const deliver=(msg,type)=>{const payload={type,requestId:msg.requestId,info:{},variables:{'--lumiverse-bg':'#101018'},state:window.initialState};if(!transport.ready && !window.ignoreReadyGate){queue.push(payload);transport.queued++;}else dispatch(payload)};
  const releaseTransport=()=>{transport.ready=true;for(const payload of queue.splice(0))dispatch(payload)};
  window.releaseTransport=releaseTransport;
  let releaseNative; const nativeGate=new Promise(resolve=>releaseNative=resolve); window.releaseNative=releaseNative;
  let releaseAssets; const assetGate=new Promise(resolve=>releaseAssets=resolve); window.releaseAssets=releaseAssets;
  const ctx={host:{capabilities:{'theme-catalog-v1':1,'theme-assets-v1':1}},theme:{catalog:{listComponents:()=>native,listVariables:()=>[]},assets:{getActiveBundleId:()=> 'native',list:async id=>{counts.assetCalls++;await assetGate;return id==='owned'?[{id:'a',originalFilename:'a.png',cssPath:'./assets/a.png',contentUrl:'/new.png',mimeType:'image/png',bundleId:'owned'}]:[]}}},dom:{createElement:(tag,attrs={})=>{const el=document.createElement(tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);return el},addStyle:css=>{const s=document.createElement('style');s.textContent=css;document.head.append(s);return()=>s.remove()},cleanup(){}},ui:{registerDrawerTab:()=>({root:document.querySelector('.mock-tab'),destroy(){}}),showConfirm:async()=>({confirmed:true})},deferReady(){transport.deferred=true},ready(){transport.readyCalls++;transport.listenersAtReady=listeners.size;releaseTransport();window.ready=true},onBackendMessage(fn){listeners.add(fn);return()=>listeners.delete(fn)},sendToBackend(msg){if(!transport.ready)transport.requestsBeforeReady++;if(msg.type==='theme_studio:load_state')queueMicrotask(()=>deliver(msg,'theme_studio:state_loaded'));else if(msg.type==='theme_studio:save_state'){counts.saves++;window.savedState=msg.state;queueMicrotask(()=>deliver(msg,'theme_studio:state_saved'))}else if(msg.type==='theme_studio:get_theme_baseline'){counts.baselineReads++;queueMicrotask(()=>deliver(msg,'theme_studio:theme_baseline'))}else {counts.clearCalls++;window.nativeWaiting=true;nativeGate.then(()=>deliver(msg,'theme_studio:theme_ok'))}}};
  window.setupPromise=window.paletteSetup(ctx).then(teardown=>{window.teardown=teardown;window.setupComplete=true});
}'''

def run(browser, path, verify):
    page=browser.new_page(viewport={'width':1100,'height':900});page.set_default_timeout(7000)
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.route("http://localhost/api/v1/images/**", lambda route: route.fulfill(status=200, content_type="image/gif", body=__import__("base64").b64decode("R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==")))
    page.set_content(HTML)
    page.evaluate('async src => {const url=URL.createObjectURL(new Blob([src],{type:"text/javascript"}));try{window.paletteSetup=(await import(url)).setup}finally{URL.revokeObjectURL(url)}}',path.read_text())
    page.evaluate("document.documentElement.style.setProperty('--lumiverse-bg','#332244')")
    # Historical performance baselines predate the handshake fix. Keep the old
    # comparison usable; the dedicated negative control below exercises the gate.
    if not verify: page.evaluate('window.ignoreReadyGate=true')
    page.evaluate(MOCK)
    page.wait_for_function('window.nativeWaiting===true')
    early=page.locator('#target').evaluate('el=>getComputedStyle(el).opacity')=='0.6'
    old_asset=page.locator('style[data-theme-studio-preview="custom"]').evaluate('el=>el.textContent.includes("/old.png")')
    page.evaluate('releaseNative()')
    page.wait_for_function('counts.assetCalls>=1')
    page.wait_for_timeout(200)
    ready_before_assets=page.evaluate('window.setupComplete===true')
    concurrent_assets=page.evaluate('counts.assetCalls')
    page.evaluate('releaseAssets()')
    page.wait_for_function('window.setupComplete===true')
    page.wait_for_function('document.querySelector(\'style[data-theme-studio-preview="custom"]\').textContent.includes("/new.png")')
    page.wait_for_timeout(500)
    root=page.locator('[data-theme-studio-root]')
    assert page.locator('#target').evaluate('el=>getComputedStyle(el).opacity')=='0.6'
    counts0=page.evaluate('({...counts})')
    # Pure UI navigation: no authored state changes. The previous build validated
    # and rewrote source/generated/custom on each render.
    for _ in range(3):
        root.locator('[data-workspace="themes"]').click()
        root.locator('[data-workspace="design"]').click()
    page.wait_for_timeout(150)
    counts1=page.evaluate('({...counts})')
    stats={'early_css_before_native':early,'persisted_asset_before_native':old_asset,'ready_before_asset_list':ready_before_assets,'asset_requests_before_release':concurrent_assets,'noop_parses':counts1['parses']-counts0['parses'],'noop_writes':counts1['writes']-counts0['writes'],'noop_saves':counts1['saves']-counts0['saves'],'startup_baseline_reads':counts0['baselineReads'],'startup_clear_calls':counts0['clearCalls'],'root_color':page.evaluate("document.documentElement.style.getPropertyValue('--lumiverse-bg')")}
    if verify:
        assert early and old_asset and ready_before_assets,stats
        handshake=page.evaluate('({...transport})')
        assert handshake=={'deferred':True,'ready':True,'queued':0,'requestsBeforeReady':0,'readyCalls':1,'listenersAtReady':2},handshake
        assert page.evaluate('performance.getEntriesByName("Palette: Time to transport ready")[0].duration < performance.getEntriesByName("Palette: Time to initial CSS")[0].duration')
        assert concurrent_assets==2,stats
        assert counts0['baselineReads']==0 and counts0['clearCalls']==1,counts0
        assert page.evaluate("document.documentElement.style.getPropertyValue('--lumiverse-bg')")== '#332244'
        assert stats['noop_parses']==0 and stats['noop_writes']==0 and stats['noop_saves']==0,stats
        # New authored CSS must still reach the document and survive undo.
        root.locator('[data-workspace="code"]').click()
        if not root.locator('[data-custom-css]').is_visible(): root.locator('.ts-code-custom-section summary').click()
        root.locator('[data-custom-css]').fill('#target { opacity: .25 !important; }')
        page.wait_for_timeout(450)
        assert page.locator('#target').evaluate('el=>getComputedStyle(el).opacity')=='0.25'
        root.locator('[data-history-step="undo"]').click()
        assert page.locator('#target').evaluate('el=>getComputedStyle(el).opacity')=='0.6'
        assert page.locator('style[data-theme-studio-preview="custom"]').evaluate('el=>el.textContent.includes("/new.png")')
        assert page.evaluate('performance.getEntriesByName("Palette: Time to ready").length')==1
        # Mobile-only image promotion must not subscribe to every mutation in
        # desktop chat, and must wake and restore the native source on resize.
        assert page.evaluate('counts.imageObserves')==0
        page.set_viewport_size({'width':390,'height':850})
        page.wait_for_function('document.querySelector("#image").getAttribute("src")==="http://localhost/api/v1/images/test"')
        assert page.evaluate('counts.imageObserves')==1
        page.set_viewport_size({'width':1100,'height':900})
        page.wait_for_function('document.querySelector("#image").getAttribute("src")==="http://localhost/api/v1/images/test?size=sm"')
        assert page.evaluate('counts.imageObserves')==1
    page.evaluate('async()=>{await setupPromise;await teardown()}')
    assert not errors,errors
    page.close()
    return stats

def native_startup(browser, mode):
    page=browser.new_page(viewport={'width':1100,'height':900});page.set_default_timeout(7000)
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(HTML)
    page.evaluate('async src => {const url=URL.createObjectURL(new Blob([src],{type:"text/javascript"}));try{window.paletteSetup=(await import(url)).setup}finally{URL.revokeObjectURL(url)}}',bundle.read_text())
    page.evaluate("document.documentElement.style.setProperty('--lumiverse-bg','#332244')")
    extra = ''
    if mode == 'stale':
        extra = "document.documentElement.setAttribute('data-theme-studio-boost-live','');document.documentElement.style.setProperty('--lumiverse-bg','#994422','important');"
    elif mode == 'typography':
        extra = "project.boost={enabled:true,typographyEnabled:true,typography:{fontFamily:'Georgia',scale:1.2}};"
    elif mode == 'colors':
        extra = "project.boost={enabled:true,colorsEnabled:true,primary:{color:'#aa88cc',alpha:1}};"
    page.evaluate(MOCK.replace('window.setupPromise=',extra+'window.setupPromise='))
    page.wait_for_function('window.nativeWaiting===true')
    assert page.evaluate('transport.ready && transport.readyCalls===1 && transport.listenersAtReady===2 && transport.queued===0')
    page.evaluate('releaseNative();releaseAssets()')
    page.wait_for_function('window.setupComplete===true')
    root=page.locator('html')
    value=lambda: root.evaluate("el=>el.style.getPropertyValue('--lumiverse-bg')")
    priority=lambda: root.evaluate("el=>el.style.getPropertyPriority('--lumiverse-bg')")
    assert page.evaluate('counts.clearCalls')==1,mode
    if mode=='stale':
        assert value()=='#101018' and priority()=='' and page.evaluate('counts.baselineReads')==1,mode
        assert root.get_attribute('data-theme-studio-boost-live') is None
    elif mode=='typography':
        assert value()=='#332244' and page.evaluate('counts.baselineReads')==0,mode
        assert root.evaluate("el=>el.style.getPropertyValue('--lumiverse-font-family')")=='Georgia'
    elif mode=='colors':
        assert priority()=='important' and page.evaluate('counts.baselineReads')>=1,mode
    page.evaluate('async()=>{await setupPromise;await teardown()}')
    if mode!='stale': assert value()=='#332244' and priority()=='',mode
    assert not errors,errors
    page.close()
    print('PASS native startup:',mode,flush=True)

def negative_control(browser, path):
    """Demonstrate the old bundle queues its own storage response until released."""
    page=browser.new_page(viewport={'width':1100,'height':900})
    page.set_content(HTML)
    page.evaluate('async src => {const url=URL.createObjectURL(new Blob([src],{type:"text/javascript"}));try{window.paletteSetup=(await import(url)).setup}finally{URL.revokeObjectURL(url)}}',path.read_text())
    page.evaluate(MOCK)
    page.wait_for_function('transport.queued===1',timeout=2000)
    assert page.evaluate('transport.deferred && !transport.ready && !window.nativeWaiting && !window.setupComplete')
    assert page.locator('#target').evaluate('el=>getComputedStyle(el).opacity')=='1'
    # Model the host timeout release without wasting ten seconds in the test.
    page.evaluate('releaseTransport();releaseNative();releaseAssets()')
    page.wait_for_function('window.setupComplete===true')
    assert page.locator('#target').evaluate('el=>getComputedStyle(el).opacity')=='0.6'
    page.evaluate('async()=>{await teardown()}')
    page.close()
    print('PASS negative control: previous bundle stalls on queued storage reply until host releases it',flush=True)

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=args.chromium,headless=True,args=['--no-sandbox'])
    if args.deadlock_bundle: negative_control(browser,args.deadlock_bundle)
    if args.baseline_bundle: print('Baseline:',json.dumps(run(browser,args.baseline_bundle,False)),flush=True)
    print('Optimized:',json.dumps(run(browser,bundle,True)),flush=True)
    for mode in ("stale","typography","colors"): native_startup(browser,mode)
    browser.close()
