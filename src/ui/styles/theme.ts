import type { StyleFragment } from './assemble'

/** Boost, global theme controls, fonts, and Quick Looks. */
export const themeStyles: readonly StyleFragment[] = [
  // .ts-boost-role-meta
  [1100, `
.ts-boost-role-meta { margin-top:8px; padding-top:8px; border-top:1px solid var(--ts-border); }
`],

  // .ts-primary-size
  [3100, `
.ts-primary-size { margin-top: 10px; }
.ts-primary-dimension { display: grid; grid-template-columns: minmax(0,1fr); gap: 7px; align-items: center; }
.ts-primary-dimension.is-fixed { grid-template-columns: 86px minmax(70px,1fr) minmax(104px,118px); }
`],

  // .ts-font-strip
  [3800, `
/* Typography */
.ts-font-strip { display: flex; gap: 6px; min-width: 0; }
.ts-font-sample { appearance: none; flex: 0 0 74px; display: grid; place-items: center; gap: 2px; min-height: 54px; border: 1px solid var(--ts-border); border-radius: 7px; padding: 5px; background: var(--lumiverse-fill-subtle, rgba(0,0,0,.08)); color: var(--ts-text); cursor: pointer; font: inherit; }
.ts-font-sample:hover { background: var(--ts-hover); }
.ts-font-sample[aria-pressed="true"] { border-color: var(--ts-accent); background: var(--ts-accent-soft); }
.ts-font-sample span { font-size: 18px; line-height: 1; }
.ts-font-sample small { width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--ts-muted); font-size: 8px; text-align: center; }
.ts-font-select { margin-top: 7px; }
`],

  // .ts-boost-heading
  [4300, `
/* Boost is a set of independent app-wide layers */
.ts-boost-card + .ts-boost-card { margin-top: 8px; }
.ts-boost-card { padding: 10px; }
`],


  // .ts-font-strip
  [4700, `
/* Typeface rails are intentionally scrollbarless and dimension-stable in Chromium. */
.ts-font-strip { overflow-x: auto; overflow-y: hidden; padding: 2px 1px 5px; scrollbar-width: none; -ms-overflow-style: none; overscroll-behavior-inline: contain; }
.ts-font-strip::-webkit-scrollbar { display: none; width: 0; height: 0; }
`],

  // .ts-quick-parts
  [5000, `
.ts-quick-parts { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; margin-top:8px; }
.ts-quick-part { appearance:none; display:grid; grid-template-columns:30px minmax(0,1fr); grid-template-rows:auto auto; gap:1px 8px; align-items:center; min-width:0; border:1px solid var(--ts-border); border-radius:8px; padding:8px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.08)); color:var(--ts-text); cursor:pointer; text-align:left; font:inherit; }
.ts-quick-part:hover { border-color:var(--lumiverse-border-hover,var(--ts-accent)); background:var(--ts-hover); }
.ts-quick-part > span { grid-row:1 / 3; display:grid; place-items:center; width:30px; height:30px; border-radius:7px; background:var(--ts-accent-soft); color:var(--ts-accent); font-weight:750; }
.ts-quick-part strong { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:10px; }
.ts-quick-part small { color:var(--ts-dim); font-size:8px; }
`],

  // .ts-font-browser
  [5300, `
/* Font browser: stable box, explicit expand/collapse, no mystery hover scrollbar. */
.ts-font-browser { margin-top:2px; }
.ts-font-browser > summary { display:grid; grid-template-columns:34px minmax(0,1fr) auto auto; gap:8px; align-items:center; min-height:46px; border:1px solid var(--ts-border); border-radius:8px; padding:6px 8px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.08)); cursor:pointer; list-style:none; }
.ts-font-browser > summary::-webkit-details-marker { display:none; }
.ts-font-current-aa { display:grid; place-items:center; width:34px; height:32px; border-radius:7px; background:var(--ts-accent-soft); color:var(--ts-text); font-size:18px; line-height:1; }
.ts-font-browser > summary strong { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:10px; }
.ts-font-browser > summary small { color:var(--ts-dim); font-size:8px; white-space:nowrap; }
.ts-font-browser > summary i { color:var(--ts-accent); font-style:normal; transition:transform .12s ease; }
.ts-font-browser[open] > summary i { transform:rotate(180deg); }
.ts-font-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:5px; max-height:248px; overflow:auto; margin-top:6px; padding:5px; border:1px solid var(--ts-border); border-radius:8px; background:var(--lumiverse-bg-deep,#0e0b16); scrollbar-gutter:stable; }
.ts-font-grid .ts-font-sample { width:100%; min-width:0; min-height:46px; padding:4px; }
.ts-font-grid .ts-font-sample span { font-size:16px; }
.ts-font-grid .ts-font-sample small { font-size:7px; }
`],

  // .ts-quick-parts
  [6300, `
@media (max-width: 600px) {
  .ts-quick-parts { grid-template-columns: 1fr 1fr; }
}
`],

  // .ts-primary-dimension.is-fixed
  [6500, `
@media (max-width: 600px) {
  .ts-primary-dimension.is-fixed, .ts-dimension-row.is-fixed { grid-template-columns: 80px minmax(64px,1fr) minmax(96px,108px); gap: 6px; }
}
`],

  // .ts-font-sample
  [6700, `
@media (max-width: 600px) {
  .ts-font-sample { flex-basis: 82px; min-height: 58px; }
}
`],

  // .ts-font-grid
  [7000, `
@media (max-width: 600px) {
  .ts-font-grid { grid-template-columns: repeat(3,minmax(0,1fr)); max-height: 220px; }
  .ts-font-grid .ts-font-sample { min-height: 44px; flex-basis:auto; }
}
`],

  // .ts-boost-card
  [9500, `
/* Boost range safety: the control itself stays buttery, but expensive app-wide
   theme application is deferred until the interaction settles. */
.ts-boost-card { position:relative; }
.ts-boost-release-hint { display:none; position:sticky; bottom:5px; width:max-content; margin:8px 0 0 auto; border:1px solid var(--ts-border); border-radius:999px; padding:3px 7px; background:color-mix(in srgb,var(--ts-elevated) 92%,transparent); color:var(--ts-muted); font-size:8px; box-shadow:0 4px 14px rgba(0,0,0,.2); }
.ts-boost-card.is-adjusting .ts-boost-release-hint { display:block; }
.ts-boost-card.is-adjusting .ts-range { filter:brightness(1.08); }
`],

  // .ts-quick-builder
  [9900, `
.ts-quick-builder { margin:8px 0 11px; border:1px solid color-mix(in srgb,var(--ts-quick-accent,var(--ts-accent)) 38%,var(--ts-border)); border-radius:10px; padding:9px; background:linear-gradient(145deg,color-mix(in srgb,var(--ts-quick-accent,var(--ts-accent)) 8%,var(--ts-elevated)),var(--ts-elevated)); }
.ts-quick-builder-head { display:flex; align-items:flex-start; justify-content:space-between; gap:8px; margin-bottom:8px; }
.ts-quick-builder-head > div { display:grid; gap:2px; min-width:0; }
.ts-quick-builder-head strong { font-size:10px; }
.ts-quick-builder-head span:not(.ts-chip) { color:var(--ts-muted); font-size:8px; line-height:1.35; }
.ts-quick-builder-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:7px; }
.ts-quick-builder-grid > label { min-width:0; }
.ts-quick-builder-grid > label > span { display:block; margin-bottom:4px; color:var(--ts-muted); font-size:8px; font-weight:700; }
.ts-quick-intensity { margin-top:8px; }
`],

  // .ts-boost-protect
  [10100, `
.ts-boost-protect { align-items:flex-start; margin-top:8px; }
.ts-boost-protect > span { display:grid; gap:1px; }
.ts-boost-protect strong { font-size:9px; }
.ts-boost-protect small { color:var(--ts-muted); font-size:8px; font-weight:400; line-height:1.35; }
`],

  // .ts-quick-builder-grid
  [10300, `
@media (max-width: 600px) {
  .ts-quick-builder-grid { grid-template-columns:1fr; }
}
.ts-font-grid,.ts-part-grid { touch-action:pan-y; overscroll-behavior:contain; -webkit-overflow-scrolling:touch; scrollbar-width:none; }
.ts-font-grid::-webkit-scrollbar,.ts-part-grid::-webkit-scrollbar { display:none; width:0; height:0; }
.ts-boost-subsection { margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--ts-border); }
.ts-boost-subsection:first-of-type { border-top: 0; padding-top: 0; }
.ts-boost-subhead { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 10px; align-items: center; margin-bottom: 8px; }
.ts-boost-subhead strong, .ts-boost-subhead small { display: block; }
.ts-boost-subhead strong { font-size: 11px; }
.ts-boost-subhead small { margin-top: 2px; color: var(--ts-muted); font-size: 9px; }
.ts-boost-subsection > .ts-field + .ts-field { margin-top: 8px; }
`],

  // .ts-boost-actions-top
  [10700, `
/* Boost's project-wide actions stay next to Boost instead of below every
   enabled layer. */
`],

  // .ts-boost-actions-top
  [10900, `
@media (max-width: 600px) {
}
`],


  // .ts-native-asset
  [12700, `
/* Native ctx.theme authoring bridge */
.ts-native-asset { display:grid; grid-template-columns:48px minmax(0,1fr) auto; gap:9px; align-items:center; padding:9px; border-top:1px solid var(--ts-border); background:var(--ts-elevated); }
.ts-native-asset:first-child { border-top:0; }
.ts-native-asset-preview { display:grid; place-items:center; width:48px; height:48px; overflow:hidden; border:1px solid var(--ts-border); border-radius:7px; background:var(--lumiverse-fill-subtle,rgba(255,255,255,.04)); color:var(--ts-muted); }
.ts-native-asset-preview img { width:100%; height:100%; object-fit:cover; }
.ts-native-asset-copy { display:grid; min-width:0; gap:2px; }
.ts-native-asset-copy strong, .ts-native-asset-copy span, .ts-native-asset-copy code { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ts-native-asset-copy strong { color:var(--ts-text); font-size:11px; }
.ts-native-asset-copy span { color:var(--ts-muted); font-size:9px; }
.ts-native-asset-copy code { color:var(--lumiverse-primary-text,#d2b7ff); font-size:9px; }
.ts-native-asset-actions { display:flex; gap:4px; }
.ts-native-status { margin-top:8px; border:1px solid var(--ts-border); border-left:2px solid var(--ts-accent); border-radius:7px; padding:8px 9px; background:var(--ts-accent-soft); color:var(--ts-text); font-size:10px; line-height:1.45; }
@media (max-width: 520px) {
  .ts-native-asset { grid-template-columns:42px minmax(0,1fr); }
  .ts-native-asset-preview { width:42px; height:42px; }
  .ts-native-asset-actions { grid-column:2; justify-content:flex-end; }
}
`],

  // .ts-theme-stash .ts-section-heading
  [15000, `
.ts-theme-stash .ts-section-heading { align-items:center; margin-bottom:9px; }
.ts-theme-stash .ts-section-heading .ts-kicker { margin-bottom:3px; }
.ts-theme-stash .ts-section-heading .ts-note { max-width:560px; }
`],

  // .ts-native-handoff-actions
  [15200, `
.ts-native-handoff-actions { display:flex; flex-wrap:wrap; align-items:stretch; gap:6px; }
.ts-native-handoff-actions .ts-btn { flex:1 1 150px; min-width:0; }
.ts-theme-source { padding-bottom:5px; border-bottom:1px solid var(--ts-border); }
.ts-theme-source-head { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:start; gap:10px; margin-bottom:9px; }
.ts-theme-source-title { min-width:0; display:grid; gap:2px; }
.ts-theme-source-title .ts-kicker { margin:0 0 1px; }
.ts-theme-source-title > strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:11px; }
.ts-theme-source-title > small { color:var(--ts-muted); font-size:8px; }
`],

  // .ts-theme-source-note
  [16000, `
.ts-theme-source-note { margin:8px 1px 0; }
`],

  // .ts-boost-card:has(.ts-switch input:not(:checked))
  [16400, `
/* Collapsed Boost should read like three switches, not three empty forms. */
`],

  // .ts-theme-stash .ts-section-heading
  [16700, `
@media (max-width: 760px) {
  .ts-theme-stash .ts-section-heading { align-items:flex-start; }
  .ts-native-handoff-actions .ts-btn { flex-basis:calc(50% - 4px); }
}
@media (max-width: 440px) {
  .ts-native-handoff-actions .ts-btn { flex-basis:100%; }
}
`],

  // .ts-theme-source-head
  [16900, `
@media (max-width: 440px) {
  .ts-theme-source-head { grid-template-columns:1fr; }
}
`],

  // .ts-quick-palette-fold
  [17100, `
.ts-quick-palette-fold { margin:8px 0 10px; border:1px solid var(--ts-border); border-radius:9px; background:color-mix(in srgb,var(--ts-elevated) 92%,var(--ts-surface)); overflow:hidden; }
.ts-quick-palette-fold > summary { display:flex; justify-content:space-between; align-items:center; gap:10px; padding:8px 10px; cursor:pointer; list-style:none; }
.ts-quick-palette-fold > summary::-webkit-details-marker { display:none; }
.ts-quick-palette-fold > summary > div { display:flex; align-items:center; justify-content:space-between; gap:10px; min-width:0; flex:1; }
.ts-quick-palette-fold > summary strong { font-size:10px; }
.ts-quick-palette-fold > summary span { display:flex; align-items:center; gap:4px; color:var(--ts-muted); font-size:8px; }
.ts-quick-palette-fold > summary i { width:10px; height:10px; border-radius:50%; background:var(--swatch); border:1px solid var(--ts-border); }
.ts-quick-palette-fold > summary b { color:var(--ts-dim); font-size:10px; transition:transform .15s ease; }
.ts-quick-palette-fold[open] > summary b { transform:rotate(180deg); }
.ts-quick-palette-fold-body { padding:0 8px 8px; }
.ts-quick-palette-fold-body .ts-quick-builder { margin:0; border:0; background:transparent; box-shadow:none; padding:8px 2px 2px; }
.ts-quick-palette-fold-body .ts-quick-builder-head { display:none; }
`],


  // .ts-boost-summary
  [17700, `
@media (max-width: 520px) {
}
`],

  // .ts-boost-world-card
  [18800, `
/* Backdrop belongs to the Boost world; Typography remains standalone. */
/* The compact-off treatment applies to the genuinely standalone card only;
   one disabled Boost sub-layer must not collapse its enabled sibling. */
`],

  // .ts-quick-revert
  [20000, `
.ts-quick-revert {
  border-color:color-mix(in srgb,var(--ts-accent) 48%,var(--ts-border));
  background:color-mix(in srgb,var(--ts-accent-soft) 58%,transparent);
  color:var(--ts-text);
}
`],
  [22000, `
/* Theme workspace: dedicated views and independent appearance layers. */
.ts-theme-workspace { min-width:0; }
.ts-theme-nav { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:3px; padding:3px; margin:8px 12px 0; flex:0 0 auto; background:var(--ts-elevated); border:1px solid var(--ts-border); border-radius:9px; }
.ts-theme-nav button { appearance:none; display:flex; align-items:center; justify-content:center; gap:5px; min-width:0; min-height:36px; padding:5px 3px; border:1px solid transparent; border-radius:6px; background:transparent; color:var(--ts-muted); font:inherit; font-size:11px; font-weight:650; cursor:pointer; }
.ts-theme-nav button[aria-pressed="true"] { color:var(--ts-text); border-color:var(--ts-border); background:var(--ts-surface); }
.ts-theme-nav button:hover { color:var(--ts-text); }
.ts-theme-heading { display:flex; justify-content:space-between; align-items:center; gap:8px; margin:0 0 12px; }
.ts-theme-heading h2 { margin:0; font-size:17px; line-height:1.25; font-weight:700; letter-spacing:-.02em; }
.ts-theme-heading p { margin:3px 0 0; color:var(--ts-muted); font-size:11px; }
.ts-appearance-status { display:flex; align-items:center; gap:6px; font-size:11px; color:var(--ts-muted); white-space:nowrap; }
.ts-appearance-status i { width:7px; height:7px; border-radius:50%; background:var(--ts-dim); }
.ts-appearance-status[data-active="true"] i { background:var(--ts-accent); }
.ts-appearance-preview { display:grid; gap:7px; padding:10px; border:1px solid var(--ts-border); border-radius:9px; margin-bottom:12px; background:var(--ts-elevated); }
.ts-appearance-preview > span { color:var(--ts-muted); font-size:10px; }
.ts-appearance-samples { display:flex; height:42px; gap:3px; }
.ts-appearance-samples i { flex:1; min-width:0; background:var(--sample); border:1px solid color-mix(in srgb,var(--ts-text) 12%,transparent); border-radius:5px; }
.ts-appearance-layers { display:grid; gap:7px; }
.ts-appearance .ts-appearance-layer { padding:8px; border-radius:9px; box-shadow:none; }
.ts-appearance-layer[data-expanded="true"] { border-color:color-mix(in srgb,var(--ts-accent) 44%,var(--ts-border)); }
.ts-appearance-layer-head { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:9px; }
.ts-appearance-select { appearance:none; display:grid; grid-template-columns:34px minmax(0,1fr) auto; align-items:center; text-align:left; gap:8px; min-width:0; border:0; border-radius:6px; padding:0; background:transparent; color:var(--ts-text); font:inherit; cursor:pointer; }
.ts-appearance-select:disabled { cursor:default; }
.ts-appearance-select[aria-expanded="true"] > svg { transform:rotate(180deg); color:var(--ts-accent); }
.ts-appearance-select:focus-visible { outline:2px solid var(--ts-accent); outline-offset:2px; }
.ts-appearance-editor { margin-top:10px; }
.ts-appearance-editor-head { display:flex; align-items:center; justify-content:space-between; gap:8px; }
.ts-appearance-editor-head strong { display:flex; align-items:center; gap:7px; font-size:13px; }
.ts-appearance-editor-head strong svg { color:var(--ts-accent); }
.ts-appearance-icon { display:grid; place-items:center; width:34px; height:34px; border-radius:8px; color:var(--ts-muted); background:var(--ts-surface); }
.ts-appearance-layer[data-enabled="true"] .ts-appearance-icon { color:var(--ts-accent); background:var(--ts-accent-soft); }
.ts-appearance-layer-head strong,.ts-appearance-layer-head small { display:block; }
.ts-appearance-layer-head strong { font-size:13px; line-height:1.25; }
.ts-appearance-layer-head small { margin-top:3px; font-size:11px; color:var(--ts-muted); line-height:1.3; }
.ts-appearance-layer-head .ts-switch { width:38px; height:22px; }
.ts-appearance-layer-head .ts-switch span::after { width:16px; height:16px; }
.ts-appearance-layer-head .ts-switch input:checked + span::after { transform:translateX(16px); }
.ts-appearance-body { margin-top:12px; padding-top:12px; border-top:1px solid var(--ts-border); min-width:0; }
.ts-appearance-body .ts-note { font-size:11px; line-height:1.45; }
.ts-appearance-body .ts-label { font-size:11px; }
.ts-appearance-body .ts-field + .ts-field { margin-top:12px; }
.ts-appearance-body .ts-boost-subhead strong { font-size:12px; }
.ts-appearance-body .ts-boost-subhead small { font-size:10px; }
.ts-appearance-actions { display:flex; flex-wrap:wrap; gap:6px; margin-top:14px; }
.ts-appearance-actions .ts-btn { flex:1 1 auto; min-height:36px; padding:6px 8px; font-size:11px; }
.ts-appearance-actions svg { width:14px; height:14px; }
.ts-appearance-footnote { margin:10px 0; font-size:11px; color:var(--ts-muted); line-height:1.5; }
.ts-theme-workspace .ts-project-grid { grid-template-columns:minmax(0,1fr); }
.ts-theme-workspace .ts-project-card { display:flex; align-items:center; min-width:0; }
.ts-theme-workspace .ts-project-card-select { flex:1; min-width:0; }
.ts-theme-workspace .ts-project-card-copy strong { font-size:12px; }
.ts-theme-workspace .ts-project-card-copy small { font-size:10px; }
.ts-theme-workspace .ts-project-card-actions { flex:none; padding:6px; }
.ts-theme-workspace .ts-project-card-actions .ts-btn { min-height:32px; width:30px; }
@media(max-width:360px) { .ts-theme-nav button { gap:3px; font-size:10px; } .ts-theme-nav button svg { width:13px; height:13px; } .ts-appearance-layer-head { gap:7px; } .ts-appearance-select { grid-template-columns:30px minmax(0,1fr) auto; gap:6px; } .ts-appearance-icon { width:30px; height:30px; } .ts-theme-workspace .ts-project-card { flex-wrap:wrap; } }
`],
]
