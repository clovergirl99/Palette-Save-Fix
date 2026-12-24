import type { StyleFragment } from './assemble'

/** Shared tokens, controls, and shell chrome. */
export const foundationStyles: readonly StyleFragment[] = [
  // [data-theme-studio-root]
  [200, `
[data-theme-studio-root] {
  --ts-surface: var(--lumiverse-bg, #1c1826);
  --ts-elevated: var(--lumiverse-bg-elevated, #231e30);
  --ts-hover: var(--lumiverse-bg-hover, #2d283a);
  --ts-border: var(--lumiverse-border, rgba(147,112,219,.18));
  --ts-text: var(--lumiverse-text, rgba(255,255,255,.9));
  --ts-muted: var(--lumiverse-text-muted, rgba(255,255,255,.62));
  --ts-dim: var(--lumiverse-text-dim, rgba(255,255,255,.4));
  --ts-accent: var(--lumiverse-primary, #9370db);
  --ts-accent-soft: var(--lumiverse-primary-015, rgba(147,112,219,.15));
  display: flex;
  flex-direction: column;
  min-height: 0;
  height: 100%;
  max-height: 100%;
  color: var(--ts-text);
  background: var(--ts-surface);
  font-family: var(--lumiverse-font-family, system-ui, sans-serif);
  font-size: calc(13px * var(--lumiverse-font-scale, 1));
  overflow: hidden;
}
[data-theme-studio-root] *, [data-theme-studio-root] *::before, [data-theme-studio-root] *::after { box-sizing: border-box; }
.ts-shell { display: flex; flex-direction: column; min-height: 0; height: 100%; overflow: hidden; }
`],

  // .ts-tabbar
  [400, `
.ts-tabbar { display: grid; grid-template-columns: repeat(3, 1fr); padding: 6px 10px 0; gap: 4px; border-bottom: 1px solid var(--ts-border); background: var(--ts-elevated); }
.ts-tab { appearance: none; border: 0; border-bottom: 2px solid transparent; background: transparent; color: var(--ts-muted); padding: 9px 6px 8px; cursor: pointer; font: inherit; font-weight: 650; }
.ts-tab:hover { color: var(--ts-text); background: var(--lumiverse-fill-subtle, rgba(0,0,0,.1)); }
.ts-tab[aria-selected="true"] { color: var(--ts-text); border-bottom-color: var(--ts-accent); }
.ts-scroll { flex: 1 1 auto; min-height: 0; overflow-x:hidden; overflow-y:auto; padding: 12px; scrollbar-width: thin; }
.ts-section { margin-bottom: 18px; }
.ts-kicker { margin: 0 0 8px; color: var(--ts-dim); font-size: 10px; font-weight: 750; letter-spacing: .1em; text-transform: uppercase; }
.ts-card { border: 1px solid var(--ts-border); border-radius: var(--lumiverse-radius, 8px); background: var(--ts-elevated); padding: 11px; box-shadow: var(--lumiverse-highlight-inset, inset 0 1px rgba(255,255,255,.05)); }
`],

  // .ts-breadcrumb
  [600, `
.ts-breadcrumb { display: flex; flex-wrap: wrap; gap: 4px; color: var(--ts-muted); font-size: 11px; margin-top: 3px; }
.ts-breadcrumb span + span::before { content: '›'; margin-right: 4px; color: var(--ts-dim); }
`],

  // .ts-chip
  [800, `
.ts-chip { display: inline-flex; align-items: center; border: 1px solid var(--ts-border); border-radius: 99px; padding: 2px 6px; color: var(--ts-muted); font-size: 9px; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; }
.ts-selector { margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--ts-border); }
.ts-context { margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--ts-border); }
`],

  // .ts-meta
  [1000, `
.ts-meta { display: flex; flex-wrap: wrap; gap: 6px 12px; color: var(--ts-muted); font-size: 11px; }
.ts-meta strong { color: var(--ts-text); font-weight: 650; }
`],

  // .ts-warning
  [1200, `
.ts-warning { margin-top: 7px; color: var(--lumiverse-warning, #f59e0b); font-size: 11px; line-height: 1.35; }
.ts-actions { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 9px; }
.ts-btn { appearance: none; display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 32px; border: 1px solid var(--ts-border); border-radius: var(--lumiverse-radius-sm, 6px); padding: 6px 10px; background: var(--lumiverse-fill-subtle, rgba(0,0,0,.12)); color: var(--ts-text); cursor: pointer; font: inherit; font-size: 12px; }
.ts-btn:hover:not(:disabled) { border-color: var(--lumiverse-border-hover, var(--ts-accent)); background: var(--ts-hover); }
.ts-btn:focus-visible { outline: 2px solid var(--ts-accent); outline-offset: 2px; }
.ts-btn-primary { background:var(--ts-accent-soft); border-color:var(--ts-accent); color:var(--ts-text); font-weight:700; box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ts-accent) 12%,transparent); }
.ts-btn-primary:hover:not(:disabled) { background:color-mix(in srgb,var(--ts-accent) 24%,var(--ts-surface)); border-color:var(--ts-accent); color:var(--ts-text); }
.ts-btn-danger { color: var(--lumiverse-danger, #ef4444); }
.ts-btn-icon { width: 32px; padding: 0; }
.ts-btn-block { width: 100%; }
.ts-btn:disabled { opacity: .42; cursor: not-allowed; }
.ts-empty { text-align: center; padding: 22px 12px; color: var(--ts-muted); line-height: 1.5; }
`],

  // .ts-segment
  [1400, `
.ts-segment { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 3px; border: 1px solid var(--ts-border); border-radius: 7px; background: var(--lumiverse-fill-subtle, rgba(0,0,0,.12)); }
.ts-segment-three { grid-template-columns: repeat(3, 1fr); }
.ts-segment button { border: 0; border-radius: 5px; padding: 7px; background: transparent; color: var(--ts-muted); font: inherit; cursor: pointer; }
.ts-segment button[aria-pressed="true"] { color: var(--ts-text); background: var(--ts-elevated); box-shadow: var(--lumiverse-shadow-sm, 0 2px 8px rgba(0,0,0,.2)); }
.ts-field { margin-top: 12px; }
.ts-label { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 6px; color: var(--ts-muted); font-size: 11px; font-weight: 650; }
.ts-color-row { display: grid; grid-template-columns: 64px minmax(0,1fr); gap: 8px; align-items: center; }
.ts-color-picker { display:grid; grid-template-columns:30px auto; gap:5px; align-items:center; min-height:34px; border:1px solid var(--ts-border); border-radius:7px; padding:2px 6px 2px 2px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.08)); color:var(--ts-muted); cursor:pointer; font-size:8px; font-weight:760; letter-spacing:.04em; text-transform:uppercase; }
.ts-color-picker:hover { border-color:color-mix(in srgb,var(--ts-accent) 55%,var(--ts-border)); color:var(--ts-text); }
.ts-color { width:30px; height:28px; padding:1px; border:0; border-radius:5px; background:transparent; cursor:pointer; }
.ts-color::-webkit-color-swatch-wrapper { padding:0; }
.ts-color::-webkit-color-swatch { border:1px solid color-mix(in srgb,var(--ts-text) 16%,transparent); border-radius:4px; }
.ts-color::-moz-color-swatch { border:1px solid color-mix(in srgb,var(--ts-text) 16%,transparent); border-radius:4px; }
.ts-range { width: 100%; }
.ts-range-row { display: grid; grid-template-columns: minmax(0,1fr) 72px; gap: 8px; align-items: center; }
.ts-check { display: flex; align-items: center; gap: 7px; margin-top: 12px; color: var(--ts-muted); font-size: 11px; }
.ts-box-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }
.ts-box-grid .ts-label { display: grid; gap: 5px; }
`],

  // .ts-warning .ts-warning-action
  [1700, `
.ts-warning .ts-warning-action { margin-left:7px; min-height:24px; padding:3px 7px; color:inherit; border-color:currentColor; }
.ts-generic-selector-suggestion code { font-size:.92em; color:var(--ts-text); }
`],

  // .ts-stop
  [2000, `
.ts-stop { display: grid; grid-template-columns: 38px 1fr 72px; gap: 7px; align-items: center; margin-top: 8px; }
.ts-stop .ts-color-picker { grid-template-columns:26px auto; min-height:32px; padding-right:5px; }
.ts-stop .ts-color { width:26px; height:26px; }
`],

  // .ts-code
  [2400, `
.ts-code { width: 100%; min-height: 260px; resize: vertical; tab-size: 2; font-family: var(--lumiverse-font-mono, monospace); font-size: 11px; line-height: 1.5; }
.ts-code[readonly] { color: var(--lumiverse-primary-text, #d2b7ff); background: var(--lumiverse-bg-deep, #0e0b16); }
`],

  // .ts-capability
  [2600, `
.ts-capability { display: grid; grid-template-columns: 1fr auto; gap: 8px; padding: 7px 0; border-bottom: 1px solid var(--ts-border); }
.ts-capability:last-child { border-bottom: 0; }
.ts-capability span:last-child { color: var(--ts-muted); font-size: 10px; text-transform: uppercase; }
.ts-note { color: var(--ts-muted); font-size: 11px; line-height: 1.45; }
.ts-utility-note { margin: 0 0 8px; color: var(--ts-muted); font-size: 10px; line-height: 1.45; }
`],

  // .ts-advanced
  [2900, `
.ts-advanced { margin-top: 11px; border-top: 1px solid var(--ts-border); }
.ts-advanced > summary { cursor: pointer; padding: 9px 0 1px; color: var(--ts-dim); font-size: 10px; font-weight: 700; }
.ts-advanced[open] > summary { color: var(--ts-muted); }
`],

  // .ts-slider-hint
  [3300, `
.ts-slider-hint { margin: 4px 0 0; font-size: 9px; }
`],

  // .ts-recent
  [3600, `
/* Color memory */
.ts-recent { display: grid; grid-template-columns: auto minmax(0,1fr); gap: 8px; align-items: center; margin-top: 6px; }
.ts-recent > span { color: var(--ts-dim); font-size: 9px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; }
`],

  // .ts-inline-fields
  [3900, `
.ts-inline-fields { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 8px; }
`],

  // .ts-segment-four
  [4100, `
.ts-segment-four { grid-template-columns: repeat(4, 1fr); }
.ts-segment-five { grid-template-columns: repeat(5, 1fr); }
.ts-segment-five button { min-width: 0; padding-inline: 3px; font-size: 9px; }
`],

  // .ts-switch
  [4400, `
.ts-switch { position: relative; display: inline-flex; width: 34px; height: 20px; cursor: pointer; }
.ts-switch input { position: absolute; opacity: 0; pointer-events: none; }
.ts-switch span { width: 100%; border: 1px solid var(--ts-border); border-radius: 99px; background: var(--lumiverse-fill-subtle, rgba(0,0,0,.18)); transition: background .12s ease, border-color .12s ease; }
.ts-switch span::after { content: ''; position: absolute; top: 3px; left: 3px; width: 14px; height: 14px; border-radius: 50%; background: var(--ts-muted); transition: transform .12s ease, background .12s ease; }
.ts-switch input:checked + span { border-color: var(--ts-accent); background: var(--ts-accent-soft); }
.ts-switch input:checked + span::after { transform: translateX(14px); background: var(--ts-accent); }
.ts-switch input:focus-visible + span { outline: 2px solid var(--ts-accent); outline-offset: 2px; }
`],

  // .ts-section-heading
  [4900, `
/* Themes → common-part jump pad. */
.ts-section-heading { display:flex; justify-content:space-between; gap:10px; align-items:flex-start; }
.ts-section-heading .ts-note { margin:3px 0 0; }
`],

  // .ts-scroll
  [5600, `
@media (max-width: 600px) {
  .ts-scroll { padding: 10px; }
}
`],

  // .ts-btn
  [5900, `
@media (max-width: 600px) {
  .ts-btn { min-height: 38px; }
  .ts-code { min-height: 180px; }
}
`],

  // .ts-range
  [8100, `
/* Range controls should unmistakably read as sliders. */
.ts-range { min-height:22px; accent-color:var(--ts-accent); cursor:ew-resize; }
`],

  // .ts-scroll
  [9300, `
.ts-scroll { overscroll-behavior:contain; touch-action:pan-y; -webkit-overflow-scrolling:touch; }
`],

  // .ts-browse-styles
  [11500, `
.ts-browse-styles { flex:none; }
`],

  // .ts-empty-inline
  [14300, `
.ts-empty-inline { border:1px dashed var(--ts-border); border-radius:8px; padding:10px; color:var(--ts-dim); font-size:9px; }
`],

  // .ts-code
  [17300, `
.ts-code { white-space:pre-wrap; overflow-wrap:anywhere; word-break:break-word; overflow-x:hidden; }
`],
  // Palette inspector redesign
  [20400, `
/* Shared icon contract. Explicit sizing also protects portals from host SVG rules. */
[data-theme-studio-root] .ts-ui-icon,[data-theme-studio-widget] .ts-ui-icon,[data-theme-studio-style-map] .ts-ui-icon { display:inline-block; width:16px; height:16px; flex:0 0 16px; vertical-align:middle; pointer-events:none; }
[data-theme-studio-root] :is(button,summary,select,input):focus-visible,[data-theme-studio-widget] :is(button,summary,select,input):focus-visible { outline:2px solid var(--ts-accent); outline-offset:2px; }
.ts-shell .ts-project-bar { padding:5px 8px; gap:5px; background:var(--ts-surface); }
.ts-shell .ts-project-select { min-height:34px; font-size:13px; }
.ts-shell .ts-project-bar .ts-btn-icon { width:34px; min-height:34px; }
.ts-shell .ts-tabbar { grid-template-columns:repeat(4,minmax(0,1fr)); gap:3px; padding:2px 8px 3px; background:var(--ts-surface); }
.ts-shell .ts-tab { display:flex; justify-content:center; align-items:center; gap:5px; min-height:36px; padding:5px 3px; border:1px solid transparent; border-radius:6px; font-size:12px; white-space:nowrap; }
.ts-shell .ts-tab[aria-selected="true"] { background:var(--ts-accent-soft); border-color:color-mix(in srgb,var(--ts-accent) 35%,transparent); color:var(--ts-text); }
.ts-shell .ts-tab svg { width:16px; height:16px; flex:none; }
.ts-shell[data-workspace-view="design"] > .ts-scroll { padding:8px 10px; }
.ts-shell[data-workspace-view="design"] .ts-kicker { letter-spacing:.025em; font-size:11px; color:var(--ts-muted); }
@media (max-width:420px) { .ts-shell .ts-tab { gap:4px; font-size:11px; } }
`],
]
