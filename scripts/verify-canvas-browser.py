#!/usr/bin/env python3
"""Real-browser on-canvas editing regression for the shipped Palette frontend.
Requires Python Playwright and Chromium. Native-shaped full-height root, mocked Spindle host.
"""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--chromium', default=None)
parser.add_argument('--preview', default=None)
args = parser.parse_args()
bundle = (Path(__file__).resolve().parents[1] / 'dist/frontend.js').read_text()
html = """<!doctype html><style>
:root{--lumiverse-ui-scale:1;--lumiverse-bg:#15151e;--lumiverse-text:#eee;--lumiverse-primary:#b2a2f8;--lumiverse-info:#5dd8ff;font-family:system-ui;color:#eee;background:#111}
*{box-sizing:border-box}html,body{margin:0;padding:0}body{height:calc(100dvh / var(--lumiverse-ui-scale));width:calc(100vw / var(--lumiverse-ui-scale));overflow:clip;zoom:var(--lumiverse-ui-scale)}#root{width:100%;height:100%;display:flex}main{flex:1;min-width:0;overflow:auto;padding:80px 90px}.mock-drawer{width:400px;height:100%;display:flex;flex-direction:column}.mock-tab{flex:1;min-height:0}.target{display:block;position:relative;width:180px;height:85px;background:#40384f;padding:8px 12px 10px 16px;margin:0 0 20px;border:2px solid #8f7bb1;border-radius:8px}.spacer{height:1200px}
</style><div id="root"><main><div data-component="BubbleMessage" class="_card_bub_1 _character_bub_1"><span id="target" class="target _name_bub_1">Gabrielle</span></div><div class="spacer"></div></main><aside class="mock-drawer"><div class="mock-tab"></div></aside></div>"""
mock='''async () => {const listeners=new Set();const native=[{id:'src/BubbleMessage',label:'BubbleMessage',category:'Messages',selector:'[data-component="BubbleMessage"]',hasCss:true,hasTsx:true},{id:'src/InputArea',label:'InputArea',category:'Chat',selector:'[data-component="InputArea"]',hasCss:true,hasTsx:true}];
const ctx={host:{capabilities:{'theme-catalog-v1':1}},theme:{catalog:{listComponents:()=>native,listVariables:()=>[]}},dom:{createElement:(tag,attrs={})=>{const el=document.createElement(tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);return el},addStyle:css=>{const s=document.createElement('style');s.textContent=css;document.head.append(s);return()=>s.remove()},cleanup(){}},ui:{registerDrawerTab:()=>({root:document.querySelector('.mock-tab'),destroy(){}}),showConfirm:async()=>({confirmed:true})},deferReady(){},ready(){window.ready=true},onBackendMessage(fn){listeners.add(fn);return()=>listeners.delete(fn)},sendToBackend(msg){let type=msg.type==='theme_studio:load_state'?'theme_studio:state_loaded':msg.type==='theme_studio:save_state'?'theme_studio:state_saved':msg.type==='theme_studio:get_theme_baseline'?'theme_studio:theme_baseline':'theme_studio:theme_ok';queueMicrotask(()=>{for(let fn of listeners)fn({type,requestId:msg.requestId,info:{},variables:{'--lumiverse-bg':'#101018'},state:window.initialState??null})});if(msg.type==='theme_studio:save_state')(window.savedState=msg.state,window.saves=(window.saves??0)+1)}};window.teardown=await window.paletteSetup(ctx)}'''

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=args.chromium,headless=True,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1200,'height':800}); page.set_default_timeout(5000)
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(html)
    page.evaluate("async src => {const url = URL.createObjectURL(new Blob([src], {type:'text/javascript'})); try {window.paletteSetup = (await import(url)).setup} finally {URL.revokeObjectURL(url)}}",bundle)
    page.evaluate(mock);page.wait_for_function('window.ready===true')
    root=page.locator('[data-theme-studio-root]');target=page.locator('#target')
    def wait():page.wait_for_timeout(430)
    def saved():return page.evaluate('window.savedState?.projects.find(p=>p.id===savedState.activeProjectId)?.componentOverrides??[]')
    def saves():return page.evaluate('window.saves??0')
    def style(prop):return target.evaluate('(el,prop)=>getComputedStyle(el).getPropertyValue(prop)',prop)
    def handle(name):return page.locator(f'[data-canvas-handle="{name}"]')
    def tool(name):
        if name in ('padding','margin','gap') and not root.locator(f'[data-canvas-tool="{name}"]').count():root.locator('[data-canvas-tool="spacing"]').click()
        root.locator(f'[data-canvas-tool="{name}"]').click()
    def undo():root.locator('.ts-project-bar [data-history-step="undo"]').click();wait()
    def redo():root.locator('.ts-project-bar [data-history-step="redo"]').click();wait()
    def drag(name,dx,dy,commit=True):
        b=handle(name).bounding_box();assert b, name
        x=b['x']+b['width']/2;y=b['y']+b['height']/2
        page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+dx,y+dy,steps=8);wait()
        if commit:page.mouse.up();wait()
    root.locator('[data-action="pick-element"]').first.click();target.click();root.locator('[data-action="pick-element"]').first.click()
    if root.locator('[data-action="workbar-options"]').get_attribute('aria-expanded')=='false': root.locator('[data-action="workbar-options"]').click()
    root.locator('[data-action="guide-mode"]').select_option('box')
    root.locator('[data-action="workbar-options"]').click()
    root.locator('[data-action="toggle-canvas"]').click();wait()
    assert root.locator('[data-action="guide-mode"]').input_value()=='box'
    assert root.locator('[data-action="guide-mode"] option[value="canvas"]').count()==0
    assert handle('width').is_visible(),root.locator('[data-canvas-status]').inner_text()
    assert not saved();assert root.locator('[data-history-step="undo"]').is_disabled()
    # Compact sidebar: the default view exposes tools and properties on a short drawer.
    assert root.locator('[data-action="workbar-options"]').get_attribute('aria-expanded')=='false'
    assert not root.locator('[data-action="guide-mode"]').is_visible()
    widget_toggle=root.locator('[data-action="toggle-widget"]')
    assert widget_toggle.is_visible()
    assert widget_toggle.get_attribute('aria-pressed')=='true'
    widget_toggle.click();assert widget_toggle.get_attribute('aria-pressed')=='false'
    assert not page.locator('[data-theme-studio-widget="dock"]').is_visible()
    widget_toggle.click();assert widget_toggle.get_attribute('aria-pressed')=='true'
    assert page.locator('[data-theme-studio-widget="dock"]').is_visible()
    assert root.locator('[data-canvas-tool="spacing"]').get_attribute('aria-label')=='Spacing'
    assert root.locator('[data-canvas-tool="padding"]').count()==0
    page.set_viewport_size({'width':1200,'height':650})
    for width in (460,390,320):
        page.locator('.mock-drawer').evaluate('(el,w)=>el.style.width=w+"px"',width);wait()
        for selector in ('.ts-workbar','.ts-canvas-bar','.ts-property-context','.ts-scroll'):
            assert root.locator(selector).evaluate('el=>el.scrollWidth<=el.clientWidth+2'),(width,selector)
        assert root.locator('.ts-quick-properties').bounding_box()['y']<650
    page.locator('.mock-drawer').evaluate("el=>el.style.removeProperty('width')")
    page.set_viewport_size({'width':1200,'height':800});wait()
    options=root.locator('[data-action="workbar-options"]');options.click()
    assert root.locator('[data-action="guide-mode"]').is_visible() and root.locator('[data-action="toggle-widget"]').is_visible()
    root.locator('[data-action="guide-mode"]').select_option('layout');assert options.get_attribute('aria-expanded')=='true'
    root.locator('[data-action="guide-mode"]').select_option('box');options.click()
    config=root.locator('.ts-target-config');assert not root.locator('[data-target-surface="element"]').is_visible()
    config.locator('summary').first.click();assert root.locator('[data-target-surface="element"]').is_visible();assert root.locator('[data-target-level]').first.is_visible()
    config.locator('summary').first.click();assert not saved();assert handle('width').is_visible()
    if args.preview:page.screenshot(path=args.preview)
    # Live preview changes geometry, not saved state. Release persists once.
    count=saves();drag('width',50,0,False);assert style('width')=='230px',style('width');assert not saved() and saves()==count
    page.mouse.up();wait();initial=saved();assert saves()==count+1 and len(initial)==1,initial
    packet=initial[0]['states']['normal'][0];assert packet['type']=='size' and packet['editedFields']==['width'] and packet['width']['value']==230,packet
    assert style('height')=='85px' and style('position')=='relative'
    undo();assert not saved() and style('width')=='180px';redo();assert saved()==initial and style('width')=='230px'
    # Escape, no movement, and returning to start author nothing.
    count=saves();drag('height',0,35,False);assert style('height')=='120px';page.keyboard.press('Escape');page.mouse.up();wait();assert style('height')=='85px' and saved()==initial and saves()==count
    handle('width').click();wait();assert saved()==initial and saves()==count
    # Return to the origin without authoring a value.
    b=handle('width').bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
    page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+30,y);page.mouse.move(x,y);page.mouse.up();wait();assert saved()==initial and saves()==count
    # Corner changes both dimensions in one packet; one undo restores original packet ID.
    drag('size',20,15);after=saved();assert after[0]['states']['normal'][0]['id']==packet['id'];assert style('width')=='250px' and style('height')=='100px';undo();assert saved()==initial
    # Padding preserves other sides and margin, even for content-box native elements.
    tool('padding');
    if args.preview: page.screenshot(path=str(Path(args.preview).with_name(Path(args.preview).stem+'-padding.png')))
    count=saves();drag('left',10,0);assert style('padding-left')=='26px' and style('padding-top')=='8px' and style('padding-right')=='12px' and style('padding-bottom')=='10px';assert style('margin-bottom')=='20px' and saves()==count+1
    spacing=next(p for p in saved()[0]['states']['normal'] if p['type']=='spacing');assert spacing['editedFields']==['padding'] and spacing.get('gap') is None
    tool('move');base=target.bounding_box();count=saves();drag('move',30,20,False);r=target.bounding_box();assert abs(r['x']-base['x']-30)<2 and abs(r['y']-base['y']-20)<2 and saves()==count
    page.mouse.up();wait();assert style('position')=='relative' and style('translate')=='30px 20px';pos=next(p for p in saved()[0]['states']['normal'] if p['type']=='position');assert pos['mode']=='nudge' and saves()==count+1
    undo();assert style('translate')=='none';redo();assert style('translate')=='30px 20px'
    # Keyboard operates in CSS px; scaled host drag converts viewport delta once.
    tool('resize');handle('width').focus();page.keyboard.press('Shift+ArrowRight');wait();assert style('width')=='240px',style('width')
    page.evaluate("document.documentElement.style.setProperty('--lumiverse-ui-scale','1.25');window.dispatchEvent(new Event('resize'))");wait()
    drag('width',25,0);assert abs(float(style('width').removesuffix('px'))-260)<1,style('width')
    # Ctrl+Z is scoped to the focused canvas handle, just like the inspector.
    handle('width').focus();page.keyboard.press('Control+z');wait();assert abs(float(style('width').removesuffix('px'))-240)<1
    handle('width').focus();page.keyboard.press('Control+Shift+z');wait();assert abs(float(style('width').removesuffix('px'))-260)<1
    # Normal state only; previewing a different breakpoint cannot write to it.
    root.locator('[data-style-state="hover"]').click();assert not handle('width').is_visible()
    root.locator('[data-style-state="normal"]').click();assert handle('width').is_visible()
    root.locator('[data-responsive-scope="mobile"]').click();assert not handle('width').is_visible()
    root.locator('[data-responsive-scope="base"]').click();assert handle('width').is_visible()
    # Rotated boxes remain passive.
    target.evaluate("el=>el.style.rotate='10deg'");page.evaluate("window.dispatchEvent(new Event('resize'))");wait();assert not handle('width').is_visible()
    target.evaluate("el=>el.style.rotate=''");page.evaluate("window.dispatchEvent(new Event('resize'))");wait();assert handle('width').is_visible()
    # Passive Guides and workspace changes never intercept the page.
    root.locator('[data-action="toggle-guides"]').click();assert handle('width').is_visible()
    before=saves();page.locator('[data-canvas-quick="exit"]').click();wait();assert not handle('width').is_visible()
    assert root.locator('[data-action="guide-mode"]').input_value()=='box' and root.locator('[data-action="toggle-guides"]').get_attribute('aria-pressed')=='false' and saves()==before
    root.locator('[data-action="toggle-canvas"]').click();assert handle('width').is_visible()
    root.locator('[data-action="toggle-guides"]').click();assert handle('width').is_visible()
    root.locator('[data-workspace="code"]').click();assert not handle('width').is_visible()
    root.locator('[data-workspace="design"]').click();assert handle('width').is_visible()
    # Move never converts a native static box into positioned content.
    tool('move');target.evaluate("el=>el.style.position='static'");tool('move');assert not handle('move').is_visible()
    target.evaluate("el=>el.style.position=''");tool('resize');assert handle('width').is_visible()
    # Existing transformed-body coordinate mapping also drives the handles.
    page.evaluate("()=>{document.body.style.zoom='1';document.body.style.scale='.8';document.body.style.transformOrigin='top left';document.documentElement.style.setProperty('--lumiverse-ui-scale','.8');window.dispatchEvent(new Event('resize'))}");wait()
    drag('width',16,0);assert abs(float(style('width').removesuffix('px'))-280)<1,style('width')
    # Save a fixture for the conflicting-owner check before target removal.
    conflicting=page.evaluate('savedState')
    # Target removal cancels a pending edit instead of committing to stale selection.
    count=saves();before=saved();drag('width',25,0,False);target.evaluate('el=>el.remove()');wait();page.mouse.up();wait();assert saved()==before and saves()==count
    page.evaluate('window.teardown()');assert page.locator('[data-theme-studio-inspector]').count()==0
    assert not errors,errors
    print('PASS: canvas live resize, corner, padding, move, sparse persistence, history, cancellation, keyboard, scaling, guide/workspace lifecycle, target removal, teardown')
    # Two distinct saved selectors matching one native target must not spawn a
    # third local Size override. The actual resolver may reconcile either owner.
    import copy
    project=next(p for p in conflicting['projects'] if p['id']==conflicting['activeProjectId'])
    original=project['componentOverrides'][0];other=copy.deepcopy(original)
    other['id']='other-owner';other['target']['selector']='[data-component="BubbleMessage"] [id="target"]';other['target']['localSelector']='[id="target"]';other['target']['label']='Other saved target'
    other['states']['normal']=[p for p in other['states']['normal'] if p['type']=='size'];other['states']['normal'][0]['id']='other-size-packet';project['componentOverrides'].append(other)
    conflict=browser.new_page(viewport={'width':1200,'height':800});conflict.set_default_timeout(5000);conflict.on('pageerror',lambda e:errors.append(str(e)))
    conflict.set_content(html);conflict.evaluate('state=>window.initialState=state',conflicting)
    conflict.evaluate("async src => {const url = URL.createObjectURL(new Blob([src], {type:'text/javascript'})); try {window.paletteSetup = (await import(url)).setup} finally {URL.revokeObjectURL(url)}}",bundle);conflict.evaluate(mock);conflict.wait_for_function('window.ready===true')
    rr=conflict.locator('[data-theme-studio-root]');rr.locator('[data-action="pick-element"]').first.click();conflict.locator('#target').click();rr.locator('[data-action="pick-element"]').first.click();rr.locator('[data-action="toggle-canvas"]').click()
    assert 'Another saved style' in rr.locator('[data-canvas-status]').inner_text(),rr.locator('[data-canvas-status]').inner_text()
    assert not conflict.locator('[data-canvas-handle="width"]').is_visible();assert conflict.evaluate('window.saves??0')==0
    conflict.evaluate('window.teardown()');conflict.close();print('PASS: overlapping saved geometry owners remain inspect-only')
    # Mobile: choose Canvas in the drawer, then collapse the fixture drawer and
    # use the real one-shot widget picker on a touch viewport. This models a
    # native full-width chat without the drawer obscuring the target.
    phone=browser.new_page(viewport={'width':390,'height':800},has_touch=True,is_mobile=True)
    phone.set_default_timeout(5000);phone.on('pageerror',lambda e:errors.append(str(e)))
    phone.set_content(html.replace('<!doctype html>','<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">').replace('padding:80px 90px','padding:60px 30px'))
    phone.evaluate("async src => {const url = URL.createObjectURL(new Blob([src], {type:'text/javascript'})); try {window.paletteSetup = (await import(url)).setup} finally {URL.revokeObjectURL(url)}}",bundle);phone.evaluate(mock);phone.wait_for_function('window.ready===true')
    r=phone.locator('[data-theme-studio-root]')
    phone.locator('.mock-drawer').evaluate("el=>el.style.display='none'")
    w=phone.locator('[data-theme-studio-widget="dock"]');w.locator('[data-widget-action="expand"]').tap();w.locator('[data-widget-action="canvas"]').tap()
    phone.locator('#target').tap();phone.wait_for_timeout(600)
    h=phone.locator('[data-canvas-handle="width"]');assert h.is_visible(),r.locator('[data-canvas-status]').text_content()
    b=h.bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
    cdp=phone.context.new_cdp_session(phone)
    cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y,'id':1}]})
    for dx in (10,20,30): cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+dx,'y':y,'id':1}]})
    phone.wait_for_timeout(430);assert phone.locator('#target').evaluate('el=>getComputedStyle(el).width')=='210px';assert phone.evaluate('window.saves??0')==0
    cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});phone.wait_for_timeout(430)
    mobile=phone.evaluate('savedState.projects.find(p=>p.id===savedState.activeProjectId).componentOverrides[0]')
    assert not mobile['states']['normal'] and mobile['mobileStates']['normal'][0]['width']['value']==210,mobile
    assert phone.evaluate('window.saves')==1
    phone.evaluate('window.teardown()');assert not errors,errors
    print('PASS: mobile touch resize writes Mobile only')
    browser.close()
