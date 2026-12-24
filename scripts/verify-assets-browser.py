#!/usr/bin/env python3
"""Asset picker regression using the compiled frontend and mock public Spindle asset API."""
import argparse, base64
from pathlib import Path
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--chromium',default=None)
parser.add_argument('--preview',type=Path)
args=parser.parse_args()
root_dir=Path(__file__).resolve().parents[1]
# Share the native-shaped inspector fixture without running its tests.
fixture=(root_dir/'scripts/verify-property-inspector-browser.py').read_text()
namespace={}
exec(fixture[fixture.index("html='''"):fixture.index('with sync_playwright() as p:')],namespace)
html=namespace['html'];mock=namespace['mock']
image='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='
mock=mock.replace("'theme-catalog-v1':1", "'theme-catalog-v1':1,'theme-assets-v1':1")
mock=mock.replace('const ctx=', '''window.assetCalls=0;window.uploadCalls=0;window.assetRows={native:[],owned:[]};window.holdUpload=false;window.releaseUpload=null;window.failList=false;window.failUpload=false;
window.makeAsset=(id,name,bundleId)=>({id,originalFilename:name,cssPath:'./assets/'+name,contentUrl:'IMAGE_URL',mimeType:'image/gif',sizeBytes:34,bundleId,slug:name});
assetRows.native.push(makeAsset('native1','native.gif','native'));
const ctx=''').replace('IMAGE_URL',image)
mock=mock.replace('theme:{catalog:', '''theme:{assets:{getActiveBundleId:()=> 'native',createBundle:()=> 'owned',list:async id=>{assetCalls++;if(failList)throw Error("fixture list failure");return [...(assetRows[id]??[])]},upload:async (file,opts)=>{uploadCalls++;if(failUpload)throw Error("fixture upload failure");if(holdUpload)await new Promise(resolve=>window.releaseUpload=resolve);const asset=makeAsset('upload'+uploadCalls,file.name,opts.bundleId);assetRows[opts.bundleId].push(asset);return asset},getBytes:async()=>new Uint8Array([1,2,3]),delete:async id=>{assetRows.owned=assetRows.owned.filter(a=>a.id!==id)},optimizeWebp:async id=>assetRows.owned.find(a=>a.id===id)},catalog:''')
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=args.chromium,headless=True,args=['--no-sandbox']);page=browser.new_page(viewport={'width':1050,'height':1010});page.set_default_timeout(7000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content(html);page.evaluate("async src => {const url=URL.createObjectURL(new Blob([src],{type:'text/javascript'}));try{window.paletteSetup=(await import(url)).setup}finally{URL.revokeObjectURL(url)}}",(root_dir/'dist/frontend.js').read_text());page.evaluate(mock)
 root=page.locator('[data-theme-studio-root]');root.locator('[data-workspace="design"]').wait_for()
 root.locator('[data-action="pick-element"]').first.click();page.locator('#toggle').click();root.locator('[data-action="pick-element"]').first.click()
 root.locator('[data-inspector-view="computed"]').click();root.locator('[data-inspector-value="fill"]').fill('#123456');root.locator('[data-inspector-value="fill"]').press('Tab');root.locator('[data-inspector-view="visual"]').click()
 card=root.locator('[data-packet-type="background"]');card.locator('[data-mode="image"]').click();card.locator('[data-bg-upload]').wait_for()
 path=card.locator('[data-packet-field="background-image-path"]');packet_id=card.get_attribute('data-packet-id')
 file={'name':'new.gif','mimeType':'image/gif','buffer':base64.b64decode(image.split(',')[1])}
 card.locator('[data-bg-file]').set_input_files(file)
 page.wait_for_function('document.querySelector(\'[data-packet-field="background-image-path"]\')?.value === "./assets/new.gif"')
 assert card.get_attribute('data-packet-id')==packet_id
 page.wait_for_function('window.savedState?.projects[0].assets?.some(a=>a.name==="new.gif")')
 assert 'data:image/gif' in page.locator('#toggle').evaluate('el=>getComputedStyle(el).backgroundImage')
 card.locator('[data-bg-browse]').click();card.locator('[data-bg-asset-id="native1"]').wait_for()
 page.evaluate("assetRows.native.push(makeAsset('native2','external.gif','native'))")
 card.locator('[data-bg-refresh]').click();card.locator('[data-bg-asset-id="native2"]').wait_for()
 card.locator('[data-bg-search]').fill('external');assert card.locator('[data-bg-asset-id="native1"]').is_hidden();assert card.locator('[data-bg-asset-id="native2"]').is_visible()
 if args.preview: page.locator('.mock-drawer').screenshot(path=str(args.preview))
 card.locator('[data-bg-asset-id="native2"]').click();page.wait_for_function('document.querySelector(\'[data-packet-field="background-image-path"]\')?.value === "./assets/external.gif"')
 assert page.evaluate('uploadCalls')==2
 assert card.get_attribute('data-packet-id')==packet_id
 # Failed upload leaves the existing packet unchanged. A failed refresh must
 # not discard a successful upload returned by the host.
 page.evaluate('failUpload=true');card.locator('[data-bg-file]').set_input_files({**file,'name':'failed.gif'});card.locator('.ts-warning').filter(has_text='fixture upload failure').wait_for();assert path.input_value()=='./assets/external.gif';page.evaluate('failUpload=false;failList=true')
 card.locator('[data-bg-file]').set_input_files({**file,'name':'offline-list.gif'});page.wait_for_function('document.querySelector(\'[data-packet-field="background-image-path"]\')?.value === "./assets/offline-list.gif"');card.locator('.ts-warning').filter(has_text='fixture list failure').wait_for();page.wait_for_function('savedState.projects[0].assets.some(a=>a.name==="offline-list.gif")');assert 'data:image/gif' in page.locator('#toggle').evaluate('el=>getComputedStyle(el).backgroundImage');page.evaluate('failList=false')
 # An upload finishing after workspace navigation must not edit a packet.
 page.evaluate('holdUpload=true');card.locator('[data-bg-file]').set_input_files({**file,'name':'late.gif'});page.wait_for_function('typeof releaseUpload === "function"')
 root.locator('[data-workspace="library"]').click();root.locator('[data-landing-view="assets"]').click();page.evaluate('releaseUpload();holdUpload=false');root.locator('.ts-native-asset').filter(has_text='late.gif').wait_for();page.wait_for_timeout(350)
 root.locator('[data-workspace="design"]').click();assert path.input_value()=='./assets/offline-list.gif'
 root.locator('[data-workspace="library"]').click();root.locator('[data-action="upload-asset"]').wait_for()
 root.locator('[data-native-asset-file]').set_input_files({**file,'name':'library.gif'});root.locator('.ts-native-asset').filter(has_text='library.gif').wait_for()
 for width in (320,390):
  page.set_viewport_size({'width':width,'height':844});page.wait_for_timeout(200);assert root.locator('.ts-scroll').evaluate('el=>el.scrollWidth<=el.clientWidth+2')
 assert not errors,errors
 page.evaluate('window.teardown()');browser.close();print('PASS direct upload, live resolution, refresh, search, native borrowing, stale navigation, library upload and mobile geometry')
