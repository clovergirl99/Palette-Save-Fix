#!/usr/bin/env python3
"""Real-browser expanded canvas editing regression for the shipped Palette frontend.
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
#grid{display:grid;grid-template-columns:70px 70px;grid-template-rows:44px 44px;gap:12px 18px;width:250px;padding:12px;background:#342a45;margin:0 0 35px}#grid>div{background:#695385;border-radius:3px}#photo{display:block;width:180px;height:90px;object-fit:cover;object-position:50% 50%;margin-bottom:25px}#target{margin:10px 12px 20px 14px}#sibling{position:absolute;top:460px;left:380px;width:90px;height:85px;background:#51435f}main{position:relative}
</style><div id="root"><main><div data-component="BubbleMessage" class="_card_bub_1 _character_bub_1"><div id="grid" class="_header_bub_1"><div></div><div></div><div></div><div></div></div><img id="photo" class="_avatar_bub_1" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='200'%3E%3Crect width='100' height='200' fill='%237b6199'/%3E%3Ccircle cx='50' cy='100' r='40' fill='%23d8b8dc'/%3E%3C/svg%3E"><span id="target" class="target _name_bub_1">Gabrielle</span><div id="sibling"></div></div><div class="spacer"></div></main><aside class="mock-drawer"><div class="mock-tab"></div></aside></div>"""
mock='''async () => {const listeners=new Set();const native=[{id:'src/BubbleMessage',label:'BubbleMessage',category:'Messages',selector:'[data-component="BubbleMessage"]',hasCss:true,hasTsx:true},{id:'src/InputArea',label:'InputArea',category:'Chat',selector:'[data-component="InputArea"]',hasCss:true,hasTsx:true}];
const ctx={host:{capabilities:{'theme-catalog-v1':1}},theme:{catalog:{listComponents:()=>native,listVariables:()=>[]}},dom:{createElement:(tag,attrs={})=>{const el=document.createElement(tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);return el},addStyle:css=>{const s=document.createElement('style');s.textContent=css;document.head.append(s);return()=>s.remove()},cleanup(){}},ui:{registerDrawerTab:()=>({root:document.querySelector('.mock-tab'),destroy(){}}),showConfirm:async()=>({confirmed:true})},deferReady(){},ready(){window.ready=true},onBackendMessage(fn){listeners.add(fn);return()=>listeners.delete(fn)},sendToBackend(msg){let type=msg.type==='theme_studio:load_state'?'theme_studio:state_loaded':msg.type==='theme_studio:save_state'?'theme_studio:state_saved':msg.type==='theme_studio:get_theme_baseline'?'theme_studio:theme_baseline':'theme_studio:theme_ok';queueMicrotask(()=>{for(let fn of listeners)fn({type,requestId:msg.requestId,info:{},variables:{'--lumiverse-bg':'#101018'},state:window.initialState??null})});if(msg.type==='theme_studio:save_state')(window.savedState=msg.state,window.saves=(window.saves??0)+1)}};window.teardown=await window.paletteSetup(ctx)}'''

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=args.chromium,headless=True,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1200,'height':800});page.set_default_timeout(5000)
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(html)
    page.evaluate("async src => {const url=URL.createObjectURL(new Blob([src],{type:'text/javascript'}));try{window.paletteSetup=(await import(url)).setup}finally{URL.revokeObjectURL(url)}}",bundle)
    page.evaluate(mock);page.wait_for_function('window.ready===true')
    root=page.locator('[data-theme-studio-root]')
    def wait():page.wait_for_timeout(430)
    def saved():return page.evaluate('window.savedState?.projects.find(p=>p.id===savedState.activeProjectId)?.componentOverrides??[]')
    def saves():return page.evaluate('window.saves??0')
    def style(selector,prop):return page.locator(selector).evaluate('(el,prop)=>getComputedStyle(el).getPropertyValue(prop)',prop)
    def handle(name):return page.locator(f'[data-canvas-handle="{name}"]')
    def tool(name):
        if name in ('padding','margin','gap') and not page.locator(f'[data-canvas-quick="{name}"]').count():page.locator('[data-canvas-quick="spacing"]').click();wait()
        page.locator(f'[data-canvas-quick="{name}"]').click();wait()
    def pick(selector):
        root.locator('[data-action="pick-element"]').first.click();page.locator(selector).click(position={'x':4,'y':4});root.locator('[data-action="pick-element"]').first.click();wait()
    def drag(name,dx,dy,commit=True):
        h=handle(name);assert h.is_visible(),(name,root.locator('[data-canvas-status]').inner_text())
        b=h.bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
        page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+dx,y+dy,steps=8);wait()
        if commit:page.mouse.up();wait()
    def undo():tool('undo')
    pick('#grid');root.locator('[data-action="toggle-canvas"]').click();wait()
    tool('gap');assert handle('column-gap').is_visible() and handle('row-gap').is_visible()
    if args.preview:page.screenshot(path=args.preview)
    count=saves();drag('column-gap',22,0,False);assert style('#grid','column-gap')=='40px' and style('#grid','row-gap')=='12px' and saves()==count
    page.mouse.up();wait();assert saves()==count+1
    gap=saved()[0]['states']['normal'][0];assert gap['editedFields']==['columnGap'] and gap['columnGap']==40,gap
    drag('row-gap',0,10);gap2=saved()[0]['states']['normal'][0];assert gap2['id']==gap['id'] and gap2['rowGap']==22 and style('#grid','column-gap')=='40px'
    undo();assert style('#grid','row-gap')=='12px';tool('redo');assert style('#grid','row-gap')=='22px'
    container_state=page.evaluate('structuredClone(savedState)')
    # Flex row reverse remains editable; only the active main axis exposes a handle.
    page.locator('#grid').evaluate("el=>{el.style.display='flex';el.style.flexDirection='row-reverse';el.style.flexWrap='nowrap';for(const c of el.children){c.style.flex='0 0 25px';c.style.height='40px'}}");wait();assert handle('column-gap').is_visible() and not handle('row-gap').is_visible()
    page.locator('#grid').evaluate("el=>{el.style.display='grid';for(const c of el.children)c.removeAttribute('style')}");wait()
    pick('#photo');tool('crop');before=page.locator('#photo').bounding_box();count=saves()
    drag('crop',0,54,False);assert style('#photo','object-position')=='50% 30%',style('#photo','object-position');assert saves()==count and page.locator('#photo').bounding_box()==before
    page.mouse.up();wait();assert saves()==count+1 and style('#photo','object-fit')=='cover';img=next(p for o in saved() for p in o['states']['normal'] if p['type']=='image');assert img['editedFields']==['objectPositionX','objectPositionY'],img
    if args.preview:page.screenshot(path=str(Path(args.preview).with_name('canvas-expanded-crop.png')))
    undo();assert style('#photo','object-position')=='50% 50%';tool('redo');assert style('#photo','object-position')=='50% 30%'
    pick('#target');tool('margin');before=saves();drag('margin-left',-10,0);assert style('#target','margin-left')=='24px' and style('#target','margin-right')=='12px' and style('#target','padding-left')=='16px' and saves()==before+1
    if args.preview:page.screenshot(path=str(Path(args.preview).with_name('canvas-expanded-margin.png')))
    undo();assert style('#target','margin-left')=='14px'
    tool('rotate');b=handle('rotate').bounding_box();r=page.locator('#target').bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2;cx=r['x']+r['width']/2;cy=r['y']+r['height']/2
    drag('rotate',cy-y,cx-x,False);assert style('#target','rotate') not in ('none','0deg'),style('#target','rotate');page.keyboard.press('Escape');page.mouse.up();wait();assert style('#target','rotate')=='none'
    # Quarter-turn around the actual center. A second gesture/keyboard edit must still work on a rotated element.
    b=handle('rotate').bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2;r=page.locator('#target').bounding_box();cx=r['x']+r['width']/2;cy=r['y']+r['height']/2
    drag('rotate',cx+(cy-y)-x,cy+(x-cx)-y);assert abs(float(style('#target','rotate').removesuffix('deg'))-90)<1,style('#target','rotate')
    if args.preview:page.screenshot(path=str(Path(args.preview).with_name('canvas-expanded-rotate.png')))
    assert handle('rotate').is_visible();handle('rotate').focus();page.keyboard.press('ArrowRight');wait();assert abs(float(style('#target','rotate').removesuffix('deg'))-91)<1
    undo();undo();assert style('#target','rotate')=='none'
    tool('move');tool('snap');assert page.locator('[data-canvas-quick="snap"]').get_attribute('aria-pressed')=='true'
    r=page.locator('#target').bounding_box();sib=page.locator('#sibling').bounding_box();dx=sib['x']-(r['x']+r['width'])-3
    count=saves();drag('move',dx,0,False);assert page.locator('[data-canvas-snap-line="x"]').count()>0
    moved=page.locator('#target').bounding_box();assert abs(moved['x']+moved['width']-sib['x'])<1,(moved,sib);assert saves()==count
    if args.preview:page.screenshot(path=str(Path(args.preview).with_name('canvas-expanded-snap.png')))
    page.mouse.up();wait();assert saves()==count+1 and page.locator('[data-canvas-snap-line]').count()==0
    undo();assert style('#target','translate')=='none';tool('snap');assert page.locator('[data-canvas-quick="snap"]').get_attribute('aria-pressed')=='false'
    page.evaluate('window.teardown()');assert page.locator('[data-theme-studio-inspector]').count()==0;assert not errors,errors
    print('PASS: contextual toolbar, grid/flex gaps, crop without frame changes, margin, centered rotation, snapping, history and teardown')
    # Existing Container owner: keep the original packet, not a competing Spacing packet.
    project=next(x for x in container_state['projects'] if x['id']==container_state['activeProjectId'])
    old=project['componentOverrides'][0]
    old['states']['normal']=[{'id':'existing-container','type':'layout','display':'grid','gap':{'mode':'fixed','value':16,'unit':'px'},'editedFields':['display','gap']}]
    page=browser.new_page(viewport={'width':1200,'height':800});page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html)
    page.evaluate('state=>window.initialState=state',container_state)
    page.evaluate("async src => {const url=URL.createObjectURL(new Blob([src],{type:'text/javascript'}));try{window.paletteSetup=(await import(url)).setup}finally{URL.revokeObjectURL(url)}}",bundle);page.evaluate(mock);page.wait_for_function('window.ready===true')
    root=page.locator('[data-theme-studio-root]');pick('#grid');root.locator('[data-action="toggle-canvas"]').click();wait();tool('gap');drag('column-gap',20,0)
    packets=saved()[0]['states']['normal'];assert len(packets)==1 and packets[0]['id']=='existing-container' and packets[0]['columnGap']['value']==36,packets
    assert style('#grid','row-gap')=='16px' and style('#grid','column-gap')=='36px'
    root.locator('[data-inspector-view="computed"]').click();wait()
    root.locator('[data-inspector-advanced="column-gap"]').click();wait();assert root.locator('[data-inspector-view="visual"]').get_attribute('aria-pressed')=='true'
    assert root.locator('[data-packet-id="existing-container"]').is_visible()
    page.evaluate('window.teardown()');page.close();print('PASS: Container-owned gap and Computed-to-Visual routing')
    # Scaled 320px touch surface; toolbar must stay inside the viewport and not need the drawer.
    phone=browser.new_page(viewport={'width':320,'height':800},has_touch=True,is_mobile=True);phone.set_default_timeout(5000);phone.on('pageerror',lambda e:errors.append(str(e)))
    phone.set_content(html.replace('<!doctype html>','<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">').replace('padding:80px 90px','padding:80px 8px').replace('width:250px;padding:12px','width:210px;padding:12px'))
    phone.evaluate("async src => {const url=URL.createObjectURL(new Blob([src],{type:'text/javascript'}));try{window.paletteSetup=(await import(url)).setup}finally{URL.revokeObjectURL(url)}}",bundle);phone.evaluate(mock);phone.wait_for_function('window.ready===true')
    rr=phone.locator('[data-theme-studio-root]');rr.locator('[data-action="toggle-canvas"]').click();phone.locator('.mock-drawer').evaluate("el=>el.style.display='none'")
    phone.evaluate("document.documentElement.style.setProperty('--lumiverse-ui-scale','1.25');window.dispatchEvent(new Event('resize'))")
    w=phone.locator('[data-theme-studio-widget="dock"]');w.locator('[data-widget-action="expand"]').tap();w.locator('[data-widget-action="pick"]').tap();phone.locator('#grid').tap(position={'x':4,'y':4});phone.wait_for_timeout(600)
    toolbar=phone.locator('[data-canvas-toolbar]');assert toolbar.is_visible();box=toolbar.bounding_box();assert box['x']>=0 and box['x']+box['width']<=320.5,box
    phone.locator('[data-canvas-quick="spacing"]').tap();phone.wait_for_timeout(450);phone.locator('[data-canvas-quick="gap"]').tap();phone.wait_for_timeout(450);assert phone.locator('[data-canvas-handle="column-gap"]').is_visible()
    if args.preview:phone.screenshot(path=str(Path(args.preview).with_name('canvas-expanded-mobile.png')))
    b=phone.locator('[data-canvas-handle="column-gap"]').bounding_box();x=b['x']+b['width']/2;y=b['y']+b['height']/2
    cdp=phone.context.new_cdp_session(phone);cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y,'id':1}]})
    for dx in (8,16,25):cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+dx,'y':y,'id':1}]})
    phone.wait_for_timeout(430);assert phone.evaluate('window.saves??0')==0
    assert abs(float(phone.locator('#grid').evaluate('el=>getComputedStyle(el).columnGap').removesuffix('px'))-38)<.5
    cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});phone.wait_for_timeout(430)
    mobile=phone.evaluate('savedState.projects.find(p=>p.id===savedState.activeProjectId).componentOverrides[0]');assert not mobile['states']['normal'] and abs(mobile['mobileStates']['normal'][0]['columnGap']-38)<.5
    assert phone.evaluate('window.saves')==1
    phone.evaluate('window.teardown()');assert not errors,errors;print('PASS: scaled mobile contextual toolbar, touch tool switching and Mobile-only gap drag')
    browser.close()
