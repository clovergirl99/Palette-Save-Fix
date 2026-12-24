import type { StyleFragment } from './assemble'

/** Project operations, code, resource lists, and diagnostics. */
export const projectToolStyles: readonly StyleFragment[] = [
  // .ts-project-bar
  [300, `
.ts-project-bar { display: grid; grid-template-columns: minmax(0,1fr) auto auto; gap: 8px; padding: 10px; border-bottom: 1px solid var(--ts-border); background: var(--ts-elevated); }
.ts-project-select, .ts-input, .ts-textarea, .ts-number, .ts-search {
  width: 100%;
  min-width: 0;
  border: 1px solid var(--ts-border);
  border-radius: var(--lumiverse-radius-sm, 6px);
  background: var(--lumiverse-fill-subtle, rgba(0,0,0,.12));
  color: var(--ts-text);
  padding: 8px 9px;
  outline: none;
  font: inherit;
}
.ts-project-select:focus, .ts-input:focus, .ts-textarea:focus, .ts-number:focus, .ts-search:focus { border-color: var(--ts-accent); box-shadow: 0 0 0 2px var(--ts-accent-soft); }
`],

  // .ts-resource-tabs
  [2100, `
.ts-resource-tabs { display: grid; grid-template-columns: repeat(3,1fr); gap: 4px; margin-bottom: 8px; }
.ts-resource-tabs .ts-btn { padding-inline: 4px; font-size: 11px; }
.ts-resource-tabs .ts-btn[aria-pressed="true"] { border-color: var(--ts-accent); background: var(--ts-accent-soft); }
.ts-resource-list { max-height: 330px; overflow: auto; border: 1px solid var(--ts-border); border-radius: 7px; }
`],

  // .ts-list-item
  [2300, `
.ts-list-item { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 9px; border: 0; border-top: 1px solid var(--ts-border); background: var(--ts-elevated); color: var(--ts-text); text-align: left; font: inherit; cursor: pointer; }
.ts-list-item:hover { background: var(--ts-hover); }
.ts-list-primary { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ts-list-secondary { color: var(--ts-muted); font-size: 10px; overflow-wrap: anywhere; }
.ts-variable { display: block; padding: 9px; border-top: 1px solid var(--ts-border); background: var(--ts-elevated); }
.ts-variable code { display: block; color: var(--lumiverse-primary-text, #d2b7ff); font-size: 11px; overflow-wrap: anywhere; }
.ts-variable span { display: block; margin-top: 4px; color: var(--ts-muted); font-size: 10px; overflow-wrap: anywhere; }
.ts-code-label { display: flex; align-items: center; justify-content: space-between; margin: 0 0 6px; }
`],

  // .ts-status-ok
  [2500, `
.ts-status-ok { color: var(--lumiverse-success, #22c55e); font-size: 10px; }
.ts-status-error { color: var(--lumiverse-danger, #ef4444); font-size: 10px; }
.ts-status-muted { color: var(--ts-muted); font-size: 10px; }
.ts-project-row { display: grid; grid-template-columns: 1fr auto; gap: 8px; align-items: center; margin-top: 8px; }
`],

  // .ts-project-bar
  [5800, `
@media (max-width: 600px) {
  .ts-project-bar { padding: 8px; }
}
`],

  // .ts-resource-list
  [6000, `
@media (max-width: 600px) {
  .ts-resource-list { max-height: 42vh; }
}
`],

  // .ts-project-bar
  [9200, `
/* Only .ts-scroll scrolls.  The project bar, tabs, and inspect workbar are
   fixed flex children, which also survives Spindle drawers that have their
   own overflow contexts. */
.ts-project-bar,.ts-tabbar,.ts-workbar { flex:0 0 auto; }
`],

  // .ts-project-grid
  [15100, `
.ts-project-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }
.ts-project-card { overflow:hidden; border:1px solid var(--ts-border); border-radius:10px; background:color-mix(in srgb,var(--ts-elevated) 93%,var(--ts-surface)); transition:border-color .15s ease,background .15s ease; }
.ts-project-card:hover { border-color:color-mix(in srgb,var(--ts-accent) 34%,var(--ts-border)); }
.ts-project-card.is-active { border-color:color-mix(in srgb,var(--ts-accent) 62%,var(--ts-border)); background:color-mix(in srgb,var(--ts-accent) 6%,var(--ts-elevated)); box-shadow:inset 3px 0 0 color-mix(in srgb,var(--ts-accent) 72%,transparent); }
.ts-project-card-select { appearance:none; display:grid; grid-template-columns:auto minmax(0,1fr) auto; gap:9px; align-items:center; width:100%; border:0; padding:10px; background:transparent; color:var(--ts-text); text-align:left; cursor:pointer; font:inherit; }
.ts-project-swatches { display:flex; width:38px; height:28px; overflow:hidden; border:1px solid var(--ts-border); border-radius:7px; background:var(--ts-surface); }
.ts-project-swatches i { flex:1 1 0; min-width:6px; background:var(--swatch); }
.ts-project-card-copy { min-width:0; display:grid; gap:2px; }
.ts-project-card-copy strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:10.5px; }
.ts-project-card-copy small { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-muted); font-size:8px; }
.ts-project-card-actions { display:flex; gap:4px; padding:0 8px 8px; }
.ts-project-card-actions .ts-btn { width:27px; min-height:27px; margin:0; padding:0; font-size:9px; }
`],

  // .ts-code-fold
  [15400, `
.ts-code-fold { border:1px solid var(--ts-border); border-radius:8px; background:color-mix(in srgb,var(--ts-surface) 52%,transparent); overflow:hidden; }
.ts-code-fold > summary { list-style:none; display:flex; justify-content:space-between; align-items:center; gap:8px; min-height:39px; padding:7px 9px; cursor:pointer; }
.ts-code-fold > summary::-webkit-details-marker { display:none; }
.ts-code-fold > summary > span:first-child { min-width:0; display:grid; gap:2px; }
.ts-code-fold > summary strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-text); font-size:9px; }
.ts-code-fold > summary small { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-muted); font-size:7.5px; font-weight:600; }
.ts-code-fold-arrow { flex:none; color:var(--ts-dim); font-size:10px; font-style:normal; transition:transform .12s ease; }
.ts-code-fold[open] > summary .ts-code-fold-arrow { transform:rotate(180deg); }
.ts-code-fold-body { display:grid; gap:7px; border-top:1px solid var(--ts-border); padding:8px; }
`],

  // .ts-code-source
  [15600, `
.ts-code-source { min-height:128px; max-height:38vh; }
`],

  // .ts-code-label-tight
  [15800, `
.ts-code-label-tight { margin:0; }
.ts-code-source-component { min-height:190px; max-height:46vh; }
`],

  // .ts-code-output
  [16200, `
.ts-code-output,.ts-code-custom-section { padding-block:4px; }
.ts-code-output .ts-code-fold,.ts-code-custom-section .ts-code-fold { background:transparent; }
.ts-code-generated { min-height:190px; max-height:42vh; }
.ts-code-custom { min-height:180px; }
.ts-code-handoff { padding-top:8px; border-top:1px solid var(--ts-border); }
.ts-code-handoff .ts-code-label { align-items:flex-start; }
`],
  [20800, `
.ts-code-audit { display:grid; gap:8px; min-width:0; }
.ts-audit-heading { display:flex; justify-content:space-between; align-items:center; gap:8px; }
.ts-audit-heading strong { font-size:15px; color:var(--ts-text); }
.ts-audit-heading .ts-kicker { margin:0 0 2px; }
.ts-audit-search { display:flex; align-items:center; gap:7px; min-width:0; color:var(--ts-muted); }
.ts-audit-search .ts-search { min-height:34px; font-size:12px; }
.ts-audit-search svg,.ts-audit-title svg,.ts-audit-edit svg,.ts-audit-css svg { width:15px; height:15px; flex:none; }
.ts-audit-list { display:grid; gap:8px; min-width:0; }
.ts-audit-block { display:grid; gap:7px; padding:9px; min-width:0; background:var(--ts-elevated); border:1px solid var(--ts-border); border-radius:8px; }
.ts-audit-block[hidden],.ts-code-audit [hidden] { display:none !important; }
.ts-audit-head { display:flex; align-items:center; justify-content:space-between; gap:8px; min-width:0; width:100%; text-align:left; background:none; border:0; padding:3px 0; color:var(--ts-text); font:inherit; }
button.ts-audit-head { cursor:pointer; border-radius:4px; }
button.ts-audit-head:hover { color:var(--ts-accent); }
button.ts-audit-head:focus-visible { outline:2px solid var(--ts-accent); outline-offset:3px; }
.ts-audit-title { display:flex; align-items:center; min-width:0; gap:8px; }
.ts-audit-title > span { display:grid; min-width:0; gap:3px; }
.ts-audit-title strong { font-size:12px; overflow-wrap:anywhere; }
.ts-audit-title small { font-size:10px; color:var(--ts-muted); }
.ts-audit-title svg { color:var(--ts-accent); }
.ts-audit-edit { display:flex; align-items:center; gap:4px; flex:none; color:var(--ts-accent); font-size:11px; }
.ts-audit-selector { font-size:10px; line-height:1.5; overflow-wrap:anywhere; white-space:pre-wrap; color:var(--ts-muted); }
.ts-audit-states { display:flex; flex-wrap:wrap; gap:4px; }
.ts-audit-states .ts-btn { min-height:26px; font-size:10px; padding:3px 7px; }
.ts-audit-states .ts-btn span { color:var(--ts-muted); }
.ts-audit-css { min-width:0; border-top:1px solid var(--ts-border); }
.ts-audit-css summary { list-style:none; display:flex; align-items:center; gap:5px; padding:7px 0 0; cursor:pointer; color:var(--ts-muted); font-size:11px; }
.ts-audit-css summary::-webkit-details-marker { display:none; }
.ts-audit-css summary small { margin-left:auto; font-size:10px; }
.ts-audit-css[open] summary svg { transform:rotate(180deg); }
.ts-audit-css pre { white-space:pre-wrap; overflow-wrap:anywhere; overflow:auto; max-height:42vh; padding:8px; margin:8px 0 0; border-radius:5px; background:var(--ts-surface); color:var(--ts-text); font:10px/1.6 ui-monospace,monospace; user-select:text; }
.ts-audit-no-output { margin:0; font-size:11px; color:var(--ts-muted); }
`],
]

