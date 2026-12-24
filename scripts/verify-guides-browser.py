#!/usr/bin/env python3
"""Real-browser geometry regression for the shipped Palette frontend.
Requires Python Playwright and Chromium. Native-shaped full-height root, mocked Spindle host.
"""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--chromium', default=None)
args = parser.parse_args()
bundle = (Path(__file__).resolve().parents[1] / 'dist/frontend.js').read_text()
html = """<!doctype html><style>
:root{--lumiverse-ui-scale:1;--lumiverse-bg:#15151e;--lumiverse-text:#eee;--lumiverse-primary:#b2a2f8;--lumiverse-info:#5dd8ff;font-family:system-ui;color:#eee;background:#111}
*{box-sizing:border-box}html,body{margin:0;padding:0}body{height:calc(100dvh / var(--lumiverse-ui-scale));width:calc(100vw / var(--lumiverse-ui-scale));overflow:clip;zoom:var(--lumiverse-ui-scale)}#root{width:100%;height:100%;display:flex}main{flex:1;min-width:0;overflow:auto;padding:80px 90px}.mock-drawer{width:400px;height:100%;display:flex;flex-direction:column}.mock-tab{flex:1;min-height:0}.target{display:block;width:180px;height:35px;background:#40384f;padding:4px;margin:0 0 20px}.spacer{height:1200px}
</style><div id="root"><main><div data-component="BubbleMessage" class="_card_bub_1 _character_bub_1"><span id="target" class="target _name_bub_1">Gabrielle</span></div><div class="spacer"></div></main><aside class="mock-drawer"><div class="mock-tab"></div></aside></div>"""
mock='''async () => {const listeners=new Set();const native=[{id:'src/BubbleMessage',label:'BubbleMessage',category:'Messages',selector:'[data-component="BubbleMessage"]',hasCss:true,hasTsx:true},{id:'src/InputArea',label:'InputArea',category:'Chat',selector:'[data-component="InputArea"]',hasCss:true,hasTsx:true}];
const ctx={host:{capabilities:{'theme-catalog-v1':1}},theme:{catalog:{listComponents:()=>native,listVariables:()=>[]}},dom:{createElement:(tag,attrs={})=>{const el=document.createElement(tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);return el},addStyle:css=>{const s=document.createElement('style');s.textContent=css;document.head.append(s);return()=>s.remove()},cleanup(){}},ui:{registerDrawerTab:()=>({root:document.querySelector('.mock-tab'),destroy(){}}),showConfirm:async()=>({confirmed:true})},deferReady(){},ready(){window.ready=true},onBackendMessage(fn){listeners.add(fn);return()=>listeners.delete(fn)},sendToBackend(msg){let type=msg.type==='theme_studio:load_state'?'theme_studio:state_loaded':msg.type==='theme_studio:save_state'?'theme_studio:state_saved':msg.type==='theme_studio:get_theme_baseline'?'theme_studio:theme_baseline':'theme_studio:theme_ok';queueMicrotask(()=>{for(let fn of listeners)fn({type,requestId:msg.requestId,info:{},variables:{'--lumiverse-bg':'#101018'},state:null})});if(msg.type==='theme_studio:save_state')window.savedState=msg.state}};window.teardown=await window.paletteSetup(ctx)}'''

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=args.chromium, headless=True, args=['--no-sandbox'])
    page = browser.new_page(viewport={'width':1200, 'height':800})
    page.set_default_timeout(5000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_content(html)
    page.evaluate("async src => {const url = URL.createObjectURL(new Blob([src], {type:'text/javascript'})); try {window.paletteSetup = (await import(url)).setup} finally {URL.revokeObjectURL(url)}}", bundle)
    page.evaluate(mock)
    page.wait_for_function('window.ready===true')
    root = page.locator('[data-theme-studio-root]')
    widget = page.locator('[data-theme-studio-widget="dock"]')
    widget.locator('[data-widget-action="expand"]').click()
    widget.locator('[data-widget-action="pick"]').click()
    target = page.locator('#target')
    overlay = page.locator('[data-theme-studio-inspector="selected-overlay"]')
    hover = page.locator('[data-theme-studio-inspector="overlay"]')
    label = page.locator('[data-theme-studio-inspector="selected-label"]')
    hover_label = page.locator('[data-theme-studio-inspector="label"]')
    def check_alignment(outline, caption):
        assert outline.is_visible() and caption.is_visible()
        a, b = target.bounding_box(), outline.bounding_box()
        assert all(abs(a[k] - b[k]) <= 2 for k in ('x','y','width','height')), (a,b)
        c = caption.bounding_box()
        assert abs(c['x'] - a['x']) <= 2 and 0 <= c['y'] < 800, (a,c)
    target.hover()
    check_alignment(hover, hover_label)
    target.click()
    page.wait_for_timeout(600)
    check_alignment(overlay, label)
    guides = widget.locator('[data-widget-action="guides"]')
    guides.click()
    assert guides.get_attribute('aria-pressed') == 'false' and not overlay.is_visible()
    guides.click()
    assert guides.get_attribute('aria-pressed') == 'true'
    check_alignment(overlay, label)
    for scale in (0.8, 1.25, 1):
        page.evaluate("s=>document.documentElement.style.setProperty('--lumiverse-ui-scale',s)", scale)
        page.wait_for_timeout(150)
        page.evaluate("window.dispatchEvent(new Event('resize'))")
        page.wait_for_timeout(150)
        check_alignment(overlay,label)
    # Native Linux scale fallback uses a transformed body instead of CSS zoom.
    page.evaluate("()=>{document.body.style.zoom='1'; document.body.style.scale='.8';document.body.style.transformOrigin='top left';document.documentElement.style.setProperty('--lumiverse-ui-scale','.8');window.dispatchEvent(new Event('resize'))}")
    page.wait_for_timeout(150)
    check_alignment(overlay,label)
    page.evaluate("()=>{document.body.style.zoom='';document.body.style.scale='';document.documentElement.style.setProperty('--lumiverse-ui-scale','1');window.dispatchEvent(new Event('resize'))}")
    page.wait_for_timeout(150)
    if root.locator('[data-action="workbar-options"]').get_attribute('aria-expanded')=='false': root.locator('[data-action="workbar-options"]').click()
    root.locator('[data-action="guide-mode"]').select_option('size')
    size = page.locator('[data-guide-kind="size"]')
    assert size.is_visible()
    # Geometry children are regenerated by the picker's RAF. Read the current
    # guide and target together so Playwright cannot hold a detached guide node.
    page.wait_for_function("""() => {const g=document.querySelector('[data-guide-kind="size"]'),t=document.querySelector('#target');return !!(g && t && g.getClientRects().length && Math.abs(g.getBoundingClientRect().y-t.getBoundingClientRect().y)<=2)}""")
    page.locator('#root > main').evaluate('(el)=>el.scrollTop=40')
    page.wait_for_timeout(100)
    check_alignment(overlay,label)
    # Geometry children are regenerated by the picker's RAF. Read the current
    # guide and target together so Playwright cannot hold a detached guide node.
    page.wait_for_function("""() => {const g=document.querySelector('[data-guide-kind="size"]'),t=document.querySelector('#target');return !!(g && t && g.getClientRects().length && Math.abs(g.getBoundingClientRect().y-t.getBoundingClientRect().y)<=2)}""")
    root.locator('[data-action="toggle-guides"]').click()
    assert not overlay.is_visible() and not size.is_visible()
    root.locator('[data-action="toggle-guides"]').click()
    check_alignment(overlay,label)
    assert size.is_visible()
    # Repeated native message scopes must keep the clicked instance, not the
    # first matching historical message (which may be outside the viewport).
    if root.locator('[data-action="workbar-options"]').get_attribute('aria-expanded')=='false': root.locator('[data-action="workbar-options"]').click()
    root.locator('[data-action="guide-mode"]').select_option('outline')
    page.evaluate("""() => {
      const main = document.querySelector('#root > main');
      main.scrollTop = 0;
      const card = document.querySelector('[data-component="BubbleMessage"]');
      card.className = '_card_abcd_1';
      document.querySelector('#target').className = 'target _name_abcd_2';
      const older = card.cloneNode(true);
      older.querySelector('span').id = 'older-target';
      older.style.cssText = 'position:absolute;top:-500px;left:90px';
      main.prepend(older);
      const user = card.cloneNode(true);
      user.classList.add('_user_abcd_3');
      user.querySelector('span').id = 'user-target';
      user.querySelector('span').className = 'target _nameUser_abcd_4';
      card.after(user);
      const olderUser = user.cloneNode(true);
      olderUser.querySelector('span').id = 'older-user-target';
      olderUser.style.cssText = 'position:absolute;top:-600px;left:90px';
      main.prepend(olderUser);
    }""")
    widget.locator('[data-widget-action="pick"]').click()
    target.hover()
    check_alignment(hover, hover_label)
    target.click()
    page.wait_for_timeout(600)
    check_alignment(overlay, label)
    assert not hover.is_visible()
    page.mouse.move(10, 10)
    check_alignment(overlay, label)
    # The persistent drawer picker must also retain the second user instance
    # after leaving pick mode.
    target = page.locator('#user-target')
    root.locator('[data-action="pick-element"]').first.click()
    target.hover()
    check_alignment(hover, hover_label)
    target.click()
    root.locator('[data-action="pick-element"]').first.click()
    page.wait_for_timeout(600)
    check_alignment(overlay, label)
    assert not hover.is_visible()
    page.evaluate('window.teardown()')
    assert page.locator('[data-theme-studio-inspector]').count() == 0
    assert not errors, errors
    print('PASS: hover, selection, widget and drawer toggles, CSS zoom, transformed body, geometry, scroll, repeated assistant/user selection, cleanup')
    browser.close()
