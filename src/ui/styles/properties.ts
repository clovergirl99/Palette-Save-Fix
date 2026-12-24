import type { StyleFragment } from './assemble'

/** Packet editing, property fields, reusable styles, and specialized controls. */
export const propertyStyles: readonly StyleFragment[] = [
  // .ts-packet-head
  [1300, `
.ts-packet-head { align-items: center; justify-content: space-between; }
`],

  // .ts-corner-grid
  [1500, `
.ts-corner-grid { position:relative; display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); grid-template-areas:"tl tr" "bl br"; gap:22px 18px; margin:10px 0 12px; padding:4px; }
.ts-corner-field { position:relative; z-index:1; display:grid; gap:5px; color:var(--ts-muted); font-size:9px; }
.ts-corner-field > span { font-size:8px; font-weight:720; letter-spacing:.03em; }
.ts-corner-tl { grid-area:tl; text-align:left; }
.ts-corner-tr { grid-area:tr; text-align:right; }
.ts-corner-bl { grid-area:bl; text-align:left; }
.ts-corner-br { grid-area:br; text-align:right; }
.ts-corner-tr .ts-number,.ts-corner-br .ts-number { text-align:right; }
.ts-corner-diagram { position:absolute; left:50%; top:50%; width:34px; height:34px; translate:-50% -50%; border:1px solid color-mix(in srgb,var(--ts-accent) 46%,var(--ts-border)); border-radius:8px; background:color-mix(in srgb,var(--ts-accent-soft) 48%,transparent); box-shadow:inset 0 0 0 4px color-mix(in srgb,var(--ts-elevated) 82%,transparent); pointer-events:none; }
.ts-stop-block { margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--ts-border); }
.ts-stop-head { display:flex; align-items:center; justify-content:space-between; gap:8px; }
.ts-stop-remove { width:24px; height:24px; min-height:24px; opacity:.72; }
.ts-gradient-actions { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-top:10px; padding-top:8px; border-top:1px dashed var(--ts-border); color:var(--ts-dim); font-size:9px; }
`],

  // .ts-dimension-row
  [1900, `
.ts-dimension-row { display: grid; grid-template-columns: minmax(0,1fr); gap: 7px; align-items:center; }
.ts-dimension-row.is-fixed { grid-template-columns: 86px minmax(70px,1fr) minmax(104px,118px); }
.ts-dimension-row > :only-child { grid-column: 1 / -1; }
.ts-dimension-slider { min-width:0; }
.ts-gradient-preview { height: 72px; border: 1px solid var(--ts-border); border-radius: 7px; margin-top: 10px; }
`],

  // .ts-packet
  [2800, `
/* Packet cockpit */
.ts-packet { padding: 0; overflow: hidden; margin-bottom: 9px; }
.ts-packet-head { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 5px; align-items: stretch; padding: 0; border-bottom: 1px solid var(--ts-border); background: var(--lumiverse-fill-subtle, rgba(0,0,0,.1)); }
.ts-packet.is-collapsed .ts-packet-head { border-bottom: 0; }
.ts-packet-toggle { appearance: none; display: grid; grid-template-columns: 30px minmax(0,1fr) auto; gap: 8px; align-items: center; min-width: 0; border: 0; padding: 9px 8px 9px 10px; background: transparent; color: inherit; cursor: pointer; text-align: left; font: inherit; }
.ts-packet-toggle:hover { background: var(--ts-hover); }
.ts-packet-icon { display: grid; place-items: center; width: 30px; height: 30px; border: 1px solid var(--ts-border); border-radius: 8px; background: var(--ts-accent-soft); color: var(--ts-accent); font-size: 13px; font-weight: 750; }
.ts-packet-copy { display: grid; min-width: 0; gap: 2px; }
.ts-packet-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--ts-text); font-weight: 720; }
.ts-packet-summary { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--ts-muted); }
.ts-packet-chevron { color: var(--ts-dim); font-size: 11px; transform: rotate(0deg); transition: transform .12s ease; }
.ts-packet.is-collapsed .ts-packet-chevron { transform: rotate(-90deg); }
.ts-packet-remove { align-self: center; margin-right: 7px; width: 28px; min-height: 28px; }
.ts-packet-body { padding: 11px; }
`],

  // .ts-style-menu
  [3000, `
/* Capability picker */
.ts-style-menu { margin-top: 8px; padding: 0; overflow: hidden; }
.ts-style-group + .ts-style-group { border-top: 1px solid var(--ts-border); }
.ts-style-menu .ts-group-title { position: static; padding: 8px 10px 5px; background: transparent; }
.ts-style-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 6px; padding: 3px 9px 9px; }
.ts-style-option { appearance: none; display: grid; grid-template-columns: 30px minmax(0,1fr); gap: 8px; align-items: center; min-width: 0; min-height: 48px; border: 1px solid var(--ts-border); border-radius: 7px; padding: 7px; background: var(--lumiverse-fill-subtle, rgba(0,0,0,.08)); color: var(--ts-text); cursor: pointer; text-align: left; font: inherit; }
.ts-style-option:hover:not(:disabled) { border-color: var(--lumiverse-border-hover, var(--ts-accent)); background: var(--ts-hover); }
.ts-style-option:disabled { opacity: .38; cursor: not-allowed; }
.ts-style-icon { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 7px; background: var(--ts-accent-soft); color: var(--ts-accent); font-size: 12px; font-weight: 750; }
.ts-style-option strong, .ts-style-option small { display: block; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ts-style-option strong { font-size: 11px; white-space: nowrap; }
.ts-style-option small { margin-top: 2px; color: var(--ts-muted); font-size: 9px; line-height: 1.25; }
/* Compact sizing */
.ts-size-primary { display: grid; gap: 2px; }
`],

  // .ts-size-mode
  [3200, `
.ts-size-mode { height: 34px; }
.ts-size-slider { min-width: 0; }
.ts-value-unit { display: grid; grid-template-columns: minmax(54px,1fr) 52px; min-width: 0; border: 1px solid var(--ts-border); border-radius: var(--lumiverse-radius-sm, 6px); background: var(--lumiverse-fill-subtle, rgba(0,0,0,.12)); overflow: hidden; }
.ts-value-unit:focus-within { border-color: var(--ts-accent); box-shadow: 0 0 0 2px var(--ts-accent-soft); }
.ts-value-unit .ts-number, .ts-value-unit .ts-input { height: 32px; border: 0; border-radius: 0; padding: 6px 7px; background: transparent; box-shadow: none; }
.ts-value-unit .ts-input { border-left: 1px solid var(--ts-border); padding-inline: 5px; }
`],

  // .ts-recent-swatches
  [3700, `
.ts-recent-swatches { display: flex; gap: 5px; min-width: 0; overflow-x: auto; padding: 1px; scrollbar-width: none; }
.ts-recent-swatches::-webkit-scrollbar { display: none; }
.ts-recent-swatch { appearance: none; flex: 0 0 19px; width: 19px; height: 19px; border: 1px solid color-mix(in srgb, var(--ts-text) 22%, var(--ts-border)); border-radius: 99px; background: var(--ts-recent); box-shadow: inset 0 0 0 1px rgba(0,0,0,.12); cursor: pointer; }
.ts-recent-swatch:hover { transform: scale(1.12); }
`],

  // .ts-image-preview
  [4000, `
/* Image treatment */
.ts-image-preview { display: flex; justify-content: space-between; gap: 10px; align-items: center; border: 1px solid var(--ts-border); border-radius: 7px; padding: 8px 9px; background: linear-gradient(110deg, var(--ts-accent-soft), transparent); color: var(--ts-muted); font-size: 10px; }
.ts-image-preview strong { color: var(--ts-text); font-size: 10px; text-align: right; }
`],

  // .ts-fade-grid
  [4200, `
.ts-fade-grid { display: grid; grid-template-columns: repeat(6, minmax(0,1fr)); gap: 5px; }
.ts-fade-grid button { appearance: none; min-height: 34px; border: 1px solid var(--ts-border); border-radius: 6px; background: var(--lumiverse-fill-subtle, rgba(0,0,0,.1)); color: var(--ts-muted); cursor: pointer; font: inherit; }
.ts-fade-grid button[aria-pressed="true"] { border-color: var(--ts-accent); background: var(--ts-accent-soft); color: var(--ts-text); }
.ts-fade-grid-five { grid-template-columns: repeat(5,minmax(0,1fr)); }
.ts-mask-effects { gap:10px; }
.ts-mask-effects .ts-magic-head span { color:var(--ts-muted); font-size:8px; }
.ts-mask-modes { margin-top:0; }
.ts-mask-clear-note { display:grid; gap:3px; padding:9px 10px; border:1px solid color-mix(in srgb,var(--ts-accent) 34%,var(--ts-border)); border-radius:7px; background:color-mix(in srgb,var(--ts-accent-soft) 24%,transparent); }
.ts-mask-clear-note strong { font-size:10px; color:var(--ts-text); }
.ts-mask-clear-note span { font-size:8px; line-height:1.35; color:var(--ts-muted); }
.ts-mask-preview { display:grid; grid-template-columns:auto minmax(0,1fr); gap:9px; align-items:center; color:var(--ts-muted); font-size:8px; }
.ts-mask-preview i { display:block; min-height:54px; border:1px solid var(--ts-border); border-radius:7px; background:linear-gradient(135deg,color-mix(in srgb,var(--ts-accent) 78%,#fff),color-mix(in srgb,var(--ts-accent) 34%,#111)); box-shadow:inset 0 0 0 1px rgba(255,255,255,.03); }
.ts-mask-layer { display:grid; gap:7px; padding:9px; border:1px solid var(--ts-border); border-radius:8px; background:color-mix(in srgb,var(--ts-surface) 76%,transparent); }
.ts-mask-layer-head { display:flex; align-items:center; justify-content:space-between; gap:10px; }
.ts-mask-layer-head strong { font-size:9px; color:var(--ts-text); }
.ts-mask-layer-head .ts-check { margin:0; }
.ts-mask-layer .ts-range-field { margin-top:0; }
/* Position + layer */
.ts-position-modes { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 6px; }
.ts-position-modes button { appearance: none; display: grid; gap: 2px; min-width: 0; border: 1px solid var(--ts-border); border-radius: 7px; padding: 7px 8px; background: var(--lumiverse-fill-subtle, rgba(0,0,0,.08)); color: var(--ts-text); cursor: pointer; text-align: left; font: inherit; }
.ts-position-modes button:last-child { grid-column: 1 / -1; }
.ts-position-modes button[aria-pressed="true"] { border-color: var(--ts-accent); background: var(--ts-accent-soft); }
.ts-position-modes small { color: var(--ts-muted); font-size: 9px; }
.ts-offset-grid { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 6px; margin-top: 12px; }
.ts-offset-grid label { display: grid; gap: 4px; color: var(--ts-dim); font-size: 9px; text-transform: uppercase; }
.ts-offset-grid .ts-number { padding-inline: 5px; }
`],

  // .ts-image-move
  [4800, `
.ts-image-move { margin-top: 11px; padding-top: 10px; border-top: 1px solid var(--ts-border); }
.ts-image-move .ts-field { margin: 0; }
.ts-visibility-modes { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 6px; }
.ts-visibility-modes button { appearance:none; display:grid; gap:2px; min-width:0; border:1px solid var(--ts-border); border-radius:7px; padding:8px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.08)); color:var(--ts-text); cursor:pointer; font:inherit; text-align:left; }
.ts-visibility-modes button[aria-pressed="true"] { border-color:var(--ts-accent); background:var(--ts-accent-soft); }
.ts-visibility-modes small { color:var(--ts-muted); font-size:8px; line-height:1.25; }
.ts-visibility-modes strong { font-size:10px; }
`],

  // .ts-visibility-modes
  [6200, `
@media (max-width: 600px) {
  .ts-visibility-modes { grid-template-columns: 1fr; }
}
`],

  // .ts-style-option
  [6400, `
@media (max-width: 600px) {
  .ts-style-option { min-height: 54px; }
}
`],

  // .ts-value-unit
  [6600, `
@media (max-width: 600px) {
  .ts-value-unit { grid-template-columns: minmax(46px,1fr) 48px; }
  .ts-offset-grid { grid-template-columns: repeat(2, minmax(0,1fr)); }
}
`],

  // .ts-fade-grid
  [6800, `
@media (max-width: 600px) {
  .ts-fade-grid { grid-template-columns: repeat(3, 1fr); }
}
`],

  // .ts-override-strength
  [7400, `
.ts-override-strength { display:grid; grid-template-columns:minmax(0,1fr) 138px; gap:10px; align-items:center; margin-top:9px; border-top:1px solid var(--ts-border); padding-top:9px; }
.ts-override-strength strong,.ts-override-strength small { display:block; }
.ts-override-strength strong { font-size:10px; }
.ts-override-strength small { margin-top:2px; color:var(--ts-muted); font-size:8px; line-height:1.35; }
.ts-pattern-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px; }
.ts-pattern-grid button { appearance:none; display:grid; grid-template-columns:30px minmax(0,1fr); gap:7px; align-items:center; min-width:0; min-height:40px; border:1px solid var(--ts-border); border-radius:7px; padding:5px 6px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.08)); color:var(--ts-muted); cursor:pointer; text-align:left; font:9px/1.1 var(--lumiverse-font-family,system-ui,sans-serif); }
.ts-pattern-grid button[aria-pressed="true"] { border-color:var(--ts-accent); background:var(--ts-accent-soft); color:var(--ts-text); }
.ts-pattern-grid button > span { width:30px; height:30px; border:1px solid var(--ts-border); border-radius:6px; background-color:var(--lumiverse-bg-deep,#0e0b16); }
.ts-pattern-grid [data-pattern-chip="dots"] { background-image:radial-gradient(circle,var(--pattern-color) 0 1px,transparent 1.2px); background-size:8px 8px; }
.ts-pattern-grid [data-pattern-chip="grid"] { background-image:linear-gradient(var(--pattern-color) 1px,transparent 1px),linear-gradient(90deg,var(--pattern-color) 1px,transparent 1px); background-size:8px 8px; }
.ts-pattern-grid [data-pattern-chip="checker"] { background-image:conic-gradient(var(--pattern-color) 25%,transparent 0 50%,var(--pattern-color) 0 75%,transparent 0); background-size:10px 10px; }
.ts-pattern-grid [data-pattern-chip="diamonds"] { background-image:linear-gradient(45deg,transparent 43%,var(--pattern-color) 44% 56%,transparent 57%),linear-gradient(-45deg,transparent 43%,var(--pattern-color) 44% 56%,transparent 57%); background-size:11px 11px; }
.ts-pattern-grid [data-pattern-chip="stripes"] { background-image:repeating-linear-gradient(45deg,var(--pattern-color) 0 2px,transparent 2px 7px); }
.ts-pattern-grid [data-pattern-chip="grain"] { background-image:radial-gradient(circle at 20% 20%,var(--pattern-color) 0 1px,transparent 1.2px),radial-gradient(circle at 70% 60%,var(--pattern-color) 0 1px,transparent 1.2px); background-size:7px 7px,11px 11px; }
`],

  // .ts-override-strength
  [7700, `
@media (max-width: 600px) {
  .ts-override-strength { grid-template-columns:1fr; }
  .ts-pattern-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
}
`],

  // .ts-type-scale-row
  [8200, `
.ts-type-scale-row { display:grid; grid-template-columns:minmax(100px,1fr) minmax(112px,160px); gap:8px; align-items:center; }
.ts-type-size { max-width:none; }
`],

  // .ts-fill-frame
  [8400, `
.ts-fill-frame { margin-top:8px; }
`],

  // .ts-type-scale-row
  [9000, `
@media (max-width: 600px) {
  .ts-type-scale-row { grid-template-columns:1fr; }
}
`],

  // .ts-style-stack-head
  [10600, `
/* Read Style belongs to the style stack, not target forensics. */
.ts-style-stack-head { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px; }
.ts-style-stack-head .ts-kicker { margin:0; }
`],

  // .ts-style-stack-tools
  [12100, `
.ts-style-stack-tools { display:flex; align-items:center; gap:6px; flex-wrap:wrap; }
.ts-style-stack-tools .ts-btn svg { width:14px; height:14px; }
`],

  // .ts-packet.is-observed
  [12300, `
.ts-packet.is-observed { border-style:dashed; border-color:color-mix(in srgb,var(--ts-accent) 38%,var(--ts-border)); }
.ts-packet.is-observed .ts-packet-icon { opacity:.7; }
.ts-packet-origin { display:inline-flex; margin-left:6px; border:1px solid color-mix(in srgb,var(--ts-accent) 45%,var(--ts-border)); border-radius:999px; padding:2px 5px; color:var(--ts-accent); font-size:6px; font-weight:800; letter-spacing:.07em; text-transform:uppercase; vertical-align:middle; }
.ts-packet-origin.is-owned { color:var(--ts-text); background:var(--ts-accent-soft); }
`],

  // Inline style-map items
  [12500, `
.ts-style-map-item { appearance:none; display:grid; align-items:center; width:100%; border:1px solid var(--ts-border); background:var(--ts-elevated); color:inherit; text-align:left; cursor:pointer; font:inherit; }
.ts-style-map-item:hover { border-color:color-mix(in srgb,var(--ts-accent) 52%,var(--ts-border)); background:color-mix(in srgb,var(--ts-accent-soft) 36%,var(--ts-elevated)); }
.ts-style-map-item strong,.ts-style-map-item small { display:block; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ts-style-map-item small { color:var(--ts-muted); }
@media (max-width: 600px) {
  .ts-style-stack-head { align-items:flex-start; }
  .ts-style-stack-tools .ts-btn span { display:none; }
}
`],

  // .ts-magic-effects
  [13200, `
.ts-magic-effects { display:grid; gap:9px; margin-top:10px; padding:10px; border:1px solid color-mix(in srgb,var(--ts-accent) 32%,var(--ts-border)); border-radius:9px; background:color-mix(in srgb,var(--ts-accent-soft) 28%,var(--ts-elevated)); }
.ts-magic-head { display:flex; align-items:center; justify-content:space-between; gap:8px; }
.ts-magic-head > div { display:grid; gap:2px; }
.ts-magic-head strong { font-size:10px; }
.ts-offset-pad { --ts-offset-x:0; --ts-offset-y:0; position:relative; width:min(100%,240px); aspect-ratio:1.7/1; margin:8px auto 10px; overflow:hidden; border:1px solid var(--ts-border); border-radius:9px; background:linear-gradient(90deg,transparent calc(50% - .5px),color-mix(in srgb,var(--ts-border) 70%,transparent) 50%,transparent calc(50% + .5px)),linear-gradient(transparent calc(50% - .5px),color-mix(in srgb,var(--ts-border) 70%,transparent) 50%,transparent calc(50% + .5px)),color-mix(in srgb,var(--ts-surface) 72%,transparent); cursor:crosshair; touch-action:none; }
.ts-offset-pad::before { content:''; position:absolute; inset:10px; border:1px dashed color-mix(in srgb,var(--ts-muted) 26%,transparent); border-radius:6px; pointer-events:none; }
.ts-offset-dot { position:absolute; left:var(--ts-offset-left,50%); top:var(--ts-offset-top,50%); width:18px; height:18px; border-radius:999px; border:2px solid var(--ts-text); background:var(--ts-accent); box-shadow:0 4px 16px rgba(0,0,0,.35); transform:translate(-50%,-50%); padding:0; cursor:grab; }
.ts-offset-dot:active { cursor:grabbing; }
.ts-offset-values { display:grid; grid-template-columns:1fr 1fr auto; gap:7px; align-items:end; }
.ts-offset-values label { display:grid; gap:4px; min-width:0; color:var(--ts-muted); font-size:8px; }
.ts-offset-values .ts-btn { min-height:31px; }
`],

  // .ts-asset-corners
  [13500, `
.ts-asset-corners { display:grid; grid-template-columns:repeat(4,1fr); gap:5px; }
.ts-asset-corners button { appearance:none; min-height:30px; border:1px solid var(--ts-border); border-radius:6px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.08)); color:var(--ts-text); cursor:pointer; }
.ts-asset-corners button[aria-pressed="true"] { border-color:var(--ts-accent); background:var(--ts-accent-soft); }
`],

  // .ts-offset-pad
  [13700, `
@media (max-width: 760px) {
  .ts-offset-pad { width:100%; }
}
`],

  // .ts-save-style-menu
  [14700, `
.ts-save-style-menu { position:relative; }
.ts-save-style-menu > summary { list-style:none; cursor:pointer; user-select:none; }
.ts-save-style-menu > summary::-webkit-details-marker { display:none; }
.ts-save-style-menu[open] > summary { border-color:var(--ts-accent); background:var(--ts-accent-soft); }
.ts-save-style-popover {
  position:absolute;
  top:calc(100% + 6px);
  z-index:70;
  display:grid;
  gap:4px;
  padding:6px;
  border:1px solid var(--ts-border);
  border-radius:10px;
  background:color-mix(in srgb,var(--ts-elevated) 97%,var(--ts-surface));
  box-shadow:var(--lumiverse-shadow-lg,0 18px 50px rgba(0,0,0,.45));
}
.ts-save-style-popover button { appearance:none; display:grid; gap:2px; width:100%; border:1px solid transparent; border-radius:7px; padding:8px 9px; background:transparent; color:var(--ts-text); text-align:left; cursor:pointer; font:inherit; }
.ts-save-style-popover button:hover:not(:disabled) { border-color:var(--ts-border); background:var(--ts-hover); }
.ts-save-style-popover button:disabled { opacity:.38; cursor:not-allowed; }
.ts-save-style-popover span { color:var(--ts-muted); line-height:1.35; }
`],

  // .ts-saved-style-grid
  [14900, `
.ts-saved-style-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:9px; }
.ts-saved-style-card { display:grid; grid-template-columns:auto minmax(0,1fr); gap:9px 10px; align-items:start; border:1px solid var(--ts-border); border-radius:10px; padding:11px; background:color-mix(in srgb,var(--ts-elevated) 94%,var(--ts-surface)); }
.ts-saved-style-card:hover { border-color:color-mix(in srgb,var(--ts-accent) 34%,var(--ts-border)); }
.ts-saved-style-mark { display:grid; place-items:center; width:30px; height:30px; border:1px solid color-mix(in srgb,var(--ts-accent) 38%,var(--ts-border)); border-radius:9px; background:var(--ts-accent-soft); color:var(--ts-accent); font-size:14px; }
.ts-saved-style-copy { min-width:0; display:grid; gap:3px; }
.ts-saved-style-title { display:flex; gap:6px; align-items:center; min-width:0; }
.ts-saved-style-title strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ts-saved-style-copy > span,.ts-saved-style-copy > small { color:var(--ts-muted); line-height:1.35; }
.ts-saved-style-copy > small { color:var(--ts-dim); }
.ts-saved-style-actions { grid-column:1/-1; display:grid; grid-template-columns:minmax(0,1fr) auto auto; gap:5px; }
.ts-saved-style-actions .ts-btn { min-height:29px; }
`],

  // .ts-saved-style-grid
  [16500, `
@media (max-width: 760px) {
  .ts-saved-style-grid,.ts-project-grid { grid-template-columns:1fr; }
}
`],

  // .ts-save-style-menu > summary span
  [16800, `
@media (max-width: 440px) {
  .ts-save-style-menu > summary span { display:none; }
}
`],

  // .ts-style-stack-tools
  [17200, `
.ts-style-stack-tools { max-width:100%; }
.ts-save-style-popover { width:min(280px,calc(100vw - 28px)); }
.ts-save-style-chooser { margin:0 0 10px; overflow:hidden; border:1px solid color-mix(in srgb,var(--ts-accent) 36%,var(--ts-border)); border-radius:10px; background:color-mix(in srgb,var(--ts-elevated) 97%,var(--ts-surface)); box-shadow:0 12px 34px rgba(0,0,0,.18); }
.ts-save-style-chooser-head { display:flex; justify-content:space-between; gap:10px; align-items:start; padding:10px 10px 8px; border-bottom:1px solid var(--ts-border); }
.ts-save-style-chooser-head > div { display:grid; gap:2px; min-width:0; }
.ts-save-style-chooser-head span { color:var(--ts-muted); line-height:1.35; }
.ts-save-style-chooser-list { max-height:270px; overflow:auto; padding:7px; scrollbar-width:thin; }
.ts-save-style-group + .ts-save-style-group { margin-top:8px; padding-top:8px; border-top:1px solid color-mix(in srgb,var(--ts-border) 72%,transparent); }
.ts-save-style-group > header { display:flex; justify-content:space-between; gap:8px; align-items:center; padding:0 3px 5px; }
.ts-save-style-group > header strong { text-transform:uppercase; letter-spacing:.55px; color:var(--ts-muted); }
.ts-save-style-group > header button { appearance:none; border:0; padding:2px 3px; background:transparent; color:var(--ts-accent); cursor:pointer; font:inherit; }
.ts-save-style-check { display:grid; grid-template-columns:auto minmax(0,1fr); gap:7px; align-items:center; padding:5px 6px; border-radius:7px; cursor:pointer; min-height:38px; }
.ts-save-style-check:hover { background:var(--ts-hover); }
.ts-save-style-check input { accent-color:var(--ts-accent); }
.ts-save-style-check > span { display:grid; gap:1px; min-width:0; }
.ts-save-style-check strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ts-save-style-check small { color:var(--ts-dim); }
.ts-save-style-chooser > footer { display:grid; grid-template-columns:minmax(0,1fr) auto auto; gap:6px; align-items:center; padding:8px; border-top:1px solid var(--ts-border); }
.ts-save-style-chooser > footer > span { color:var(--ts-muted); }
.ts-saved-style-resolution { margin-top:4px; border-top:1px solid color-mix(in srgb,var(--ts-border) 65%,transparent); padding-top:4px; }
.ts-saved-style-resolution > summary { cursor:pointer; color:var(--ts-muted); }
.ts-saved-style-resolution > div { display:grid; gap:2px; padding-top:4px; color:var(--ts-dim); line-height:1.35; }
`],

  // .ts-style-stack-tools
  [17600, `
@media (max-width: 520px) {
  .ts-style-stack-tools { width:100%; }
  .ts-save-style-chooser-list { max-height:220px; }
  .ts-save-style-chooser > footer { grid-template-columns:1fr 1fr; }
  .ts-save-style-chooser > footer > span { grid-column:1/-1; }
}
`],

  // .ts-save-style-popover
  [17800, `
/* Save Style is the sole right-aligned Design header action. */
.ts-save-style-popover { left:auto; right:0; transform:none; max-width:calc(100vw - 24px); }
`],

  // .ts-style-stack-tools .ts-btn
  [18000, `
/* The cockpit had slowly accumulated 6–8px helper copy during UI-maxxing.
   Keep it compact, but restore normal-human reading sizes on the authoring
   surfaces rather than making users zoom the browser to inspect Palette. */
.ts-style-stack-tools .ts-btn { font-size:10.5px; }
.ts-save-style-popover strong { font-size:11px; }
.ts-save-style-popover span { font-size:9.5px; }
.ts-save-style-chooser-head strong { font-size:11px; }
.ts-save-style-chooser-head span { font-size:9.5px; }
.ts-save-style-group > header strong { font-size:9px; }
.ts-save-style-group > header button { font-size:8.75px; }
.ts-save-style-check strong { font-size:10px; }
.ts-save-style-check small { font-size:8.75px; }
.ts-save-style-chooser > footer > span { font-size:9px; }
`],

  // .ts-saved-style-title strong
  [18200, `
.ts-saved-style-title strong { font-size:12px; }
.ts-saved-style-copy > span,.ts-saved-style-copy > small { font-size:9.5px; }
.ts-saved-style-actions .ts-btn { font-size:10px; }
.ts-saved-style-resolution > summary { font-size:9px; }
.ts-saved-style-resolution > div { font-size:8.5px; }
`],

  // .ts-packet-summary
  [18400, `
.ts-packet-summary { font-size:10.5px; }
`],

  // .ts-save-style-popover
  [18600, `
@media (max-width: 520px) {
  .ts-save-style-popover,.ts-floating-editor .ts-save-style-popover { left:auto; right:0; transform:none; width:min(250px,calc(100vw - 18px)); }
}
`],

  // .ts-style-option.is-capability-match:not(:disabled)
  [20200, `
/* SVG replacement stays inside the native SVG box; this UI only exposes the
   target/corpus choices and does not invent a second icon layout system. */
.ts-style-option.is-capability-match:not(:disabled) {
  border-color: color-mix(in srgb,var(--ts-accent) 48%,var(--ts-border));
  background: color-mix(in srgb,var(--ts-accent-soft) 36%,var(--lumiverse-fill-subtle,transparent));
}
.ts-style-option.is-capability-match:not(:disabled) .ts-style-icon { color:var(--ts-accent); }
`],
  // Palette inspector redesign
  [20600, `
/* Property-first entry points: quiet rows, not a wall of nested cards. */
.ts-shell[data-workspace-view="design"] .ts-style-stack-head { flex-wrap:wrap; gap:6px; align-items:center; margin:0 0 4px; }
.ts-shell[data-workspace-view="design"] .ts-style-stack-head > .ts-kicker { font-size:14px; font-weight:650; letter-spacing:0; text-transform:none; color:var(--ts-text); }
.ts-shell[data-workspace-view="design"] .ts-style-stack-tools { width:auto; min-width:0; max-width:100%; gap:3px; justify-content:flex-end; }
.ts-shell[data-workspace-view="design"] .ts-style-stack-tools .ts-btn { min-height:30px; gap:4px; padding:4px 6px; border-color:transparent; font-size:11px; font-weight:600; background:transparent; }
.ts-shell[data-workspace-view="design"] .ts-style-stack-tools .ts-btn span { display:inline; }
.ts-shell[data-workspace-view="design"] .ts-card.ts-empty { padding:8px 0; margin:0 0 6px; background:none; border:0; box-shadow:none; font-size:11px; color:var(--ts-muted); text-align:left; }
.ts-quick-properties { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1px 6px; padding:3px 0; border-block:1px solid var(--ts-border); }
.ts-quick-property { appearance:none; display:grid; grid-template-columns:16px minmax(0,1fr) 14px; align-items:center; gap:7px; min-width:0; min-height:34px; padding:5px 7px; border:1px solid transparent; border-radius:6px; background:transparent; color:var(--ts-text); font:inherit; font-size:12px; cursor:pointer; text-align:left; }
.ts-quick-property > span { overflow-wrap:anywhere; }
.ts-quick-property > svg:first-child { color:var(--ts-muted); }
.ts-quick-property > svg:last-child { width:14px; height:14px; color:var(--ts-muted); }
.ts-quick-property:hover,.ts-quick-property:focus-visible { background:var(--ts-accent-soft); border-color:color-mix(in srgb,var(--ts-accent) 30%,transparent); }
.ts-properties-more { margin-top:5px; }
.ts-properties-more .ts-btn { border:0; background:transparent; color:var(--ts-muted); box-shadow:none; font-size:12px; min-height:34px; }
.ts-style-menu-compact { border:0; background:transparent; box-shadow:none; margin:0; }
.ts-style-menu-compact .ts-style-grid { grid-template-columns:minmax(0,1fr); padding:0 0 5px; gap:2px; }
.ts-style-menu-compact .ts-style-option { grid-template-columns:24px minmax(0,1fr) 16px; border:0; padding:5px 6px; gap:8px; min-height:39px; background:transparent; }
.ts-style-menu-compact .ts-style-icon { width:24px; height:24px; background:none; color:var(--ts-muted); }
.ts-style-menu-compact .ts-style-option strong { font-size:12px; font-weight:600; white-space:normal; }
.ts-style-menu-compact .ts-style-option small { font-size:10px; white-space:normal; }
.ts-style-menu-compact .ts-group-title { font-size:11px; color:var(--ts-muted); padding:7px 6px; }
.ts-shell[data-workspace-view="design"] .ts-packet { border-radius:8px; box-shadow:none; }
.ts-shell[data-workspace-view="design"] .ts-packet-icon { width:26px; height:26px; border:0; background:none; color:var(--ts-muted); }
.ts-shell[data-workspace-view="design"] .ts-packet-title { font-size:13px; font-weight:650; }
.ts-shell[data-workspace-view="design"] .ts-packet-summary { font-size:11px; color:var(--ts-muted); }
.ts-shell[data-workspace-view="design"] .ts-packet-body .ts-label { font-size:11px; letter-spacing:0; text-transform:none; }
.ts-shell[data-workspace-view="design"] .ts-packet-body :is(.ts-input,.ts-number) { font-size:12px; }
/* Search filters the existing list in place, without replacing the editor DOM. */
.ts-property-search { display:grid; grid-template-columns:16px minmax(0,1fr); align-items:center; gap:6px; padding:5px 6px 8px; color:var(--ts-muted); }
.ts-property-search .ts-input { min-width:0; font-size:12px; height:34px; }
.ts-style-menu-compact [hidden] { display:none!important; }
.ts-property-no-results { padding:8px; }

`],
  [30000, `
.ts-inspector-views { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:3px; padding:3px; margin:8px 0; border:1px solid var(--ts-border); background:var(--ts-surface); border-radius:8px; }
.ts-inspector-views button { display:flex; align-items:center; justify-content:center; gap:6px; min-height:34px; border:1px solid transparent; border-radius:5px; background:transparent; color:var(--ts-muted); font:inherit; font-size:12px; font-weight:600; cursor:pointer; }
.ts-inspector-views button[aria-pressed="true"] { background:var(--ts-accent-soft); color:var(--ts-text); border-color:var(--ts-accent); }
.ts-inspector-views button:hover:not([aria-pressed="true"]) { background:var(--ts-hover); color:var(--ts-text); }
.ts-inspector-views button:focus-visible { outline:1px solid var(--ts-accent); outline-offset:1px; }
/* Matching labeled segmented groups, beneath the compact property header. */
.ts-property-context.has-views { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); align-items:end; gap:8px; }
.ts-view-context { display:grid; gap:3px; min-width:0; }
.ts-context-title { font-size:10px; font-weight:600; color:var(--ts-muted); line-height:1.2; }
.ts-shell[data-workspace-view="design"] .ts-property-context.has-views .ts-responsive-row { grid-template-columns:minmax(0,1fr); padding:0; gap:3px; }
.ts-property-context.has-views :is(.ts-inspector-views,.ts-responsive-switch) { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); margin:0; min-width:0; padding:2px; gap:2px; border:1px solid var(--ts-border); background:var(--ts-surface); border-radius:7px; }
.ts-property-context.has-views :is(.ts-inspector-views button,.ts-responsive-switch .ts-btn) { min-width:0; min-height:25px; font-size:11px; padding:3px 2px; line-height:1.2; border:1px solid transparent; border-radius:5px; background:transparent; color:var(--ts-muted); font-weight:600; white-space:nowrap; }
.ts-property-context.has-views :is(.ts-inspector-views button,.ts-responsive-switch .ts-btn)[aria-pressed="true"] { background:var(--ts-accent-soft); color:var(--ts-text); border-color:var(--ts-accent); }
.ts-property-context.has-views .ts-inspector-views button svg { display:none; }
.ts-shell[data-workspace-view="design"] .ts-style-stack-tools .ts-save-style-menu > summary span { display:inline; }
.ts-shell[data-workspace-view="design"] .ts-style-stack-tools :is(.ts-save-style-menu > summary,.ts-read-base) { min-height:27px; border-color:var(--ts-border); padding:4px 8px; }
.ts-shell[data-workspace-view="design"] .ts-style-stack-tools .ts-read-base { white-space:nowrap; }
.ts-observed-banner .ts-clear-source { justify-self:start; min-height:25px; font-size:11px; }
.ts-direct-inspector { display:grid; gap:4px; margin:8px 0; min-width:0; }
.ts-direct-inspector [hidden] { display:none!important; }
.ts-direct-head { display:flex; gap:6px; align-items:center; justify-content:space-between; color:var(--ts-muted); }
.ts-computed-search { flex:1; display:flex; align-items:center; gap:5px; min-width:0; }
.ts-computed-search svg { flex:none; width:14px; }
.ts-computed-search .ts-input { min-width:0; width:100%; height:30px; font-size:11px; }
.ts-direct-head .ts-btn { flex:none; display:flex; gap:5px; min-height:30px; padding:4px 7px; font-size:11px; }
.ts-direct-head .ts-btn[aria-pressed="true"] { background:var(--ts-accent-soft); color:var(--ts-accent); border-color:var(--ts-accent); }
.ts-computed-note { margin:2px 0 5px; }
.ts-direct-group { min-width:0; border-top:1px solid var(--ts-border); padding:0; }
.ts-direct-group > summary { cursor:pointer; list-style:none; display:flex; align-items:center; gap:8px; min-height:29px; padding:4px 2px; font-size:11px; color:var(--ts-text); }
.ts-direct-group > summary::-webkit-details-marker { display:none; }
.ts-direct-group > summary > span { margin-left:auto; color:var(--ts-muted); font-size:10px; }
.ts-direct-group > summary > svg:last-child { color:var(--ts-muted); width:14px; transition:transform .15s; transform:rotate(-90deg); }
.ts-direct-group[open] > summary > svg:last-child { transform:rotate(0deg); }
.ts-direct-row { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.1fr) 24px; gap:4px; align-items:center; min-width:0; min-height:32px; padding:1px 2px; border-bottom:1px solid color-mix(in srgb,var(--ts-border) 55%,transparent); }
.ts-direct-row:hover { background:var(--ts-hover); }
.ts-direct-label { min-width:0; color:var(--ts-muted); font:11px/1.25 ui-monospace,SFMono-Regular,Consolas,monospace; cursor:default; overflow-wrap:anywhere; }
.ts-direct-label small { display:block; font:9px/1.2 var(--lumiverse-font-family,system-ui); color:var(--ts-dim); margin-top:2px; }
.ts-direct-row.is-local .ts-direct-label small { color:var(--ts-accent); }
.ts-direct-value { min-width:0; }
.ts-direct-value.has-swatch { display:grid; grid-template-columns:21px minmax(0,1fr); gap:3px; }
.ts-direct-swatch { appearance:none; padding:2px; width:21px; height:21px; min-width:0; align-self:center; background:repeating-conic-gradient(var(--ts-hover) 0% 25%,var(--ts-surface) 0% 50%) 50% / 8px 8px; border:1px solid var(--ts-border); border-radius:4px; cursor:pointer; }
.ts-direct-swatch::-webkit-color-swatch-wrapper { padding:0; }
.ts-direct-swatch::-webkit-color-swatch { border:0; border-radius:2px; opacity:var(--ts-swatch-alpha,1); }
.ts-direct-swatch::-moz-color-swatch { border:0; border-radius:2px; opacity:var(--ts-swatch-alpha,1); }
.ts-direct-source > span { min-width:0; overflow:hidden; text-overflow:ellipsis; }
.ts-direct-input { appearance:none; display:block; width:100%; min-width:0; max-width:100%; height:27px; padding:3px 4px; border:1px solid transparent; border-radius:3px; color:var(--ts-text); background:transparent; font:11px/1.3 ui-monospace,SFMono-Regular,Consolas,monospace; text-overflow:ellipsis; box-sizing:border-box; }
select.ts-direct-input { appearance:auto; }
.ts-direct-input:hover,.ts-direct-input:focus { border-color:var(--ts-border); background:var(--ts-surface); }
.ts-direct-input:focus-visible { outline:1px solid var(--ts-accent); }
.ts-direct-input[aria-invalid="true"] { border-color:#e28585; }
.ts-direct-row.is-local .ts-direct-input { color:var(--ts-accent); }
.ts-direct-source { cursor:pointer; display:flex; align-items:center; justify-content:space-between; overflow:hidden; white-space:nowrap; text-align:left; }
.ts-direct-source svg { flex:none; width:14px; color:var(--ts-muted); }
.ts-direct-reset { display:grid; place-items:center; border:0; background:transparent; color:var(--ts-accent); width:24px; height:27px; border-radius:4px; cursor:pointer; }
.ts-direct-reset:hover:not(:disabled) { background:var(--ts-accent-soft); }
.ts-direct-reset:disabled { visibility:hidden; }
.ts-direct-error { color:#e28585; }
`],
  [30100, `
.ts-edited-target { min-width:0; border:1px solid var(--ts-border); border-radius:8px; background:var(--ts-elevated); padding:6px 9px; }
.ts-edited-target-main { display:grid; grid-template-columns:16px minmax(0,1fr) 16px; gap:8px; align-items:center; width:100%; padding:3px 0; border:0; background:none; color:var(--ts-text); font:inherit; text-align:left; cursor:pointer; }
.ts-edited-target-main:hover { color:var(--ts-accent); }
.ts-edited-target-main > svg:first-child { color:var(--ts-accent); }
.ts-edited-target-main strong,.ts-edited-target-main small { display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ts-edited-target-main strong { font-size:12px; }
.ts-edited-target-main small { font-size:10px; color:var(--ts-muted); margin-top:2px; }
.ts-edited-target-locations { display:flex; flex-wrap:wrap; gap:4px; padding:4px 0 0 24px; }
.ts-edited-target-locations button { border:1px solid var(--ts-border); background:var(--ts-surface); color:var(--ts-muted); border-radius:5px; font:inherit; font-size:10px; line-height:1.3; padding:4px 6px; cursor:pointer; }
.ts-edited-target-locations button:hover { border-color:var(--ts-accent); color:var(--ts-accent); }
.ts-edited-empty { color:var(--ts-muted); font-size:11px; margin:6px 0; }
.ts-style-map-disclosure { flex:0 0 auto; min-width:0; margin:4px 9px; border:1px solid var(--ts-border); border-radius:8px; background:var(--ts-surface); }
.ts-style-map-disclosure > summary { list-style:none; display:grid; grid-template-columns:16px minmax(0,1fr) auto 16px; align-items:center; gap:6px; min-height:30px; padding:4px 8px; cursor:pointer; color:var(--ts-muted); }
.ts-style-map-disclosure > summary::-webkit-details-marker { display:none; }
.ts-style-map-disclosure > summary strong { font-size:12px; font-weight:650; color:var(--ts-text); }
.ts-style-map-disclosure > summary span { font-size:10px; white-space:nowrap; }
.ts-style-map-disclosure[open] > summary > svg:last-child { transform:rotate(180deg); }
.ts-style-map-inline-body { display:grid; gap:6px; padding:7px; border-top:1px solid var(--ts-border); min-width:0; }
.ts-map-tabs { margin:0; }
.ts-map-tabs button { min-height:26px; font-size:11px; }
.ts-map-search-row { display:flex; gap:5px; align-items:center; min-width:0; }
.ts-map-search-row .ts-search { flex:1; width:0; min-width:0; min-height:28px; }
.ts-map-search-row [hidden] { display:none!important; }
.ts-map-status { font-size:10px; color:var(--ts-muted); }
.ts-style-map-inline-list { display:grid; gap:5px; min-height:0; max-height:min(240px,26dvh); overflow-y:auto; overscroll-behavior:contain; scrollbar-width:thin; }
.ts-style-map-inline-list .ts-style-map-item { grid-template-columns:minmax(0,1fr) 16px; gap:6px; min-height:0; margin:4px 0 0; padding:6px 8px; border-radius:7px; }
.ts-style-map-inline-list .ts-style-map-item > span { min-width:0; }
.ts-style-map-inline-list .ts-style-map-item > span:last-child { color:var(--ts-muted); }
.ts-style-map-inline-list .ts-style-map-item strong { font-size:12px; }
.ts-style-map-inline-list .ts-style-map-item small { font-size:10px; }
.ts-style-map-inline-list .ts-style-map-group + .ts-style-map-group { margin-top:6px; }
.ts-style-map-inline-list .ts-style-map-group .ts-group-title { font-size:10px; padding:4px 6px; }
.ts-source-inspection { margin:6px 0; }
`],

  [99000, `
.ts-background-assets { display:grid; gap:7px; margin-top:8px; min-width:0; }
.ts-bg-asset-current { display:flex; align-items:center; gap:8px; min-width:0; padding:6px; border:1px solid var(--ts-border); border-radius:7px; }
.ts-bg-asset-current img { width:56px; height:40px; object-fit:cover; border-radius:4px; }
.ts-bg-asset-current strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:11px; }
.ts-bg-asset-actions { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; }
.ts-bg-asset-actions .ts-btn { font-size:10px; justify-content:center; }
.ts-bg-asset-browser { border:1px solid var(--ts-border); border-radius:7px; padding:6px; }
.ts-bg-asset-browser summary { display:flex; align-items:center; justify-content:space-between; cursor:pointer; font-size:11px; }
.ts-bg-gallery-tools { display:flex; gap:5px; margin:7px 0; align-items:center; }
.ts-bg-gallery-tools .ts-search { flex:1; min-width:0; width:0; }
.ts-bg-gallery-scroll { max-height:220px; overflow-y:auto; overscroll-behavior:contain; scrollbar-width:thin; }
.ts-bg-asset-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:5px; }
.ts-bg-asset-tile { display:grid; gap:4px; min-width:0; padding:4px; border:1px solid var(--ts-border); border-radius:6px; background:var(--ts-elevated); color:var(--ts-text); text-align:left; cursor:pointer; }
.ts-bg-asset-tile:hover { border-color:var(--ts-accent); }
.ts-bg-asset-tile img { width:100%; aspect-ratio:4/3; object-fit:cover; border-radius:3px; }
.ts-bg-asset-tile span { font-size:10px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ts-bg-asset-tile[hidden],.ts-background-assets [hidden] { display:none!important; }
`],
]
