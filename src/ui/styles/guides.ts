import type { StyleFragment } from './assemble'

/** Picker highlights and on-page geometry overlays. */
export const guideStyles: readonly StyleFragment[] = [
  // [data-theme-studio-inspector="guide-layer"]
  [5100, `
/* Dynamic on-page geometry guides. */
[data-theme-studio-inspector="guide-layer"] { position:fixed; inset:0; z-index:2147483642; pointer-events:none; overflow:visible; }
[data-theme-studio-inspector="guide-layer"] [data-guide-kind] { position:fixed; box-sizing:border-box; pointer-events:none; }
[data-theme-studio-inspector="guide-layer"] [data-guide-kind] > span { position:absolute; top:3px; left:3px; max-width:min(360px,70vw); padding:2px 5px; border-radius:4px; background:rgba(10,10,14,.88); color:#fff; font:9px/1.35 ui-monospace,SFMono-Regular,Consolas,monospace; white-space:nowrap; box-shadow:0 1px 5px rgba(0,0,0,.35); }
[data-guide-kind="margin"] { outline:1px dashed #f0a44b; background:rgba(240,164,75,.08); }
[data-guide-kind="border"] { outline:2px solid #f264b8; }
[data-guide-kind="padding"] { outline:1px dashed #7ac97b; background:rgba(122,201,123,.08); }
[data-guide-kind="content"] { outline:1px solid #55bce8; background:rgba(85,188,232,.06); }
[data-guide-kind="containing-block"] { outline:1px dashed rgba(191,161,255,.85); background:rgba(191,161,255,.035); }
[data-guide-kind="size"] { outline:2px solid #55bce8; background:rgba(85,188,232,.04); }
[data-guide-kind="dimension-x"] { border-top:1px dashed rgba(85,188,232,.85); }
[data-guide-kind="dimension-y"] { border-left:1px dashed rgba(85,188,232,.85); }
[data-guide-kind="layout-parent"] { outline:2px solid rgba(191,161,255,.9); background:rgba(191,161,255,.035); }
[data-guide-kind="layout-child"] { outline:1px dashed rgba(255,255,255,.38); background:rgba(255,255,255,.018); }
[data-guide-kind="layout-selected-child"] { outline:2px solid #55bce8; background:rgba(85,188,232,.07); }
[data-guide-kind="grid-line-x"] { border-left:1px dashed rgba(122,201,123,.85); }
[data-guide-kind="grid-line-y"] { border-top:1px dashed rgba(122,201,123,.85); }
[data-guide-kind="flex-gap"] { background:rgba(240,164,75,.10); outline:1px dashed rgba(240,164,75,.72); }
[data-guide-kind="flex-gap"] > span { top:50%; left:50%; transform:translate(-50%,-50%); }
[data-guide-kind="flex-axis"] { background:rgba(240,164,75,.95); box-shadow:0 0 0 1px rgba(0,0,0,.25); }
[data-guide-kind="flex-axis"][data-axis="row"] { height:1px!important; }
[data-guide-kind="flex-axis"][data-axis="column"] { width:1px!important; }
[data-guide-kind="flex-axis"]::after { content:'›'; position:absolute; color:#f0a44b; font:18px/1 system-ui,sans-serif; text-shadow:0 1px 2px rgba(0,0,0,.6); }
[data-guide-kind="flex-axis"][data-axis="row"]::after { right:-3px; top:-9px; }
[data-guide-kind="flex-axis"][data-axis="column"]::after { bottom:-6px; left:-5px; transform:rotate(90deg); }
[data-guide-kind="flex-axis"][data-reverse="true"]::after { transform:rotate(180deg); }
[data-guide-kind="flex-axis"][data-axis="column"][data-reverse="true"]::after { transform:rotate(-90deg); }
/* Translated outlines and labels must share the fixed probe's explicit origin.
   Auto insets use the static position after the full-height native app root. */
[data-theme-studio-inspector="overlay"] { position: fixed; inset: 0 auto auto 0; box-sizing: border-box; z-index: 2147483645; pointer-events: none; border: 2px solid var(--lumiverse-primary, #bd69e4); background: color-mix(in srgb, var(--lumiverse-primary, #bd69e4) 13%, transparent); box-shadow: 0 0 0 1px rgba(255,255,255,.6) inset, 0 0 24px color-mix(in srgb, var(--lumiverse-primary, #bd69e4) 25%, transparent); }
[data-theme-studio-inspector="label"] { position: fixed; inset: 0 auto auto 0; z-index: 2147483646; pointer-events: none; max-width: min(420px, calc(100vw - 8px)); padding: 4px 7px; border: 1px solid color-mix(in srgb, var(--lumiverse-primary, #bd69e4) 45%, transparent); border-radius: 5px; background: var(--lumiverse-bg-deep, #21142b); color: var(--lumiverse-primary-text, #f5eaff); box-shadow: 0 2px 10px rgba(0,0,0,.5); font: 10px/1.35 var(--lumiverse-font-mono, ui-monospace, monospace); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
[data-theme-studio-inspector="selected-overlay"] { position: fixed; inset: 0 auto auto 0; box-sizing: border-box; z-index: 2147483643; pointer-events: none; border: 1px solid var(--lumiverse-info, #5dd8ff); background: color-mix(in srgb, var(--lumiverse-info, #5dd8ff) 6%, transparent); box-shadow: 0 0 0 1px color-mix(in srgb, var(--lumiverse-info, #5dd8ff) 26%, transparent), 0 0 0 3px color-mix(in srgb, var(--lumiverse-info, #5dd8ff) 7%, transparent); }
[data-theme-studio-inspector="selected-label"] { position: fixed; inset: 0 auto auto 0; z-index: 2147483644; pointer-events: none; max-width: min(420px, calc(100vw - 8px)); padding: 4px 7px; border: 1px solid color-mix(in srgb, var(--lumiverse-info, #5dd8ff) 35%, transparent); border-radius: 5px; background: var(--lumiverse-bg-deep, #102a35); color: var(--ts-text, #e8fbff); box-shadow: 0 2px 10px rgba(0,0,0,.5); font: 10px/1.35 var(--lumiverse-font-mono, ui-monospace, monospace); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transform-origin:top left; }
`],

  // [data-theme-studio-inspector="guide-layer"] [data-guide-kind="containing-block"] > span
  [8700, `
[data-theme-studio-inspector="guide-layer"] [data-guide-kind="containing-block"] > span { top:auto; bottom:calc(100% + 4px); left:0; }
`],

  // [data-theme-studio-inspector="guide-layer"] [data-guide-kind="size"] > span
  [9800, `
/* Inspector labels prefer outside/below; guide-layer labels keep enough room
   to avoid obscuring the selected content even on thin text rows. */
[data-theme-studio-inspector="guide-layer"] [data-guide-kind="size"] > span,
[data-theme-studio-inspector="guide-layer"] [data-guide-kind="layout-selected-child"] > span {
  top:calc(100% + 6px);
  left:0;
}
[data-theme-studio-inspector="guide-layer"] [data-guide-kind="content"] > span { top:calc(100% + 4px); left:0; }
`],

  // [data-theme-studio-inspector="guide-layer"] [data-group-member]
  [13900, `
[data-theme-studio-inspector="guide-layer"] [data-group-member] { outline-style:solid; }
[data-theme-studio-inspector="guide-layer"] [data-group-member] > span { min-width:18px; text-align:center; font-weight:900; }
`],
  [13901, `
/* Canvas is opt-in. Only individual handles receive native pointer events. */
[data-theme-studio-inspector="canvas-layer"] { position:fixed; inset:0; z-index:2147483646; pointer-events:none; }
[data-theme-studio-inspector="canvas-layer"][hidden], [data-theme-studio-inspector="canvas-layer"] button[hidden] { display:none!important; }
[data-theme-studio-inspector="canvas-layer"] :is([data-canvas-padding-frame],[data-canvas-padding-content]) { position:fixed; box-sizing:border-box; pointer-events:none; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-padding-frame] { border-style:solid; border-color:rgba(122,201,123,.20); }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-padding-content] { outline:1px dashed #9fe1a8; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-handle] { all:initial; position:fixed; box-sizing:border-box; width:24px; height:24px; transform:translate(-50%,-50%); display:grid; place-items:center; pointer-events:auto; touch-action:none; user-select:none; cursor:move; border-radius:4px; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-handle]::after { content:''; box-sizing:border-box; width:10px; height:10px; background:#f0eaff; border:1.5px solid #6955a6; border-radius:2px; box-shadow:0 1px 5px #0009; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-handle]:is(:hover,:focus-visible,[data-dragging])::after { background:#a995e8; border-color:white; box-shadow:0 0 0 3px #a995e855; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-handle="width"], [data-theme-studio-inspector="canvas-layer"] [data-canvas-handle="left"], [data-theme-studio-inspector="canvas-layer"] [data-canvas-handle="right"] { cursor:ew-resize; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-handle="height"], [data-theme-studio-inspector="canvas-layer"] [data-canvas-handle="top"], [data-theme-studio-inspector="canvas-layer"] [data-canvas-handle="bottom"] { cursor:ns-resize; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-handle="size"] { cursor:nwse-resize; }
[data-theme-studio-inspector="canvas-layer"] :is([data-canvas-handle="left"],[data-canvas-handle="right"])::after { width:6px; height:16px; border-radius:4px; background:#b6e8bd; border-color:#397e48; }
[data-theme-studio-inspector="canvas-layer"] :is([data-canvas-handle="top"],[data-canvas-handle="bottom"])::after { width:16px; height:6px; border-radius:4px; background:#b6e8bd; border-color:#397e48; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-handle="move"]::after { width:18px; height:18px; border-radius:50%; background:#bda9f2 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%232a2041' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10 3v14M3 10h14M7 6l3-3 3 3M7 14l3 3 3-3M6 7l-3 3 3 3M14 7l3 3-3 3'/%3E%3C/svg%3E") center/15px no-repeat; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-toolbar] { position:fixed; z-index:2; display:grid; align-items:center; gap:2px; padding:3px; background:var(--lumiverse-bg-deep,#201a2d); color:var(--lumiverse-text,#eee); border:1px solid var(--lumiverse-primary,#a995e8); border-radius:7px; box-shadow:0 3px 14px #0008; pointer-events:auto; width:max-content; box-sizing:border-box; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-toolbar][hidden] { display:none!important; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-toolbar] [data-canvas-toolbar-status] { grid-column:1/-1; box-sizing:border-box; max-width:260px; padding:3px 4px 2px; color:var(--lumiverse-text-muted,#c0b8ce); font:10px/1.35 system-ui,sans-serif; white-space:normal; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-toolbar] button { all:initial; box-sizing:border-box; width:25px; height:27px; display:grid; place-items:center; border-radius:4px; color:inherit; cursor:pointer; touch-action:manipulation; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-toolbar] button svg { width:15px;height:15px; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-toolbar] button[aria-pressed="true"] { background:color-mix(in srgb,var(--lumiverse-primary,#a995e8) 28%,transparent); color:var(--lumiverse-primary,#a995e8); }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-toolbar] button:is(:hover,:focus-visible):not(:disabled) { outline:1px solid var(--lumiverse-primary,#a995e8); }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-toolbar] button:disabled { opacity:.35; cursor:default; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-toolbar] button[data-canvas-quick="undo"] { border-left:1px solid #ffffff25; }
[data-theme-studio-inspector="canvas-layer"] :is([data-canvas-mark],[data-canvas-snap-line]) { position:fixed; pointer-events:none; box-sizing:border-box; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-mark="rotated-box"] { outline:1px solid #b39cf1; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-mark="rotation-stem"] { background:#b39cf1; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-mark="gap"] { background:repeating-linear-gradient(135deg,#b39cf128 0 4px,#b39cf170 4px 5px); outline:1px dashed #b39cf1; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-mark="margin"] { background:#f0a44b25; outline:1px dashed #f0a44b; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-snap-line] { background:#ff76cc; box-shadow:0 0 3px #ff76cc; }
[data-theme-studio-inspector="canvas-layer"] :is([data-canvas-handle="margin-left"],[data-canvas-handle="margin-right"],[data-canvas-handle="column-gap"]) { cursor:ew-resize; }
[data-theme-studio-inspector="canvas-layer"] :is([data-canvas-handle="margin-top"],[data-canvas-handle="margin-bottom"],[data-canvas-handle="row-gap"]) { cursor:ns-resize; }
[data-theme-studio-inspector="canvas-layer"] :is([data-canvas-handle="margin-left"],[data-canvas-handle="margin-right"],[data-canvas-handle="column-gap"])::after { width:6px;height:18px;border-radius:4px; }
[data-theme-studio-inspector="canvas-layer"] :is([data-canvas-handle="margin-top"],[data-canvas-handle="margin-bottom"],[data-canvas-handle="row-gap"])::after { width:18px;height:6px;border-radius:4px; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-handle^="margin-"]::after { background:#ffd4a0; border-color:#9b5d22; }
[data-theme-studio-inspector="canvas-layer"] :is([data-canvas-handle="column-gap"],[data-canvas-handle="row-gap"])::after { background:#d1bdfc;border-color:#7958b8; }
[data-theme-studio-inspector="canvas-layer"] :is([data-canvas-handle="crop"],[data-canvas-handle="rotate"])::after { width:20px;height:20px;border-radius:50%;background:#bda9f2 center/15px no-repeat; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-handle="crop"]::after { background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' stroke='%232a2041' fill='none' stroke-width='1.5'%3E%3Cpath d='M3 7V3h4m6 0h4v4m0 6v4h-4m-6 0H3v-4M7 10h6m-3-3v6'/%3E%3C/svg%3E"); }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-handle="rotate"]::after { background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' stroke='%232a2041' fill='none' stroke-width='1.5'%3E%3Cpath d='M4 9a6 6 0 1 1 2 6M4 3v6h6'/%3E%3C/svg%3E"); }
.ts-canvas-bar { display:grid; gap:3px; padding:4px 8px; border-bottom:1px solid var(--ts-border); flex:0 0 auto; min-width:0; }
.ts-canvas-buttons { display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:3px; }
.ts-canvas-bar .ts-btn { display:inline-flex; align-items:center; justify-content:center; min-width:0; min-height:32px; padding:4px; }
.ts-canvas-bar .ts-btn[aria-pressed="true"] { color:var(--ts-text); background:var(--ts-accent-soft); border-color:var(--ts-accent); }
.ts-canvas-spacing { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:3px; }
.ts-canvas-spacing .ts-btn { gap:4px; font-size:11px; min-height:26px; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-spacing] { grid-column:1/-1; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:2px; border-top:1px solid #ffffff25; padding-top:2px; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-spacing] button { display:flex; width:100%; gap:3px; justify-content:center; font:10px/1 system-ui,sans-serif; }
[data-theme-studio-inspector="canvas-layer"] [data-canvas-spacing] button svg { display:none; }
@media(max-width:360px){[data-theme-studio-inspector="canvas-layer"] [data-canvas-spacing] button span { font-size:9px; }}
.ts-canvas-bar .ts-note { margin:0; font-size:11px; line-height:1.35; overflow-wrap:anywhere; }
`],
]