// History tools use the existing project header and theme workspace.
export const historyStyles: readonly StyleFragment[] = [[32000, `
.ts-shell .ts-project-bar { grid-template-columns:minmax(0,1fr) repeat(4,auto); }
.ts-theme-nav { grid-template-columns:repeat(3,minmax(0,1fr)); }
.ts-history { display:grid; gap:10px; }
.ts-history-actions { display:flex; gap:4px; }
.ts-history-list { display:grid; gap:3px; max-height:360px; overflow:auto; overscroll-behavior:contain; }
.ts-history-entry { display:flex; align-items:center; gap:7px; padding:8px 6px; border-bottom:1px solid var(--ts-border); min-width:0; }
.ts-history-entry>svg { flex:none; color:var(--ts-muted); }
.ts-history-entry>div { flex:1; min-width:0; display:grid; gap:3px; }
.ts-history-entry strong,.ts-history-entry small { overflow-wrap:anywhere; }
.ts-history-entry small { color:var(--ts-muted); font-size:10px; }
.ts-history-entry.is-future { opacity:.65; }
.ts-history-current { display:flex; align-items:center; gap:7px; padding:8px; background:var(--ts-accent-soft); border-radius:5px; color:var(--ts-text); font-weight:600; }
.ts-history-form { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:6px; }
.ts-history-form input { min-width:0; }
@media(max-width:360px) { .ts-shell .ts-project-bar .ts-btn-icon { width:30px; min-height:32px; } }
`]]
