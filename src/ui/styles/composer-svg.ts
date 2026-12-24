import type { StyleFragment } from './assemble'

/** Composer workshop, SVG wardrobe, and icon editing. */
export const composerSvgStyles: readonly StyleFragment[] = [
  // .ts-composer-workshop
  [14200, `
.ts-composer-workshop { display:grid; margin:0 0 18px; border:1px solid color-mix(in srgb,var(--ts-accent) 34%,var(--ts-border)); border-radius:12px; background:linear-gradient(135deg,color-mix(in srgb,var(--ts-accent-soft) 52%,var(--ts-elevated)),var(--ts-elevated)); overflow:hidden; }
.ts-composer-workshop-copy { display:flex; justify-content:space-between; gap:12px; min-width:0; }
.ts-composer-workshop-copy > div { min-width:0; }
.ts-composer-workshop-copy strong { display:block; }
.ts-composer-workshop-copy span:not(.ts-chip) { display:block; color:var(--ts-muted); }
.ts-composer-workshop-preview { align-self:start; display:grid; border:1px solid color-mix(in srgb,var(--ts-accent) 30%,var(--ts-border)); border-radius:10px; background:color-mix(in srgb,var(--ts-surface) 86%,black 14%); box-shadow:inset 0 1px 0 color-mix(in srgb,var(--ts-text) 5%,transparent); }
.ts-composer-workshop-toolbar i { border:1px solid color-mix(in srgb,var(--ts-accent) 30%,var(--ts-border)); background:color-mix(in srgb,var(--ts-accent-soft) 40%,transparent); }
.ts-composer-workshop-input { display:grid; align-items:center; }
.ts-composer-workshop-input b,.ts-composer-workshop-input em { display:block; border:1px solid color-mix(in srgb,var(--ts-accent) 40%,var(--ts-border)); background:color-mix(in srgb,var(--ts-accent-soft) 58%,transparent); }
.ts-composer-workshop-input em { background:color-mix(in srgb,var(--ts-accent) 30%,transparent); }
.ts-composer-workshop-input span { display:block; border:1px solid var(--ts-border); background:color-mix(in srgb,var(--ts-text) 5%,transparent); }
.ts-composer-workshop-groups { display:grid; }
.ts-composer-workshop-groups > section { display:grid; }
.ts-composer-workshop-groups header { display:flex; justify-content:space-between; gap:10px; }
.ts-composer-workshop-groups header span { color:var(--ts-dim); }
.ts-composer-workshop-groups > section > div { display:grid; }
.ts-composer-workshop-groups button { appearance:none; display:grid; min-width:0; border:1px solid var(--ts-border); background:var(--lumiverse-fill-subtle,rgba(0,0,0,.06)); color:var(--ts-text); cursor:pointer; text-align:left; font:inherit; gap:10px; }
.ts-composer-workshop-groups button:hover:not(:disabled) { border-color:color-mix(in srgb,var(--ts-accent) 56%,var(--ts-border)); background:var(--ts-accent-soft); }
.ts-composer-workshop-groups button:disabled { opacity:.38; cursor:default; }
@media (max-width: 820px) {
  .ts-composer-workshop-copy,.ts-composer-workshop-preview,.ts-composer-workshop-groups { grid-row:auto; }
}
.ts-composer-workshop {
  grid-template-columns:1fr;
}
.ts-composer-workshop-copy { grid-column:1; align-items:center; }
.ts-composer-workshop-copy .ts-kicker { margin:0 0 3px; font-size:9px; letter-spacing:.1em; }
.ts-composer-workshop-copy strong { line-height:1.12; }
.ts-composer-workshop-copy span:not(.ts-chip) { max-width:720px; line-height:1.48; }
.ts-composer-workshop-groups header { align-items:center; }
.ts-composer-workshop-groups header span { font-size:9px; line-height:1.3; }
.ts-composer-workshop-groups button span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-weight:730; }
.ts-composer-workshop-groups button small { color:var(--ts-dim); white-space:nowrap; }
.ts-composer-workshop-groups button[aria-pressed="true"] {
  border-color:color-mix(in srgb,var(--ts-accent) 76%,var(--ts-border));
  background:var(--ts-accent-soft);
  box-shadow:inset 3px 0 0 var(--ts-accent);
}
.ts-composer-workshop-groups button[aria-pressed="true"] small { color:var(--ts-accent); }
.ts-composer-workshop-preview,
.ts-composer-workshop-sidecar {
  min-width:0;
}
.ts-composer-workshop-toolbar i { width:31px; height:29px; border-radius:7px; }
.ts-composer-workshop-input b,.ts-composer-workshop-input em { width:38px; height:38px; border-radius:10px; }
.ts-composer-workshop-input em { width:40px; border-radius:999px; }
.ts-composer-workshop-input span { height:38px; border-radius:10px; }
.ts-composer-workshop-sidecar {
  display:grid;
  grid-template-rows:auto minmax(0,1fr);
  border:1px solid color-mix(in srgb,var(--ts-accent) 34%,var(--ts-border));
  border-radius:11px;
  background:color-mix(in srgb,var(--ts-panel) 96%,black 4%);
  overflow:hidden;
}
.ts-composer-sidecar-head {
  display:grid;
  grid-template-columns:auto minmax(0,1fr) auto;
  gap:10px;
  align-items:center;
  padding:10px 11px;
  border-bottom:1px solid var(--ts-border);
  background:color-mix(in srgb,var(--ts-elevated) 88%,transparent);
}
.ts-composer-sidecar-head > div { min-width:0; }
.ts-composer-sidecar-head .ts-kicker { display:block; margin:0 0 2px; font-size:8px; }
.ts-composer-sidecar-head strong { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px; }
.ts-composer-sidecar-head small { display:block; margin-top:2px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-dim); font-size:9px; }
.ts-composer-sidecar-head > .ts-btn:last-child { min-height:31px; padding:6px 9px; font-size:9px; }
.ts-composer-sidecar-scroll { min-height:0; overflow:auto; scrollbar-gutter:stable; }
.ts-composer-sidecar-scroll .ts-section { margin:0; padding:0; border:0; background:transparent; }
.ts-composer-sidecar-scroll .ts-style-stack-head { position:sticky; top:-11px; z-index:5; margin:-11px -11px 9px; padding:10px 11px 8px; border-bottom:1px solid var(--ts-border); background:color-mix(in srgb,var(--ts-panel) 96%,transparent); backdrop-filter:blur(12px); }
.ts-composer-sidecar-scroll .ts-style-stack-head .ts-kicker { font-size:9px; }
.ts-composer-sidecar-scroll .ts-card { margin-bottom:9px; }
.ts-composer-sidecar-scroll .ts-packet-title strong { font-size:12px; }
.ts-composer-sidecar-scroll .ts-label { font-size:10px; }
.ts-composer-sidecar-scroll .ts-note,.ts-composer-sidecar-scroll .ts-utility-note { font-size:9.5px; line-height:1.45; }
.ts-composer-sidecar-scroll .ts-btn { min-height:31px; font-size:9.5px; }
.ts-icon-family-grid { display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:6px; }
.ts-icon-family-grid button { appearance:none; display:grid; justify-items:center; gap:5px; min-height:61px; border:1px solid var(--ts-border); border-radius:8px; padding:7px 5px; background:var(--lumiverse-fill-subtle,rgba(255,255,255,.03)); color:var(--ts-muted); cursor:pointer; font:inherit; }
.ts-icon-family-grid button:hover { border-color:color-mix(in srgb,var(--ts-accent) 50%,var(--ts-border)); color:var(--ts-text); }
.ts-icon-family-grid button[aria-pressed="true"] { border-color:var(--ts-accent); background:var(--ts-accent-soft); color:var(--ts-text); }
.ts-icon-family-grid button strong { font-size:8.5px; line-height:1.1; text-align:center; }
.ts-icon-family-sample { display:grid; place-items:center; width:26px; height:26px; border:1px solid currentColor; font-size:12px; }
.ts-icon-family-native { border-radius:7px; }
.ts-icon-family-manga { border-radius:0; box-shadow:3px 3px 0 currentColor; }
.ts-icon-family-editorial { border-width:0 0 1px; }
.ts-icon-family-journal { border-radius:10px 4px 9px 5px; transform:rotate(-2deg); }
.ts-icon-family-visual-novel { clip-path:polygon(12% 0,100% 0,100% 78%,82% 100%,0 100%,0 18%); }
/* Preview anatomy highlights teach the vocabulary without opening DevTools. */
.ts-composer-workshop-preview[data-active-composer-role="input.shell"] { box-shadow:inset 0 0 0 2px var(--ts-accent); }
.ts-composer-workshop-preview[data-active-composer-role="input.actionbar"] .ts-composer-workshop-toolbar,
.ts-composer-workshop-preview[data-active-composer-role="input.actionbar.controls"] .ts-composer-workshop-toolbar {
  outline:2px solid var(--ts-accent);
  outline-offset:4px;
  border-radius:7px;
}
.ts-composer-workshop-preview[data-active-composer-role="input.field"] .ts-composer-workshop-input,
.ts-composer-workshop-preview[data-active-composer-role="input.textarea"] .ts-composer-workshop-input span,
.ts-composer-workshop-preview[data-active-composer-role="input.placeholder"] .ts-composer-workshop-input span {
  outline:2px solid var(--ts-accent);
  outline-offset:3px;
}
.ts-composer-workshop-preview[data-active-composer-role="input.attach"] .ts-composer-workshop-input b { outline:2px solid var(--ts-accent); outline-offset:3px; }
.ts-composer-workshop-preview[data-active-composer-role="input.send"] .ts-composer-workshop-input em,
.ts-composer-workshop-preview[data-active-composer-role="input.send.controls"] .ts-composer-workshop-input em {
  outline:2px solid var(--ts-accent);
  outline-offset:3px;
}
@media (max-width: 900px) {
  .ts-icon-family-grid { grid-template-columns:repeat(3,minmax(0,1fr)); }
}
@media (max-width: 760px) {
  .ts-composer-workshop.is-editing .ts-composer-workshop-copy,
  .ts-composer-workshop.is-editing .ts-composer-workshop-groups {
    display:none;
  }
  .ts-composer-sidecar-head { grid-template-columns:auto minmax(0,1fr) auto; }
  .ts-composer-sidecar-head > .ts-btn:last-child { padding:5px 7px; font-size:8px; }
}
@media (max-width: 520px) {
  .ts-icon-family-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
}
.ts-composer-workshop-main { align-items:start; }
.ts-composer-workshop-preview { position:relative; cursor:pointer; }
.ts-composer-workshop-toolbar { display:flex; flex-wrap:wrap; }
.ts-composer-workshop-toolbar > button { appearance:none; position:relative; display:grid; place-items:center; padding:0; border:1px solid color-mix(in srgb,var(--ts-accent) 30%,var(--ts-border)); background:color-mix(in srgb,var(--ts-accent-soft) 40%,transparent); color:var(--ts-text); cursor:pointer; }
.ts-composer-workshop-toolbar > button:hover,.ts-composer-workshop-toolbar > button[aria-pressed="true"] { border-color:var(--ts-accent); background:var(--ts-accent-soft); box-shadow:0 0 0 2px color-mix(in srgb,var(--ts-accent) 12%,transparent); }
.ts-composer-workshop-toolbar > button i { display:block; border:1.5px solid currentColor; border-radius:3px; transform:rotate(3deg); }
.ts-composer-workshop-toolbar > button:nth-child(3n+2) i { border-radius:999px; transform:none; }
.ts-composer-workshop-toolbar > button:nth-child(4n) i { border-width:0 0 1.5px; border-radius:0; }
.ts-composer-workshop-toolbar > button span { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }
.ts-composer-workshop-input button { appearance:none; border:1px solid color-mix(in srgb,var(--ts-accent) 40%,var(--ts-border)); background:color-mix(in srgb,var(--ts-accent-soft) 45%,transparent); color:var(--ts-muted); cursor:pointer; }
.ts-composer-workshop-input button:hover { border-color:var(--ts-accent); color:var(--ts-text); box-shadow:0 0 0 2px color-mix(in srgb,var(--ts-accent) 12%,transparent); }
.ts-composer-mock-attach { display:grid; place-items:center; }
.ts-composer-mock-attach i { width:12px; height:18px; border:1.5px solid currentColor; border-radius:7px; transform:rotate(35deg); }
.ts-composer-mock-text { min-width:0; border-radius:10px; text-align:left; padding:0 13px; }
.ts-composer-mock-text span { display:block; height:auto; border:0; border-radius:0; background:transparent; color:var(--ts-dim); font-size:11px; }
.ts-composer-mock-send { border-radius:999px; display:grid; place-items:center; }
.ts-composer-mock-send > i { display:block; width:15px; height:15px; border:1.5px solid currentColor; clip-path:polygon(0 0,100% 50%,0 100%,24% 50%); background:currentColor; }
.ts-composer-preview-hint { display:block; margin-top:2px; color:var(--ts-dim); text-align:right; }
.ts-composer-workshop-preview[data-active-composer-role="input.attach"] .ts-composer-mock-attach,
.ts-composer-workshop-preview[data-active-composer-role="input.textarea"] .ts-composer-mock-text,
.ts-composer-workshop-preview[data-active-composer-role="input.send"] .ts-composer-mock-send,
.ts-composer-workshop-preview[data-active-composer-role="input.send.controls"] .ts-composer-mock-send > i {
  outline:2px solid var(--ts-accent);
  outline-offset:3px;
}
.ts-composer-action-picker { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:5px; }
.ts-composer-action-picker button { appearance:none; display:flex; justify-content:space-between; gap:5px; min-width:0; border:1px solid var(--ts-border); border-radius:7px; padding:6px 7px; background:var(--lumiverse-fill-subtle,rgba(255,255,255,.03)); color:var(--ts-muted); cursor:pointer; font:inherit; }
.ts-composer-action-picker button:hover,.ts-composer-action-picker button[aria-pressed="true"] { border-color:var(--ts-accent); background:var(--ts-accent-soft); color:var(--ts-text); }
.ts-composer-action-picker button span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:9px; }
.ts-composer-action-picker button i { color:var(--ts-accent); font-size:7px; font-style:normal; text-transform:uppercase; }
.ts-composer-icon-current { display:grid; grid-template-columns:34px minmax(0,1fr) auto; gap:9px; align-items:center; margin:8px 0 12px; border:1px solid color-mix(in srgb,var(--ts-accent) 28%,var(--ts-border)); border-radius:9px; padding:8px; background:color-mix(in srgb,var(--ts-accent-soft) 24%,transparent); }
.ts-composer-icon-current > span:first-child,.ts-saved-svg-item button > span { display:block; width:28px; height:28px; background:currentColor; -webkit-mask-image:var(--ts-composer-svg); mask-image:var(--ts-composer-svg); -webkit-mask-repeat:no-repeat; mask-repeat:no-repeat; -webkit-mask-position:center; mask-position:center; -webkit-mask-size:contain; mask-size:contain; }
.ts-composer-icon-current > div { min-width:0; }
.ts-composer-icon-current strong,.ts-composer-icon-current small { display:block; }
.ts-composer-icon-current strong { font-size:10px; }
.ts-composer-icon-current small { margin-top:2px; color:var(--ts-dim); font-size:8.5px; }
.ts-saved-svg-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:6px; }
.ts-saved-svg-item { position:relative; min-width:0; }
.ts-saved-svg-item > button:first-child { appearance:none; width:100%; min-height:74px; display:grid; justify-items:center; align-content:center; gap:5px; border:1px solid var(--ts-border); border-radius:8px; padding:8px 20px 7px 7px; background:var(--lumiverse-fill-subtle,rgba(255,255,255,.03)); color:var(--ts-muted); cursor:pointer; font:inherit; }
.ts-saved-svg-item > button:first-child:hover { border-color:var(--ts-accent); background:var(--ts-accent-soft); color:var(--ts-text); }
.ts-saved-svg-item strong { max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:8.5px; }
.ts-saved-svg-delete { appearance:none; position:absolute; top:4px; right:4px; display:grid; place-items:center; width:18px; height:18px; border:0; border-radius:5px; background:transparent; color:var(--ts-dim); cursor:pointer; }
.ts-saved-svg-delete:hover { background:color-mix(in srgb,var(--lumiverse-danger,#f66) 16%,transparent); color:var(--lumiverse-danger,#f66); }
`],

  // .ts-svg-save-fields
  [14400, `
.ts-svg-save-fields { display:grid; gap:7px; margin-top:8px; }
.ts-svg-source { min-height:94px; resize:vertical; font-family:var(--lumiverse-font-mono,monospace); font-size:9px; line-height:1.4; }
.ts-svg-save-status { color:var(--ts-muted); font-size:9px; align-self:center; }
@media (max-width: 980px) {
  .ts-composer-workshop-main { grid-template-columns:1fr; }
}
@media (max-width: 620px) {
  .ts-composer-workshop-groups > section > div,.ts-saved-svg-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .ts-composer-action-picker { display:flex; overflow-x:auto; padding-bottom:4px; scrollbar-gutter:stable; }
  .ts-composer-action-picker button { flex:0 0 auto; min-width:96px; }
}
.ts-composer-sidecar-actions{ display:flex; align-items:center; gap:8px; margin-left:auto; }
.ts-composer-sidecar-actions .ts-btn{ white-space:nowrap; }
@media (max-width: 760px) {
  .ts-composer-sidecar-actions{ gap:6px; }
  .ts-composer-sidecar-actions .ts-btn{ padding-inline:10px; }
}
.ts-composer-workshop { gap:10px; padding:12px; min-height:0; }
.ts-composer-workshop-copy { min-height:44px; }
.ts-composer-workshop-copy strong { font-size:17px; }
.ts-composer-workshop-copy span:not(.ts-chip) { margin-top:4px; font-size:10px; }
.ts-composer-workshop-main {
  display:grid;
  grid-template-columns:minmax(210px,255px) minmax(0,1fr);
  grid-template-rows:auto auto;
  gap:10px 12px;
  min-height:0;
}
.ts-composer-workshop-groups {
  grid-column:1;
  grid-row:1;
  max-height:168px;
  overflow:auto;
  scrollbar-gutter:stable;
  align-content:start;
  gap:8px;
  padding:0 5px 0 0;
}
.ts-composer-workshop-groups > section { gap:4px; }
.ts-composer-workshop-groups header { position:sticky; top:0; z-index:2; padding:2px 0; background:color-mix(in srgb,var(--ts-elevated) 96%,transparent); }
.ts-composer-workshop-groups header strong { font-size:9.5px; }
.ts-composer-workshop-groups header span { display:none; }
.ts-composer-workshop-groups > section > div { grid-template-columns:1fr; gap:3px; }
.ts-composer-workshop-groups button { min-height:30px; padding:5px 7px; border-radius:7px; }
.ts-composer-workshop-groups button span { font-size:9.5px; }
.ts-composer-workshop-groups button small { font-size:8px; }
.ts-composer-workshop-preview {
  grid-column:2;
  grid-row:1;
  min-height:168px;
  max-height:168px;
  align-self:stretch;
  align-content:center;
  padding:12px 14px;
  gap:9px;
}
.ts-composer-workshop-toolbar { gap:5px; }
.ts-composer-workshop-toolbar > button { width:29px; height:28px; border-radius:6px; }
.ts-composer-workshop-toolbar > button i { width:12px; height:12px; }
.ts-composer-workshop-toolbar > button i.has-svg {
  border:0;
  border-radius:0;
  transform:none;
  background:currentColor;
  -webkit-mask-image:var(--ts-composer-svg);
  mask-image:var(--ts-composer-svg);
  -webkit-mask-repeat:no-repeat;
  mask-repeat:no-repeat;
  -webkit-mask-position:center;
  mask-position:center;
  -webkit-mask-size:contain;
  mask-size:contain;
}
.ts-composer-workshop-input { grid-template-columns:34px minmax(0,1fr) 36px; gap:6px; }
.ts-composer-mock-attach,.ts-composer-mock-text { height:34px; }
.ts-composer-mock-attach { width:34px; border-radius:8px; }
.ts-composer-mock-send { width:36px; height:36px; }
.ts-composer-preview-hint { font-size:8.5px; }
.ts-composer-workshop-sidecar {
  grid-column:1 / -1;
  grid-row:2;
  min-height:540px;
  max-height:760px;
}
.ts-composer-sidecar-scroll { padding:10px 12px 14px; }
@media (max-width: 760px) {
  .ts-composer-workshop-main { grid-template-columns:1fr; grid-template-rows:auto auto auto; }
  .ts-composer-workshop-groups { grid-column:1; grid-row:1; max-height:148px; }
  .ts-composer-workshop-preview { grid-column:1; grid-row:2; min-height:126px; max-height:126px; }
  .ts-composer-workshop-sidecar { grid-column:1; grid-row:3; min-height:520px; }
  .ts-composer-workshop.is-editing .ts-composer-workshop-groups { display:block; }
}
`],

  // .ts-composer-workshop-groups button
  [14600, `
.ts-composer-workshop-groups button { position:relative; grid-template-columns:minmax(0,1fr) auto; align-items:center; }
.ts-composer-workshop-groups button > span { grid-column:1; }
.ts-composer-workshop-groups button > small { grid-column:1; }
.ts-composer-workshop-groups button > .ts-hidden-mark { grid-column:2; grid-row:1 / span 2; }
.ts-composer-mock-text > span[data-composer-mock-role="input.placeholder"] { display:flex; align-items:center; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
`],

  // .ts-composer-mock-text > span[data-composer-mock-role="input.placeholder"]
  [19300, `
.ts-composer-mock-text > span[data-composer-mock-role="input.placeholder"] { padding:0; color:inherit; font:inherit; }
.ts-composer-mock-send-shell { display:grid; place-items:center; justify-self:center; align-self:center; width:36px; height:36px; box-sizing:border-box; }
.ts-composer-mock-send-shell .ts-composer-mock-send { max-width:100%; max-height:100%; }
.ts-composer-workshop-preview[data-active-composer-role="input.send.shell"] .ts-composer-mock-send-shell,
.ts-composer-workshop-preview[data-active-composer-role="input.send"] .ts-composer-mock-send,
.ts-composer-workshop-preview[data-active-composer-role="input.send.icon"] .ts-composer-mock-send > i {
  outline:2px solid var(--ts-accent);
  outline-offset:3px;
}
`],

  // .ts-svg-target-picker
  [20300, `
.ts-svg-target-picker { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; }
.ts-svg-target-picker button { appearance:none; min-width:0; display:grid; grid-template-columns:22px minmax(0,1fr); gap:7px; align-items:center; border:1px solid var(--ts-border); border-radius:8px; padding:7px 8px; background:var(--lumiverse-fill-subtle,rgba(255,255,255,.03)); color:var(--ts-muted); cursor:pointer; font:inherit; text-align:left; }
.ts-svg-target-picker button:hover,.ts-svg-target-picker button[aria-pressed="true"] { border-color:var(--ts-accent); background:var(--ts-accent-soft); color:var(--ts-text); }
.ts-svg-target-picker button > span { display:grid; place-items:center; width:22px; height:22px; border-radius:6px; background:color-mix(in srgb,var(--ts-accent) 14%,transparent); color:var(--ts-accent); font-size:9px; }
.ts-svg-target-picker strong { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:9px; }
.ts-svg-library { margin-top:8px; }
.ts-svg-library > summary { display:flex; align-items:center; justify-content:space-between; gap:8px; }
.ts-svg-library > summary span { color:var(--ts-dim); font-size:8px; font-weight:600; }
.ts-svg-builtin-grid { max-height:244px; overflow:auto; overscroll-behavior:contain; padding-right:2px; }
.ts-svg-builtin-grid .ts-saved-svg-item > button:first-child { padding-right:7px; }
.ts-svg-builtin-grid .ts-saved-svg-item > button:first-child[aria-pressed="true"] { border-color:var(--ts-accent); background:var(--ts-accent-soft); color:var(--ts-text); box-shadow:0 0 0 1px color-mix(in srgb,var(--ts-accent) 18%,transparent); }
@media (max-width: 620px) {
  .ts-svg-target-picker { grid-template-columns:1fr; }
  .ts-svg-builtin-grid { max-height:320px; }
}
`],
]
