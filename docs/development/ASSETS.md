# Project asset workflow

Palette uses the public `ctx.theme.assets` methods advertised by `theme-assets-v1`. Uploads reuse the project-owned native bundle (created on first use); existing native theme images are read-only sources copied into that bundle on selection. The authoring model persists canonical `./assets/…` paths, and the live stylesheet resolves the corresponding `contentUrl`.

- Background → Image → Upload image: upload one image, ingest the returned asset metadata, and edit the existing Background packet if its original project and editing context are still active. A navigation during upload leaves the uploaded file in its original bundle without retargeting the edit.
- Browse assets: searchable thumbnails, project and native sources, lazy opening and refresh. The exact path field remains available.
- Library → Assets: multi-file upload, project asset management, optimization and font registration. Native sources remain read-only.
- Upload results are ingested before re-listing. A failed listing must not erase successfully returned asset metadata. An older list response is invalidated when an upload completes.
- There is no public asset-change subscription in the inspected host contract. Entering the asset collection or opening the picker refreshes the catalog; Refresh is also available. No polling is added.
- Undo changes the authored background, not the external file upload. Asset deletion and optimization remain outside appearance history.

## Verification

Run `bun run verify`, then `python scripts/verify-assets-browser.py --chromium <chromium executable>` (Python Playwright required). This tests the compiled frontend with a mock of the public asset API, not live server storage. In live Lumiverse, upload a local image from Background, confirm the preview and canonical path, undo the background change, reopen Library → Assets, and check the image remains available. Upload another image through the native editor, reopen Browse assets or press Refresh, and borrow it. Repeat after switching themes while an upload is pending.
