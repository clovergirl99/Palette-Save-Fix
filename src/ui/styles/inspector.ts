import type { StyleFragment } from './assemble'

/** Target selection, workbar, layout groups, and structure navigation. */
export const inspectorStyles: readonly StyleFragment[] = [
  // .ts-target-panel
  [500, `
.ts-target-panel { border: 1px solid var(--ts-border); border-radius: calc(var(--lumiverse-radius, 8px) + 2px); background: var(--ts-elevated); box-shadow: var(--lumiverse-highlight-inset, inset 0 1px rgba(255,255,255,.05)); }
.ts-target-empty { display: grid; grid-template-columns: auto minmax(0,1fr) auto; gap: 10px; align-items: center; border: 1px dashed var(--ts-border); border-radius: calc(var(--lumiverse-radius, 8px) + 2px); padding: 12px; background: var(--lumiverse-fill-subtle, rgba(0,0,0,.08)); }
.ts-target-empty-mark { display: grid; place-items: center; width: 36px; height: 36px; border: 1px solid var(--ts-border); border-radius: 9px; color: var(--ts-accent); background: var(--ts-accent-soft); font-size: 18px; }
.ts-target-empty strong { display: block; font-size: 12px; }
.ts-target-empty p { margin: 3px 0 0; color: var(--ts-muted); font-size: 10px; line-height: 1.4; }
.ts-target-head { display: grid; gap: 10px; }
.ts-target-identity { min-width: 0; }
.ts-target-eyebrow { display: flex; gap: 6px; align-items: center; color: var(--ts-dim); font-size: 9px; font-weight: 750; letter-spacing: .08em; text-transform: uppercase; }
.ts-target-eyebrow span + span::before { content: '·'; margin-right: 6px; }
.ts-target-title { margin-top: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--ts-text); font-size: 15px; font-weight: 780; line-height: 1.25; }
.ts-target-picked { margin-top: 2px; color: var(--ts-muted); font-size: 10px; }
.ts-target-tools { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 5px; }
.ts-target-tools .ts-btn { min-height: 30px; padding: 5px 8px; font-size: 10px; }
.ts-target-tools .ts-btn-icon { width: 30px; padding: 0; }
.ts-target-head-meta { flex-wrap:wrap; }
.ts-target-head-meta .ts-btn { min-height:27px; padding:4px 7px; font-size:9px; }
.ts-read-style { border-color:color-mix(in srgb,var(--ts-accent) 45%,var(--ts-border)); background:var(--ts-accent-soft); }
.ts-picking-banner { display: flex; align-items: baseline; gap: 7px; margin: 9px -2px 0; border-radius: 6px; padding: 6px 8px; background: var(--ts-accent-soft); color: var(--ts-muted); font-size: 10px; line-height: 1.35; }
.ts-picking-banner strong { flex: none; color: var(--ts-text); }
.ts-target-ladder { display: flex; gap: 3px; margin-top: 9px; padding: 4px; border: 1px solid var(--ts-border); border-radius: 7px; background: var(--lumiverse-fill-subtle, rgba(0,0,0,.1)); }
.ts-target-chevron { color: var(--ts-dim); font-size: 11px; }
.ts-target-crumb { appearance: none; display: inline-flex; align-items: center; gap: 4px; min-height: 26px; max-width: 170px; border: 0; border-radius: 5px; padding: 4px 7px; background: transparent; color: var(--ts-muted); cursor: pointer; font: inherit; font-size: 10px; }
.ts-target-crumb:hover { background: var(--ts-hover); color: var(--ts-text); }
.ts-target-crumb[aria-pressed="true"] { background: var(--ts-elevated); color: var(--ts-text); box-shadow: var(--lumiverse-highlight-inset, inset 0 0 0 1px rgba(255,255,255,.07)); }
.ts-target-crumb span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ts-target-crumb b { display: inline-grid; place-items: center; min-width: 16px; height: 16px; border-radius: 99px; padding: 0 4px; background: var(--ts-accent-soft); color: var(--ts-text); font-size: 8px; }
.ts-target-crumb i { color: var(--ts-accent); font-size: 10px; font-style: normal; }
.ts-target-scope { display: grid; grid-template-columns: auto minmax(0,1fr) auto; gap: 6px 8px; align-items: center; margin-top: 9px; }
.ts-target-scope > label { color: var(--ts-dim); font-size: 9px; font-weight: 750; letter-spacing: .07em; text-transform: uppercase; }
.ts-target-scope .ts-input { min-width: 0; height: 31px; padding-block: 4px; font-size: 10px; }
.ts-target-badges { display: flex; align-items: center; gap: 6px; color: var(--ts-muted); font-size: 9px; white-space: nowrap; }
.ts-target-badges .ts-chip { color: var(--ts-text); }
.ts-target-warning { margin-top: 8px; padding: 6px 8px; border-radius: 6px; background: color-mix(in srgb, var(--lumiverse-warning, #f59e0b) 9%, transparent); }
.ts-target-suggestion { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 8px; align-items: center; margin-top: 8px; border: 1px solid var(--ts-border); border-radius: 7px; padding: 7px 8px; color: var(--ts-muted); font-size: 10px; line-height: 1.35; }
.ts-target-suggestion .ts-btn { min-height: 28px; padding-block: 4px; font-size: 10px; }
.ts-target-details { margin-top: 8px; border-top: 1px solid var(--ts-border); }
.ts-target-details > summary { cursor: pointer; padding: 8px 1px 1px; color: var(--ts-dim); font-size: 9px; font-weight: 750; letter-spacing: .06em; text-transform: uppercase; list-style-position: inside; }
.ts-target-details[open] > summary { color: var(--ts-muted); }
.ts-target-details-body { padding-top: 7px; }
.ts-target-detail-row { display: grid; grid-template-columns: 1fr auto auto; gap: 8px; align-items: baseline; margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--ts-border); color: var(--ts-muted); font-size: 10px; }
.ts-target-detail-row strong { color: var(--ts-text); }
.ts-target-detail-row small { color: var(--ts-dim); font-size: 9px; text-transform: uppercase; }
.ts-selected-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
.ts-selected-name { font-weight: 750; font-size: 14px; line-height: 1.3; }
`],

  // .ts-source-row
  [700, `
.ts-source-row { display: flex; gap: 5px; margin-top: 7px; }
`],

  // .ts-selector-code
  [900, `
.ts-selector-code { display: block; margin: 5px 0 7px; padding: 7px 8px; border-radius: 5px; background: var(--lumiverse-bg-deep, #0e0b16); color: var(--lumiverse-primary-text, #d2b7ff); font-family: var(--lumiverse-font-mono, monospace); font-size: 11px; overflow-wrap: anywhere; user-select: all; }
`],

  // .ts-layout-parent-context
  [1600, `
.ts-layout-parent-context { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:center; margin-top:9px; padding:8px 9px; border:1px solid var(--ts-border); border-radius:8px; background:color-mix(in srgb,var(--ts-elevated) 62%,transparent); }
.ts-layout-parent-context > div { display:grid; gap:2px; min-width:0; }
.ts-layout-parent-context strong { font-size:10px; color:var(--ts-text); }
.ts-layout-parent-context small { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-dim); font-size:8px; }
`],

  // .ts-state-row
  [1800, `
.ts-state-row { display: grid; grid-template-columns: repeat(5, minmax(0,1fr)); gap: 4px; margin-bottom: 8px; }
.ts-state-row .ts-btn { min-width: 0; padding-inline: 3px; font-size: 10px; }
.ts-state-row .ts-btn[aria-pressed="true"] { border-color: var(--ts-accent); background: var(--ts-accent-soft); }
`],

  // .ts-group-title
  [2200, `
.ts-group-title { position: sticky; top: 0; z-index: 1; padding: 7px 9px; background: var(--lumiverse-bg-deep, #0e0b16); font-weight: 750; letter-spacing: .09em; text-transform: uppercase; }
`],

  // .ts-target-parts
  [2700, `
/* UI-maxxed target parts + semantic editing surfaces */
.ts-target-parts { display: grid; grid-template-columns: auto minmax(0,1fr); gap: 7px; align-items: center; margin-top: 7px; }
.ts-target-parts-label, .ts-target-surface > span { color: var(--ts-dim); font-weight: 750; letter-spacing: .07em; text-transform: uppercase; }
.ts-target-parts-scroll { display: flex; gap: 5px; min-width: 0; overflow-x: auto; padding: 2px 1px; scrollbar-width: thin; }
.ts-part-chip { appearance: none; flex: none; max-width: 160px; min-height: 27px; border: 1px solid var(--ts-border); border-radius: 99px; padding: 4px 8px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; background: var(--lumiverse-fill-subtle, rgba(0,0,0,.1)); color: var(--ts-muted); cursor: pointer; font: inherit; font-size: 10px; }
.ts-part-chip:hover { border-color: var(--lumiverse-border-hover, var(--ts-accent)); color: var(--ts-text); }
.ts-part-chip[aria-pressed="true"] { border-color: var(--ts-accent); background: var(--ts-accent-soft); color: var(--ts-text); }
.ts-target-surface { display: grid; grid-template-columns: auto minmax(0,1fr); gap: 8px; align-items: center; margin-top: 8px; }
.ts-target-surface .ts-segment { min-width: 0; }
.ts-target-surface-label { display: inline-flex; margin-left: 6px; border: 1px solid var(--ts-border); border-radius: 99px; padding: 1px 6px; color: var(--ts-muted); font-size: 9px; font-weight: 650; vertical-align: 2px; }
.ts-target-surface-note { margin-top: 6px; border-left: 2px solid var(--ts-border); padding: 2px 0 2px 8px; color: var(--ts-muted); line-height: 1.4; }
`],

  // .ts-boundary-field
  [3400, `
.ts-boundary-field { margin-top: 14px; padding-top: 11px; border-top: 1px solid var(--ts-border); }
`],

  // .ts-workbar
  [4600, `
/* Sticky inspect workbar: global tools stay reachable while packet-editing. */
.ts-workbar { display: flex; justify-content: space-between; gap: 7px; backdrop-filter: blur(14px) saturate(1.15); -webkit-backdrop-filter: blur(14px) saturate(1.15); }
.ts-workbar-group { display: flex; align-items: center; gap: 5px; min-width: 0; }
.ts-workbar .ts-btn { min-height: 31px; padding: 5px 8px; font-size: 10px; }
.ts-workbar .ts-btn-icon { width: 31px; padding: 0; }
.ts-guide-mode { width: 92px; height: 31px; padding-block: 4px; font-size: 10px; }
.ts-guide-toggle[aria-pressed="true"] { border-color: var(--ts-accent); background: var(--ts-accent-soft); color: var(--ts-text); }
.ts-hide-toggle[aria-pressed="true"] { border-color: color-mix(in srgb, var(--lumiverse-danger, #ef6a75) 55%, var(--ts-border)); color: var(--lumiverse-danger, #ef6a75); }
/* Target card is identity + navigation; global inspect tools live above it. */
.ts-target-head { grid-template-columns: minmax(0,1fr) auto; align-items: start; }
.ts-target-head-meta { align-self: center; white-space: nowrap; }
.ts-target-ladder { scrollbar-width: none; }
.ts-target-ladder::-webkit-scrollbar { display: none; width: 0; height: 0; }
.ts-target-parts-disclosure { margin-top: 7px; border-top: 1px solid var(--ts-border); border-bottom: 1px solid var(--ts-border); }
.ts-target-parts-disclosure > summary { display: grid; grid-template-columns: auto minmax(0,1fr) auto; gap: 8px; align-items: center; min-height: 34px; padding: 5px 2px; cursor: pointer; list-style: none; }
.ts-target-parts-disclosure > summary::-webkit-details-marker { display: none; }
.ts-target-parts-disclosure > summary > span { color: var(--ts-dim); font-size: 9px; font-weight: 750; text-transform: uppercase; letter-spacing: .07em; }
.ts-target-parts-disclosure > summary > strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--ts-text); font-size: 10px; }
.ts-target-parts-disclosure > summary > small { color: var(--ts-dim); font-size: 9px; }
.ts-target-parts-disclosure[open] > summary { margin-bottom: 3px; }
.ts-target-parts-disclosure .ts-target-parts-scroll { padding: 3px 0 8px; scrollbar-width: none; }
.ts-target-parts-disclosure .ts-target-parts-scroll::-webkit-scrollbar { display:none; width:0; height:0; }
.ts-target-controls { display: grid; grid-template-columns: minmax(0,1.05fr) minmax(0,.95fr); gap: 8px; margin-top: 8px; }
.ts-target-message-side { grid-column:1 / -1; display:grid; grid-template-columns:auto minmax(0,1fr); gap:8px; align-items:center; border:1px solid var(--ts-border); border-radius:7px; padding:6px 7px; background:color-mix(in srgb, var(--ts-elevated) 88%, transparent); }
.ts-target-message-side > span { color:var(--ts-dim); font-size:9px; font-weight:750; letter-spacing:.07em; text-transform:uppercase; }
.ts-target-message-side .ts-segment { min-width:0; }
.ts-target-controls .ts-target-surface, .ts-target-controls .ts-target-scope { display: grid; grid-template-columns: 1fr; gap: 5px; align-content: start; margin: 0; }
.ts-target-controls .ts-target-surface > span, .ts-target-controls .ts-target-scope > label { color: var(--ts-dim); font-size: 9px; font-weight: 750; letter-spacing: .07em; text-transform: uppercase; }
.ts-target-controls .ts-target-scope .ts-input { grid-column: auto; grid-row: auto; height: 31px; min-width: 0; }
`],

  // .ts-part-picker
  [5200, `
/* Part picker: make "which internal box am I editing?" impossible to miss. */
.ts-part-picker { display:grid; grid-template-columns:minmax(118px,.42fr) minmax(0,1fr); gap:8px; align-items:stretch; padding:8px; background:linear-gradient(120deg,var(--ts-accent-soft),transparent 58%); }
.ts-part-picker-copy { display:grid; align-content:center; gap:2px; min-width:0; }
.ts-part-picker-copy > span { color:var(--ts-text); font-size:10px; font-weight:780; letter-spacing:.055em; text-transform:uppercase; }
.ts-part-picker-copy > small { color:var(--ts-muted); font-size:8px; line-height:1.35; }
.ts-part-browser { min-width:0; }
.ts-part-browser > summary { display:grid; grid-template-columns:minmax(0,1fr) auto auto; gap:7px; align-items:center; min-height:38px; border:1px solid var(--ts-border); border-radius:7px; padding:6px 8px; background:var(--ts-elevated); cursor:pointer; list-style:none; }
.ts-part-browser > summary::-webkit-details-marker { display:none; }
.ts-part-browser > summary strong { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:10px; }
.ts-part-browser > summary span { color:var(--ts-dim); font-size:8px; white-space:nowrap; }
.ts-part-browser > summary i { color:var(--ts-accent); font-style:normal; transition:transform .12s ease; }
.ts-part-browser[open] > summary i { transform:rotate(180deg); }
.ts-part-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:5px; max-height:214px; overflow:auto; margin-top:6px; padding:5px; border:1px solid var(--ts-border); border-radius:7px; background:var(--lumiverse-bg-deep,#0e0b16); }
.ts-part-grid .ts-part-chip { width:100%; max-width:none; min-height:31px; border-radius:6px; padding:5px 7px; text-align:left; }
`],

  // .ts-target-empty
  [5700, `
@media (max-width: 600px) {
  .ts-target-empty { grid-template-columns: auto minmax(0,1fr); }
  .ts-target-empty .ts-btn { grid-column: 1 / -1; width: 100%; }
  .ts-target-head { align-items: start; }
  .ts-target-tools { max-width: 190px; }
  .ts-target-tools .ts-btn { min-height: 34px; }
  .ts-target-tools .ts-btn-icon { width: 34px; }
  .ts-target-scope { grid-template-columns: auto 1fr; }
  .ts-target-scope .ts-input { grid-column: 1 / -1; grid-row: 2; }
  .ts-target-badges { justify-self: end; }
}
`],

  // .ts-workbar
  [6100, `
@media (max-width: 600px) {
  .ts-workbar { gap: 5px; }
  .ts-workbar-group { gap: 4px; }
  .ts-guide-mode { width: 82px; }
  .ts-target-controls { grid-template-columns: 1fr; }
  .ts-target-message-side { grid-column:auto; grid-template-columns:1fr; gap:5px; }
  .ts-target-parts, .ts-target-surface { grid-template-columns: 1fr; }
  .ts-target-parts-label, .ts-target-surface > span { margin-bottom: -2px; }
}
`],

  // .ts-part-picker
  [6900, `
@media (max-width: 600px) {
  .ts-part-picker { grid-template-columns: 1fr; }
  .ts-part-picker-copy { padding-bottom: 0; }
  .ts-part-grid { grid-template-columns: repeat(2,minmax(0,1fr)); max-height: 190px; }
}
`],

  // .ts-editing-path
  [7300, `
.ts-editing-path { display:flex; align-items:center; gap:6px; min-width:0; margin:7px 0 0; border:1px solid color-mix(in srgb,var(--ts-accent) 30%,var(--ts-border)); border-radius:7px; background:color-mix(in srgb,var(--ts-accent-soft) 34%,transparent); }
.ts-editing-path > span { color:var(--ts-dim); font-size:8px; font-weight:800; letter-spacing:.06em; text-transform:uppercase; }
.ts-editing-path > strong { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:10px; }
.ts-editing-path > i { flex:none; color:var(--ts-dim); font-style:normal; }
.ts-part-picker { margin-top:8px; border:1px solid color-mix(in srgb,var(--ts-accent) 36%,var(--ts-border)); border-radius:8px; overflow:hidden; background:color-mix(in srgb,var(--ts-accent-soft) 24%,transparent); }
.ts-part-picker > summary { list-style:none; display:grid; grid-template-columns:minmax(0,1fr) auto auto; gap:8px; align-items:center; min-height:43px; padding:7px 9px; cursor:pointer; }
.ts-part-picker > summary::-webkit-details-marker { display:none; }
.ts-part-picker > summary > span { display:grid; min-width:0; gap:1px; }
.ts-part-picker > summary small { color:var(--ts-accent); font-size:8px; font-weight:800; letter-spacing:.06em; text-transform:uppercase; }
.ts-part-picker > summary strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-text); font-size:11px; }
.ts-part-picker > summary > b { color:var(--ts-muted); font-size:8px; font-weight:650; }
.ts-part-picker > summary > i { color:var(--ts-dim); font-size:10px; font-style:normal; transition:transform .12s ease; }
.ts-part-picker[open] > summary > i { transform:rotate(180deg); }
.ts-part-picker .ts-part-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); max-height:210px; overflow-y:auto; overflow-x:hidden; gap:5px; border-top:1px solid var(--ts-border); padding:7px; scrollbar-gutter:stable; }
.ts-part-picker .ts-part-chip { display:grid; gap:2px; min-height:40px; padding:6px 7px; text-align:left; white-space:normal; }
.ts-part-picker .ts-part-chip > span { color:var(--ts-dim); font-size:7px; font-weight:800; letter-spacing:.05em; text-transform:uppercase; }
`],

  // .ts-workbar
  [8000, `
/* Inspect controls are a fixed flex child of the editor shell now; no nested
   scroll math or negative margins means Pick / Guides cannot scroll away. */
.ts-workbar {
  position: relative;
  top: auto;
  z-index: 32;
  margin: 0;
  padding: 7px 10px;
  border-bottom: 1px solid var(--ts-border);
  background: color-mix(in srgb, var(--ts-elevated) 94%, transparent);
  box-shadow: 0 7px 16px rgba(0,0,0,.08);
}
.ts-picking-banner-sticky { margin: 0; }
/* Selected stays legible: target identity first, part is a normal disclosure. */
.ts-target-head-meta { display:flex; align-items:center; justify-content:flex-end; gap:6px; }
.ts-restore-target { min-height:26px!important; padding:3px 7px!important; font-size:8px!important; }
.ts-editing-path { margin-top:7px; padding:5px 7px; border-color:var(--ts-border); background:var(--lumiverse-fill-subtle,rgba(0,0,0,.08)); }
.ts-part-row { margin-top:7px; border:1px solid var(--ts-border); border-radius:7px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.06)); }
.ts-part-row > summary { display:grid; gap:8px; align-items:center; min-height:36px; border:0; border-radius:7px; padding:5px 8px; background:transparent; }
.ts-part-row > summary > span { display:grid; min-width:0; gap:0; }
.ts-part-row > summary small { color:var(--ts-dim); font-size:7px; font-weight:800; letter-spacing:.07em; text-transform:uppercase; }
.ts-part-row > summary strong { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-text); font-size:10px; }
.ts-part-row > summary b { color:var(--ts-dim); font-size:8px; font-weight:600; white-space:nowrap; }
.ts-part-row > summary i { color:var(--ts-accent); font-style:normal; transition:transform .12s ease; }
.ts-part-row[open] > summary { border-bottom:1px solid var(--ts-border); border-radius:7px 7px 0 0; }
.ts-part-row[open] > summary i { transform:rotate(180deg); }
.ts-part-row .ts-part-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); max-height:176px; overflow-y:auto; overflow-x:hidden; gap:5px; margin:0; border:0; border-radius:0 0 7px 7px; padding:6px; background:transparent; scrollbar-gutter:stable; }
.ts-part-row .ts-part-chip { display:grid; gap:1px; min-height:34px; padding:5px 7px; border-radius:6px; white-space:normal; }
.ts-part-row .ts-part-chip > span { color:var(--ts-dim); font-size:7px; font-weight:800; letter-spacing:.05em; text-transform:uppercase; }
`],

  // .ts-direction-range
  [8300, `
.ts-direction-range { display:grid; gap:4px; margin-top:7px; }
.ts-direction-range > div { display:grid; grid-template-columns:1fr auto 1fr; gap:8px; align-items:center; color:var(--ts-dim); font-size:8px; }
.ts-direction-range > div span:last-child { text-align:right; }
.ts-direction-range > div strong { color:var(--ts-muted); font-size:8px; font-weight:700; }
`],

  // .ts-nudge-panel
  [8500, `
.ts-nudge-panel { margin-top:9px; padding:8px; border:1px solid var(--ts-border); border-radius:7px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.06)); }
`],

  // .ts-workbar
  [8900, `
@media (max-width: 600px) {
  .ts-workbar { margin:0; padding:6px 8px; overflow-x:auto; scrollbar-width:none; }
  .ts-workbar::-webkit-scrollbar { display:none; }
}
`],

  // .ts-part-row .ts-part-grid
  [9100, `
@media (max-width: 600px) {
  .ts-part-row .ts-part-grid { grid-template-columns:1fr 1fr; max-height:160px; }
}
`],

  // .ts-target-panel
  [9400, `
/* Selected: the ladder explains ancestry; the part disclosure only answers
   "which paintable part inside this component?".  No duplicate Editing slab. */
.ts-target-panel { padding:9px; }
.ts-target-head-meta { font-size:8px; color:var(--ts-dim); }
.ts-part-row { overflow:hidden; }
.ts-part-row > summary { grid-template-columns:minmax(0,1fr) auto 14px; cursor:pointer; }
.ts-part-current { display:grid; min-width:0; gap:1px; }
.ts-part-current small { color:var(--ts-dim); font-size:7px; font-weight:800; letter-spacing:.08em; text-transform:uppercase; }
.ts-part-current strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:10px; }
.ts-part-row > summary b { border-radius:999px; padding:2px 5px; background:var(--lumiverse-fill-subtle,rgba(255,255,255,.04)); }
.ts-part-row .ts-part-chip[aria-pressed="true"] { border-color:var(--ts-accent); background:var(--ts-accent-soft); }
`],

  // .ts-observed-banner
  [12200, `
.ts-observed-banner { display:flex; align-items:center; gap:8px; margin:7px 0 9px; padding:8px 10px; border:1px dashed color-mix(in srgb,var(--ts-accent) 44%,var(--ts-border)); border-radius:8px; background:color-mix(in srgb,var(--ts-accent-soft) 48%,transparent); }
.ts-observed-banner strong { flex:none; }
.ts-observed-banner span { color:var(--ts-muted); line-height:1.4; }
`],

  // .ts-observed-note
  [12400, `
.ts-observed-note { margin:-2px 0 10px; padding:7px 8px; border-left:2px solid var(--ts-accent); color:var(--ts-muted); background:color-mix(in srgb,var(--ts-accent-soft) 38%,transparent); font-size:8px; line-height:1.45; }
`],

  // .ts-responsive-row
  [12800, `
.ts-responsive-row { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:10px; align-items:center; margin:0 0 7px; }
.ts-responsive-row > div:first-child { min-width:0; display:grid; gap:2px; }
.ts-responsive-row > div:first-child strong { font-size:10px; font-weight:700; color:var(--ts-text); }
.ts-responsive-row .ts-kicker { margin:0; font-size:7px; color:var(--ts-muted); }
.ts-responsive-switch { display:grid; grid-template-columns:1fr 1fr; gap:4px; min-width:180px; }
.ts-responsive-switch .ts-btn { min-height:28px; padding:4px 9px; font-size:8px; }
.ts-responsive-switch .ts-btn[aria-pressed="true"] { border-color:color-mix(in srgb,var(--ts-accent) 70%,var(--ts-border)); background:color-mix(in srgb,var(--ts-accent) 14%,var(--ts-elevated)); color:var(--ts-text); }
`],

  // .ts-responsive-row
  [13000, `
@media (max-width: 900px) {
  .ts-responsive-row { grid-template-columns:1fr; gap:6px; }
  .ts-responsive-switch { min-width:0; }
}
`],

  // [data-packet-id].is-arrived
  [13300, `
[data-packet-id].is-arrived { animation:ts-slot-arrive .85s ease; }
@keyframes ts-slot-arrive { 0%,100% { box-shadow:var(--lumiverse-highlight-inset,inset 0 1px rgba(255,255,255,.05)); } 25% { box-shadow:0 0 0 2px color-mix(in srgb,var(--ts-accent) 72%,transparent),0 0 26px color-mix(in srgb,var(--ts-accent) 24%,transparent); } }
`],

  // .ts-target-ladder
  [13800, `
.ts-target-ladder {
  flex-wrap: wrap;
  overflow-x: hidden;
  align-items: center;
  row-gap: 3px;
}
.ts-target-crumb {
  flex: 0 1 auto;
  min-width: 0;
  max-width: min(150px, 100%);
}
.ts-target-chevron { flex: none; }
.ts-structure-browser { margin-top: 7px; min-width: 0; }
.ts-structure-browser > summary {
  display: grid;
  grid-template-columns: minmax(0,1fr) auto auto;
  gap: 7px;
  align-items: center;
  min-height: 36px;
  border: 1px solid var(--ts-border);
  border-radius: 7px;
  padding: 6px 8px;
  background: color-mix(in srgb, var(--ts-elevated) 88%, transparent);
  cursor: pointer;
  list-style: none;
}
.ts-structure-browser > summary::-webkit-details-marker { display:none; }
.ts-structure-browser > summary > span { display:grid; gap:1px; min-width:0; }
.ts-structure-browser > summary small { color:var(--ts-dim); font-size:8px; font-weight:720; letter-spacing:.055em; text-transform:uppercase; }
.ts-structure-browser > summary strong { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-text); font-size:10px; }
.ts-structure-browser > summary > b { color:var(--ts-dim); font-size:8px; font-weight:650; white-space:nowrap; }
.ts-structure-browser > summary > i { color:var(--ts-accent); font-style:normal; transition:transform .12s ease; }
.ts-structure-browser[open] > summary > i { transform:rotate(180deg); }
.ts-structure-tree {
  display:grid;
  gap:2px;
  max-height:248px;
  min-width:0;
  overflow-x:hidden;
  overflow-y:auto;
  margin-top:5px;
  padding:5px;
  border:1px solid var(--ts-border);
  border-radius:7px;
  background:var(--lumiverse-bg-deep,#0e0b16);
  scrollbar-width:thin;
  overscroll-behavior:contain;
}
.ts-structure-node {
  appearance:none;
  position:relative;
  display:grid;
  grid-template-columns:minmax(0,1fr) auto;
  gap:7px;
  width:100%;
  min-width:0;
  min-height:27px;
  border:0;
  border-radius:5px;
  padding:4px 7px 4px calc(8px + (var(--ts-tree-depth) * 11px));
  background:transparent;
  color:var(--ts-muted);
  cursor:pointer;
  font:inherit;
  text-align:left;
}
.ts-structure-node::before {
  content:'';
  position:absolute;
  left:calc(4px + (var(--ts-tree-depth) * 11px));
  top:6px;
  bottom:6px;
  border-left:1px solid color-mix(in srgb,var(--ts-border) 78%,transparent);
}
.ts-structure-node:hover { background:var(--ts-hover); color:var(--ts-text); }
.ts-structure-node[aria-current="true"] { background:var(--ts-accent-soft); color:var(--ts-text); }
.ts-structure-node span { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:9px; }
.ts-structure-node small { color:var(--ts-dim); font-size:7px; text-transform:uppercase; white-space:nowrap; }
.ts-structure-note { margin:5px 2px 0; color:var(--ts-dim); font-size:8px; line-height:1.35; }
@media (max-width: 600px) {
  .ts-target-crumb { max-width:min(132px,100%); }
  .ts-structure-tree { max-height:210px; }
  .ts-structure-node { padding-left:calc(7px + (var(--ts-tree-depth) * 9px)); }
  .ts-structure-node::before { left:calc(3px + (var(--ts-tree-depth) * 9px)); }
}
/* Pick/Group are target modes; Guides/Smart are visualization tools. Keep
   them visually separated so Group reads as a peer of Pick, not a guide. */
.ts-workbar-primary { display:flex; align-items:center; gap:7px; min-width:0; }
.ts-workbar-mode-group,
.ts-workbar-guide-group {
  padding:3px;
  border:1px solid var(--ts-border);
  border-radius:8px;
  background:color-mix(in srgb,var(--ts-surface) 70%,transparent);
}
.ts-workbar-divider { flex:0 0 1px; width:1px; height:22px; background:var(--ts-border); opacity:.85; }
.ts-workbar-secondary.is-group-mode > * { opacity:.42; }
.ts-group-title { display:block; margin-top:2px; color:var(--ts-text); font-size:11px; }
.ts-group-builder,.ts-group-editor { display:grid; gap:10px; margin-top:8px; }
.ts-group-head { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:10px; align-items:start; }
.ts-group-head > div { display:grid; gap:2px; min-width:0; }
.ts-group-head > div > strong { color:var(--ts-text); font-size:11px; }
.ts-group-head > div > small { color:var(--ts-muted); font-size:8.5px; line-height:1.35; }
.ts-group-name { min-width:0; width:100%; border:0; padding:0; background:transparent; color:var(--ts-text); font:700 12px/1.3 inherit; outline:none; }
.ts-group-name:focus { box-shadow:0 1px 0 var(--ts-accent); }
.ts-group-drop { display:grid; place-items:center; gap:5px; min-height:88px; border:1px dashed var(--ts-border); border-radius:8px; background:var(--lumiverse-fill-subtle,rgba(255,255,255,.02)); color:var(--ts-muted); text-align:center; }
.ts-group-drop strong { color:var(--ts-accent); font-size:18px; letter-spacing:6px; }
.ts-group-drop span { font-size:9px; }
.ts-group-members { display:grid; gap:5px; }
.ts-group-member { display:grid; gap:8px; align-items:center; min-width:0; padding:7px; border:1px solid var(--ts-border); border-radius:7px; background:var(--lumiverse-fill-subtle,rgba(255,255,255,.025)); }
.ts-group-member-number { display:grid; place-items:center; width:24px; height:24px; border-radius:6px; background:var(--ts-accent-soft); color:var(--ts-text); font-size:9px; font-weight:800; }
.ts-group-member > span:nth-child(2) { display:grid; min-width:0; gap:1px; }
.ts-group-member strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-text); font-size:9.5px; }
.ts-group-member small { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-dim); font:7.5px/1.3 var(--lumiverse-font-mono,monospace); }
.ts-group-responsive { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:center; padding-top:8px; border-top:1px solid var(--ts-border); }
.ts-group-responsive > div:first-child { display:grid; gap:1px; }
.ts-group-responsive strong { color:var(--ts-text); font-size:9px; }
.ts-group-layout-modes { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px; }
.ts-group-layout-modes button { appearance:none; display:grid; gap:2px; min-width:0; border:1px solid var(--ts-border); border-radius:8px; padding:9px 8px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.08)); color:var(--ts-text); cursor:pointer; font:inherit; text-align:left; }
.ts-group-layout-modes button[aria-pressed="true"] { border-color:var(--ts-accent); background:var(--ts-accent-soft); }
.ts-group-layout-modes strong { font-size:10px; }
.ts-group-layout-modes small { color:var(--ts-muted); font-size:7.5px; line-height:1.25; }
.ts-group-siblings { display:grid; gap:8px; padding:9px; border:1px solid var(--ts-border); border-radius:8px; background:var(--lumiverse-fill-subtle,rgba(255,255,255,.02)); }
.ts-group-siblings > div:first-child { display:grid; gap:2px; }
.ts-group-siblings strong { color:var(--ts-text); font-size:9.5px; }
.ts-group-siblings small { color:var(--ts-muted); font-size:8px; line-height:1.35; }
.ts-group-members-detail { border-top:1px solid var(--ts-border); padding-top:7px; }
.ts-group-members-detail > summary { display:flex; justify-content:space-between; align-items:center; color:var(--ts-muted); cursor:pointer; font-size:9px; }
.ts-group-members-detail[open] > summary { margin-bottom:7px; }
.ts-group-list { display:grid; gap:5px; }
.ts-group-list-item { appearance:none; display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:center; width:100%; border:1px solid var(--ts-border); border-radius:8px; padding:8px 9px; background:var(--lumiverse-fill-subtle,rgba(255,255,255,.02)); color:var(--ts-text); cursor:pointer; font:inherit; text-align:left; }
.ts-group-list-item[aria-pressed="true"],.ts-group-list-item:hover { border-color:color-mix(in srgb,var(--ts-accent) 55%,var(--ts-border)); background:var(--ts-accent-soft); }
.ts-group-list-item > span:first-child { display:grid; min-width:0; gap:2px; }
.ts-group-list-item strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:9.5px; }
.ts-group-list-item small { color:var(--ts-muted); font-size:8px; }
.ts-group-empty { padding:10px; border:1px dashed var(--ts-border); border-radius:8px; color:var(--ts-muted); font-size:9px; text-align:center; }
`],

  // .ts-workbar-primary
  [14000, `
@media (max-width: 600px) {
  .ts-workbar-primary { gap:5px; }
  .ts-workbar-mode-group,.ts-workbar-guide-group { gap:3px; padding:2px; }
  .ts-workbar-divider { height:20px; }
  .ts-group-head,.ts-group-responsive { grid-template-columns:1fr; }
  .ts-group-head > .ts-btn { width:100%; }
  .ts-group-layout-modes { grid-template-columns:1fr 1fr 1fr; }
}
.ts-group-editor-tabs,
.ts-group-content-targets {
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:4px;
  padding:3px;
  border:1px solid var(--ts-border);
  border-radius:8px;
  background:color-mix(in srgb,var(--ts-surface) 72%,transparent);
}
.ts-group-editor-tabs button,
.ts-group-content-targets button {
  appearance:none;
  min-width:0;
  border:0;
  border-radius:6px;
  padding:7px 5px;
  background:transparent;
  color:var(--ts-muted);
  cursor:pointer;
  font:700 8.5px/1.2 inherit;
}
.ts-group-editor-tabs button[aria-pressed="true"],
.ts-group-content-targets button[aria-pressed="true"] {
  background:var(--ts-accent-soft);
  color:var(--ts-text);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ts-accent) 58%,transparent);
}
.ts-group-content-targets { margin-top:2px; }
.ts-group-editor > .ts-packet { margin-top:0; }
@media (max-width: 600px) {
  .ts-group-editor-tabs,
  .ts-group-content-targets {
    grid-template-columns:repeat(2,minmax(0,1fr));
  }
}
`],

  // .ts-hidden-mark
  [14500, `
.ts-hidden-mark {
  display:inline-grid !important;
  place-items:center;
  flex:none;
  width:15px;
  height:15px;
  border-radius:999px;
  background:color-mix(in srgb,#ff4d67 16%,transparent);
  color:#ff6078 !important;
  border:1px solid color-mix(in srgb,#ff6078 38%,transparent);
  font:900 10px/1 system-ui,sans-serif !important;
  font-style:normal !important;
}
.ts-target-crumb .ts-hidden-mark { margin-left:1px; }
.ts-target-hidden-badge { display:inline-flex; align-items:center; gap:4px; margin-left:7px; padding:2px 6px; border:1px solid color-mix(in srgb,#ff6078 34%,transparent); border-radius:999px; background:color-mix(in srgb,#ff6078 10%,transparent); color:#ff6c82; font-size:8px; font-weight:800; vertical-align:middle; }
.ts-target-hidden-badge i { font-style:normal; font-size:10px; line-height:1; }
`],

  // .ts-source-meta
  [15300, `
.ts-source-meta { margin-top:2px; color:var(--ts-dim); font-size:7.5px; font-weight:700; letter-spacing:.02em; }
.ts-source-actions { display:flex; flex-wrap:wrap; justify-content:flex-end; gap:6px; align-items:center; }
`],

  // .ts-source-global
  [15500, `
.ts-source-global { margin-bottom:10px; }
`],

  // .ts-source-components
  [15700, `
.ts-source-components { display:grid; gap:6px; }
.ts-source-components-head { display:flex; justify-content:space-between; align-items:center; gap:8px; color:var(--ts-muted); font-size:8px; }
.ts-source-components-head strong { color:var(--ts-text); font-size:9px; }
.ts-source-component { border:1px solid var(--ts-border); border-radius:8px; background:color-mix(in srgb,var(--ts-surface) 58%,transparent); overflow:hidden; }
.ts-source-component > summary { display:flex; justify-content:space-between; align-items:center; gap:8px; padding:8px 9px; cursor:pointer; list-style:none; }
.ts-source-component > summary::-webkit-details-marker { display:none; }
.ts-source-component > summary > span:first-child { min-width:0; display:grid; gap:2px; }
.ts-source-component > summary strong,.ts-source-component > summary small { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ts-source-component > summary strong { font-size:9px; }
.ts-source-component > summary small { color:var(--ts-muted); font-size:7.5px; }
.ts-source-summary-meta { display:flex; align-items:center; gap:6px; }
.ts-source-component[open] > summary .ts-code-fold-arrow { transform:rotate(180deg); }
.ts-source-component-body { display:grid; gap:7px; padding:0 8px 8px; border-top:1px solid var(--ts-border); }
.ts-source-enabled { display:flex; gap:7px; align-items:center; padding-top:7px; color:var(--ts-muted); font-size:8px; }
`],

  // .ts-source-tsx
  [15900, `
.ts-source-tsx { margin-top:1px; }
.ts-source-tsx .ts-code-source-component { min-height:150px; max-height:36vh; }
`],

  // .ts-source-advanced
  [16100, `
.ts-source-advanced { margin-top:8px; background:transparent; }
.ts-source-advanced-body { grid-template-columns:auto minmax(0,1fr); align-items:center; }
.ts-source-advanced-body .ts-note { margin:0; }
`],

  // .ts-responsive-row
  [16300, `
/* Flatten routine editing chrome: packet cards stay cards; scope/state are toolbars. */
.ts-responsive-row { margin-bottom:5px; padding:2px 0 6px; border:0; border-radius:0; background:transparent; }
.ts-responsive-row .ts-responsive-switch .ts-btn { min-height:28px; }
.ts-state-row { margin:0 0 9px; padding-top:6px; border-top:1px solid color-mix(in srgb,var(--ts-border) 70%,transparent); }
.ts-target-ladder { border-color:color-mix(in srgb,var(--ts-border) 70%,transparent); box-shadow:none; }
.ts-target-suggestion { background:color-mix(in srgb,var(--ts-surface) 42%,transparent); }
`],

  // .ts-source-actions
  [17000, `
@media (max-width: 440px) {
  .ts-source-actions { justify-content:flex-start; }
  .ts-source-advanced-body { grid-template-columns:1fr; }
}
`],

  // .ts-target-parts-label
  [18300, `
.ts-target-parts-label,.ts-target-surface > span { font-size:9.5px; }
.ts-target-surface-note { font-size:10.5px; }
`],

  // .ts-observed-banner strong
  [18500, `
.ts-observed-banner strong { font-size:10px; }
.ts-observed-banner span { font-size:9px; }
`],

  // .ts-group-member
  [19000, `
/* Group structural navigation: choose a nearby rung without pixel hunting,
   then add other direct children from the established shared parent. */
.ts-group-member { grid-template-columns:24px minmax(0,1fr) auto; }
.ts-group-member-main { display:grid; min-width:0; gap:5px; }
.ts-group-member-copy { display:grid; min-width:0; gap:1px; }
.ts-group-member-copy strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-text); font-size:9.5px; }
.ts-group-member-copy small { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-dim); font:7.5px/1.3 var(--lumiverse-font-mono,monospace); }
.ts-group-target-select,.ts-group-add-select { width:100%; min-width:0; min-height:29px; border:1px solid var(--ts-border); border-radius:6px; padding:4px 25px 4px 7px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.12)); color:var(--ts-text); font:9px/1.2 inherit; }
.ts-group-target-select:hover,.ts-group-add-select:hover { border-color:color-mix(in srgb,var(--ts-accent) 48%,var(--ts-border)); }
.ts-group-add-row { display:grid; grid-template-columns:auto minmax(0,1fr); gap:8px; align-items:center; padding:2px 1px 0; }
.ts-group-add-row > span { color:var(--ts-muted); font-size:9px; white-space:nowrap; }
`],

  // .ts-group-add-row
  [19200, `
@media (max-width: 720px) {
  .ts-group-add-row { grid-template-columns:1fr; gap:4px; }
}
.ts-quick-align-axis button { min-width:0; }
.ts-quick-align-context > div { gap:2px; }
.ts-quick-align-context > div > small:last-child { margin-top:2px; white-space:normal; line-height:1.35; color:var(--ts-muted); }
`],
  // Palette inspector redesign
  [20500, `
/* The inspector is a flat workspace. Target metadata is a disclosure, not a form that blocks every edit. */
.ts-shell[data-workspace-view="design"] .ts-workbar { flex-wrap:wrap; align-items:center; justify-content:flex-start; gap:4px; padding:4px 8px; box-shadow:none; backdrop-filter:none; -webkit-backdrop-filter:none; background:var(--ts-surface); overflow:visible; }
.ts-shell[data-workspace-view="design"] .ts-workbar-primary { flex:1 1 auto; width:auto; gap:3px; }
.ts-shell[data-workspace-view="design"] :is(.ts-workbar-mode-group,.ts-workbar-guide-group) { border:0; padding:0; gap:3px; background:none; }
.ts-shell[data-workspace-view="design"] .ts-workbar-divider { height:22px; margin-inline:1px; }
.ts-shell[data-workspace-view="design"] .ts-workbar .ts-btn { display:inline-flex; flex-direction:row; align-items:center; gap:4px; min-height:32px; padding:4px 5px; font-size:11px; font-weight:600; border-color:transparent; background:transparent; white-space:nowrap; }
.ts-shell[data-workspace-view="design"] .ts-workbar .ts-btn:is(:hover,[aria-pressed="true"],.ts-btn-primary) { background:var(--ts-accent-soft); color:var(--ts-text); border-color:color-mix(in srgb,var(--ts-accent) 28%,transparent); }
.ts-shell[data-workspace-view="design"] .ts-workbar .ts-btn:disabled { opacity:.35; }
.ts-shell[data-workspace-view="design"] .ts-workbar :is(.ts-btn-icon,.ts-guide-toggle,.ts-hide-toggle) { width:30px; padding:0; justify-content:center; }
.ts-shell[data-workspace-view="design"] .ts-workbar .ts-guide-mode { width:90px; min-width:0; height:32px; font-size:11px; }
.ts-shell[data-workspace-view="design"] .ts-workbar-secondary { display:flex; flex:0 0 auto; gap:2px; }
.ts-shell[data-workspace-view="design"] .ts-workbar-primary { flex-wrap:wrap; max-width:100%; }
.ts-workbar-options { flex:0 0 auto; }
.ts-shell[data-workspace-view="design"] .ts-workbar-options[aria-expanded="true"] { background:var(--ts-accent-soft); color:var(--ts-text); }
.ts-workbar-extras { display:flex; flex:1 0 100%; min-width:0; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:4px; border-top:1px solid var(--ts-border); padding-top:4px; }
.ts-workbar-extras[hidden] { display:none; }
.ts-guide-option { display:flex; align-items:center; gap:5px; font-size:11px; color:var(--ts-muted); }
.ts-shell[data-workspace-view="design"] .ts-workbar-extras .ts-workbar-secondary { display:flex; flex-wrap:wrap; }
.ts-shell[data-workspace-view="design"] .ts-workbar .ts-canvas-entry { border:1px solid color-mix(in srgb,var(--ts-accent) 38%,transparent); color:var(--ts-accent); }
.ts-shell[data-workspace-view="design"] .ts-workbar .ts-canvas-entry[aria-pressed="true"] { background:var(--ts-accent-soft); border-color:var(--ts-accent); }
.ts-selection-section { display:grid; gap:4px; margin-bottom:8px; }
.ts-element-browser,.ts-target-config { min-width:0; }
.ts-element-browser { border:1px solid var(--ts-border); border-radius:8px; background:var(--ts-surface); }
.ts-element-browser > summary,.ts-target-config > summary { list-style:none; display:grid; grid-template-columns:16px minmax(0,1fr) auto 16px; align-items:center; gap:7px; min-height:30px; padding:4px 8px; cursor:pointer; color:var(--ts-muted); }
.ts-element-browser > summary::-webkit-details-marker,.ts-target-config > summary::-webkit-details-marker { display:none; }
.ts-element-browser > summary strong,.ts-target-config > summary strong { font-size:12px; font-weight:650; color:var(--ts-text); }
.ts-element-browser > summary span,.ts-target-config > summary span { min-width:0; color:var(--ts-muted); font-size:10px; text-align:right; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ts-element-browser[open] > summary > svg:last-child,.ts-target-config[open] > summary > svg:last-child { transform:rotate(180deg); }
.ts-element-browser-body { padding:8px; border-top:1px solid var(--ts-border); }
.ts-element-browser .ts-resource-list { max-height: min(36vh,340px); }
.ts-element-browser .ts-list-item { font-size:12px; }
.ts-selection-section .ts-target-panel { padding:7px 8px 3px; border-radius:7px; background:var(--ts-elevated); box-shadow:none; }
.ts-selection-section .ts-target-head { gap:6px; align-items:start; }
.ts-selection-section .ts-target-title { white-space:normal; overflow-wrap:anywhere; line-height:1.35; font-size:14px; font-weight:680; }
.ts-selection-section .ts-target-eyebrow { font-size:10px; font-weight:600; text-transform:none; letter-spacing:0; color:var(--ts-muted); }
.ts-selection-section .ts-target-head-meta { font-size:11px; color:var(--ts-muted); }
.ts-selection-section .ts-restore-target span { display:none; }
.ts-selection-section .ts-restore-target { width:28px; justify-content:center; }
.ts-selection-section .ts-target-head-meta .ts-restore-target { padding:3px!important; }
.ts-selection-section .ts-target-surface-label { display:none; }
.ts-selection-section .ts-target-ladder { margin-top:7px; padding:2px 0; border:0; border-radius:0; background:transparent; gap:1px; }
.ts-selection-section .ts-target-crumb { min-height:28px; font-size:11px; padding:3px 4px; }
.ts-selection-section .ts-target-chevron .ts-ui-icon,.ts-selection-section .ts-target-crumb i .ts-ui-icon { width:12px; height:12px; }
.ts-selection-section .ts-target-message-side { display:grid; grid-template-columns:auto minmax(0,1fr); margin-top:5px; border:0; background:transparent; padding:0; gap:6px; }
.ts-selection-section .ts-target-message-side > span { font-size:11px; color:var(--ts-muted); font-weight:500; letter-spacing:0; text-transform:none; }
.ts-selection-section .ts-target-message-side .ts-segment { padding:2px; }
.ts-selection-section .ts-target-message-side .ts-segment button { min-height:29px; padding:3px 5px; font-size:11px; }
.ts-target-config { margin-top:4px; border-top:1px solid var(--ts-border); }
.ts-target-config > summary { padding-inline:1px; }
.ts-target-config .ts-target-controls { grid-template-columns:1fr; gap:8px; margin:8px 0; }
.ts-target-config .ts-target-surface .ts-segment button { min-height:32px; padding:4px; white-space:nowrap; font-size:11px; }
.ts-target-config .ts-part-row,.ts-target-config .ts-structure-browser { margin-top:4px; }
.ts-target-config :is(.ts-part-row,.ts-structure-browser) > summary { min-height:35px; }
.ts-target-config :is(.ts-part-row,.ts-structure-browser) > summary strong { font-size:12px; }
.ts-selection-section .ts-target-warning { font-size:11px; margin-top:4px; padding:5px 7px; }
.ts-selection-section .ts-target-details { margin-top:6px; }
.ts-selection-section .ts-target-details > summary { font-size:11px; letter-spacing:0; text-transform:none; color:var(--ts-muted); }
.ts-shell[data-workspace-view="design"] .ts-responsive-row { grid-template-columns:minmax(0,1fr) auto; gap:6px; margin:0; padding:0 0 5px; }
.ts-shell[data-workspace-view="design"] .ts-responsive-row > div:first-child strong { font-size:11px; font-weight:600; }
.ts-shell[data-workspace-view="design"] .ts-responsive-row .ts-kicker { font-size:10px; }
.ts-shell[data-workspace-view="design"] .ts-state-row { padding-top:5px; gap:3px; }
.ts-shell[data-workspace-view="design"] .ts-state-row .ts-btn { min-height:30px; font-size:11px; }
`],
]
