import type { StyleFragment } from './assemble'

/** Drawer viewport, floating editor, widget, and mobile density. */
export const hostSurfaceStyles: readonly StyleFragment[] = [
  // .ts-tab-host
  [100, `
/* Spindle drawer viewport ownership. The tab host is extension-owned, so make
   the height chain explicit instead of depending on whichever overflow rules
   the drawer shell happens to use. */
.ts-tab-host { display:flex!important; flex-direction:column!important; min-height:0!important; height:100%!important; max-height:100%!important; overflow:hidden!important; overscroll-behavior:contain; }
.ts-tab-host > .ts-studio-mount { flex:1 1 auto!important; min-height:0!important; height:100%!important; max-height:100%!important; overflow:hidden!important; }
.ts-floating-editor-body > .ts-studio-mount { height:100%!important; max-height:100%!important; }
`],

  // .ts-mobile-safe
  [3500, `
.ts-mobile-safe { align-items: flex-start; }
.ts-mobile-safe > span { margin-left: auto; color: var(--ts-dim); font-size: 9px; text-align: right; }
`],

  // .ts-widget-root
  [5500, `
/* Zen-ish floating bridge. It is intentionally small until the user undocks the real editor. */
.ts-widget-root,.ts-floating-editor,.ts-drawer-placeholder { --ts-surface:var(--lumiverse-bg,#1c1826); --ts-elevated:var(--lumiverse-bg-elevated,#231e30); --ts-hover:var(--lumiverse-bg-hover,#2d283a); --ts-border:var(--lumiverse-border,rgba(147,112,219,.18)); --ts-text:var(--lumiverse-text,rgba(255,255,255,.9)); --ts-muted:var(--lumiverse-text-muted,rgba(255,255,255,.62)); --ts-dim:var(--lumiverse-text-dim,rgba(255,255,255,.4)); --ts-accent:var(--lumiverse-primary,#9370db); --ts-accent-soft:var(--lumiverse-primary-015,rgba(147,112,219,.15)); font-family:var(--lumiverse-font-family,system-ui,sans-serif); color:var(--ts-text); }
/* The mini widget is a body-direct viewport utility. Lumiverse scales every
   direct body child, including arbitrary extension portals, so explicitly opt
   this one surface out instead of counter-zooming a property applied to the
   same element. scale:none also cancels the Linux WebKit body-child fallback. */
.ts-widget-root { position:relative; width:max-content; height:max-content; overflow:visible; pointer-events:auto; zoom:1!important; scale:none!important; }
/* Manual popover promotion gives the widget browser top-layer stacking while
   keeping the page fully interactive. Strip UA popover box/centering defaults;
   Palette's fixed left/top/bottom geometry remains authoritative. */
.ts-widget-root[popover] { inset:auto; margin:0; padding:0; border:0; background:transparent; color:inherit; overflow:visible; }
.ts-widget-launch { appearance:none; display:flex; align-items:center; gap:6px; min-width:42px; height:42px; border:1px solid var(--ts-border); border-radius:14px; padding:0 11px; background:color-mix(in srgb,var(--ts-elevated) 92%,transparent); color:var(--ts-text); box-shadow:0 12px 36px rgba(0,0,0,.36),inset 0 1px rgba(255,255,255,.06); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); cursor:pointer; }
.ts-widget-launch span { color:var(--ts-accent); font-size:17px; }
.ts-widget-launch i { border-radius:99px; padding:2px 5px; background:var(--ts-accent-soft); color:var(--ts-accent); font-size:8px; font-style:normal; font-weight:800; text-transform:uppercase; }
.ts-widget-panel { overflow:hidden; border:1px solid var(--ts-border); border-radius:12px; background:color-mix(in srgb,var(--ts-elevated) 94%,transparent); box-shadow:0 18px 46px rgba(0,0,0,.42),inset 0 1px rgba(255,255,255,.055); backdrop-filter:blur(18px) saturate(1.12); -webkit-backdrop-filter:blur(18px) saturate(1.12); }
.ts-widget-panel > header { display:flex; justify-content:space-between; align-items:center; gap:8px; border-bottom:1px solid var(--ts-border); padding:0 8px 0 10px; }
.ts-widget-panel > header > div { display:flex; align-items:center; gap:7px; min-width:0; }
.ts-widget-panel > header strong { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ts-widget-panel > header button,.ts-floating-editor-actions button { appearance:none; border:0; border-radius:6px; background:transparent; color:var(--ts-muted); cursor:pointer; font:inherit; }
.ts-widget-panel > header button { width:26px; height:26px; font-size:15px; }
.ts-widget-panel > header button:hover,.ts-floating-editor-actions button:hover { background:var(--ts-hover); color:var(--ts-text); }
.ts-widget-target { appearance:none; display:grid; width:calc(100% - 16px); gap:2px; margin:8px; border:1px solid var(--ts-border); border-radius:8px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.08)); color:var(--ts-text); text-align:left; cursor:pointer; font:inherit; }
.ts-widget-target span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-weight:720; }
.ts-widget-target small { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-muted); }
.ts-widget-boost { appearance:none; display:flex; align-items:center; gap:8px; width:calc(100% - 16px); margin:0 8px 7px; border:1px solid var(--ts-border); border-radius:8px; padding:6px 7px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.08)); color:var(--ts-text); text-align:left; cursor:pointer; font:inherit; }
.ts-widget-boost:hover { background:var(--ts-hover); }
.ts-widget-boost > span:nth-child(2) { display:grid; min-width:0; flex:1; gap:1px; }
.ts-widget-boost strong,.ts-widget-boost small { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ts-widget-boost small { color:var(--ts-muted); }
.ts-widget-boost > b { color:var(--ts-dim); font-size:13px; font-weight:500; }
.ts-widget-tools { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:5px; padding:0 8px 8px; }
.ts-widget-tools button { appearance:none; place-items:center; min-width:0; border:1px solid var(--ts-border); border-radius:8px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.08)); color:var(--ts-text); cursor:pointer; font:12px/1 var(--lumiverse-font-family,system-ui,sans-serif); }
.ts-widget-tools button small { color:var(--ts-muted); }
.ts-widget-tools button:hover:not(:disabled) { background:var(--ts-hover); }
.ts-widget-tools button[aria-pressed="true"] { border-color:var(--ts-accent); background:var(--ts-accent-soft); color:var(--ts-accent); }
.ts-widget-tools button:disabled { opacity:.35; cursor:not-allowed; }
.ts-widget-popover { margin:0 8px 8px; border:1px solid var(--ts-border); border-radius:8px; padding:7px; background:var(--lumiverse-bg-deep,#0e0b16); }
.ts-widget-popover code { display:block; margin-top:6px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--lumiverse-primary-text,#d2b7ff); font:7px/1.35 var(--lumiverse-font-mono,monospace); }
.ts-widget-popover p { margin:6px 1px 0; color:var(--ts-muted); line-height:1.35; }
.ts-floating-editor { position:fixed; left:22px; top:58px; z-index:2147483639; display:flex; flex-direction:column; width:min(430px,calc(100vw - 28px)); height:min(780px,calc(100vh - 76px)); overflow:hidden; border:1px solid var(--ts-border); border-radius:13px; background:var(--ts-surface); box-shadow:0 28px 80px rgba(0,0,0,.58),0 0 0 1px rgba(255,255,255,.035) inset; }
.ts-floating-editor[hidden] { display:none!important; }
.ts-floating-editor-head { flex:none; justify-content:space-between; align-items:center; border-bottom:1px solid var(--ts-border); background:var(--ts-elevated); cursor:move; touch-action:none; user-select:none; }
.ts-floating-editor-head > div:first-child { display:grid; min-width:0; gap:1px; }
.ts-floating-editor-head strong { font-size:10px; }
.ts-floating-editor-head span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-muted); font-size:7px; }
.ts-floating-editor-actions { display:flex; gap:3px; }
.ts-floating-editor-actions button { min-height:28px; padding:4px 8px; font-size:8px; cursor:pointer; }
.ts-floating-editor-actions button:last-child { width:28px; padding:0; font-size:15px; }
.ts-floating-editor-body { flex:1; min-height:0; overflow:hidden; }
.ts-floating-editor-body > [data-theme-studio-root] { height:100%; min-height:0; }
.ts-drawer-placeholder { display:grid; gap:7px; margin:12px; border:1px dashed var(--ts-border); border-radius:10px; padding:14px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.08)); }
.ts-drawer-placeholder[hidden] { display:none!important; }
.ts-drawer-placeholder strong { font-size:11px; }
.ts-drawer-placeholder span { color:var(--ts-muted); font-size:9px; line-height:1.4; }
.ts-drawer-placeholder button { min-height:32px; border:1px solid var(--ts-border); border-radius:7px; background:var(--ts-accent-soft); color:var(--ts-text); cursor:pointer; font:9px var(--lumiverse-font-family,system-ui,sans-serif); }
`],

  // .ts-floating-editor
  [7200, `
@media (max-width: 600px) {
  .ts-floating-editor { inset: 8px; width: auto; height: auto; }
}
`],

  // .ts-widget-panel > header
  [7600, `
.ts-widget-panel > header { height:38px; cursor:move; touch-action:none; user-select:none; }
.ts-widget-tools button { min-height:46px; font-size:13px; }
/* The floating cockpit stays task-focused. Reference catalogs remain in the drawer. */
.ts-floating-editor .ts-native-references { display:none; }
`],

  // .ts-widget-root
  [7800, `
@media (max-width: 600px) {
  .ts-widget-root { max-width:calc(100vw - 16px); }
  .ts-widget-panel > header { cursor:move; }
/* Mobile Float is a working sheet, not a full-screen hostage situation. */
  .ts-floating-editor { height:min(68dvh,680px)!important; border-radius:16px 16px 12px 12px; }
}
`],

  // .ts-widget-launch-shell
  [9600, `
/* The collapsed widget has a real grab handle so dragging never competes with
   the click that opens it. */
.ts-widget-launch-shell { position:relative; display:flex; align-items:stretch; overflow:visible; border:1px solid var(--ts-border); border-radius:14px; background:color-mix(in srgb,var(--ts-elevated) 94%,transparent); box-shadow:0 12px 36px rgba(0,0,0,.36),inset 0 1px rgba(255,255,255,.06); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); }
.ts-widget-launch-shell .ts-widget-launch { border:0; border-radius:inherit; min-width:40px; height:42px; box-shadow:none; background:transparent; }
.ts-widget-grip { appearance:none; width:18px; border:0; border-right:1px solid var(--ts-border); padding:0; background:transparent; color:var(--ts-dim); cursor:grab; font:12px/1 var(--lumiverse-font-mono,monospace); touch-action:none; }
.ts-widget-grip:active,.ts-widget-panel > header:active { cursor:grabbing; }
.ts-widget-context-menu { position:absolute; left:0; bottom:calc(100% + 7px); z-index:2; min-width:132px; border:1px solid var(--ts-border); border-radius:9px; padding:4px; background:color-mix(in srgb,var(--ts-elevated) 97%,transparent); box-shadow:0 12px 34px rgba(0,0,0,.42); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); }
.ts-widget-context-menu button { appearance:none; width:100%; min-height:30px; border:0; border-radius:6px; padding:6px 8px; background:transparent; color:var(--ts-text); text-align:left; cursor:pointer; font:8px/1.2 var(--lumiverse-font-family,system-ui,sans-serif); }
.ts-widget-context-menu button:hover,.ts-widget-context-menu button:focus-visible { outline:none; background:var(--ts-hover); }
.ts-widget-visibility-toggle[aria-pressed="true"] { border-color:color-mix(in srgb,var(--ts-accent) 52%,var(--ts-border)); background:var(--ts-accent-soft); color:var(--ts-text); }
.ts-widget-panel { width:272px; }
.ts-widget-panel > header strong { font-size:11px; }
.ts-widget-target { padding:8px 9px; }
.ts-widget-target span { font-size:11px; }
.ts-widget-target small { font-size:8.5px; }
.ts-widget-boost strong { font-size:9.5px; }
.ts-widget-boost small { font-size:8px; }
.ts-widget-tools button small { font-size:8px; }
.ts-widget-popover code,.ts-widget-popover p { font-size:8.5px; }
@media (max-width: 600px) {
  .ts-floating-editor { left:8px!important; right:8px!important; top:auto!important; bottom:8px!important; width:auto!important; max-width:none; max-height:none; transition:height .16s ease; --ts-mobile-density-scale:1; --ts-mobile-scroll-gutter:18px; }
  .ts-floating-editor[data-mobile-snap="peek"] { height:38dvh!important; }
  .ts-floating-editor[data-mobile-snap="work"] { height:68dvh!important; }
  .ts-floating-editor[data-mobile-snap="full"] { height:90dvh!important; }
  .ts-floating-editor-head::before { content:''; position:absolute; left:50%; top:4px; width:34px; height:3px; border-radius:99px; transform:translateX(-50%); background:color-mix(in srgb,var(--ts-text) 22%,transparent); }
  .ts-floating-editor-head { touch-action:none; position:relative; }
}
`],

  // .ts-floating-editor-body
  [10200, `
/* The floating editor's handle owns sheet dragging; its scroll body remains a
   normal touch/trackpad surface. The visual scrollbar can disappear without
   disabling scrolling. */
.ts-floating-editor-body,.ts-floating-editor .ts-scroll { touch-action:pan-y; -webkit-overflow-scrolling:touch; }
.ts-floating-editor .ts-scroll { overscroll-behavior:contain; touch-action:pan-y; -webkit-overflow-scrolling:touch; }
@media (max-width: 600px) {
  .ts-floating-editor[data-mobile-dragging="true"] { height:var(--ts-mobile-drag-height)!important; transition:none!important; }
  .ts-floating-editor .ts-scroll { scrollbar-width:none; }
  .ts-floating-editor .ts-scroll::-webkit-scrollbar { display:none; width:0; height:0; }
}
`],

  // .ts-floating-editor .ts-project-bar
  [10500, `
/* The full drawer is the primary project-management surface. Float is a
   working inspector: one title row, icon workspaces, then Pick / Guides. */
.ts-floating-editor .ts-project-bar,
.ts-floating-editor .ts-tabbar {
  display:none!important;
}
.ts-floating-editor-head {
  display:grid;
  grid-template-columns:minmax(0,1fr) auto auto;
  justify-content:stretch;
  min-height:40px;
  gap:7px;
  padding:5px 7px 5px 10px;
}
.ts-floating-editor-title { display:grid; min-width:0; gap:1px; }
.ts-floating-editor-title strong { font-size:10px; }
.ts-floating-editor-title span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-muted); font-size:7px; }
.ts-floating-workspaces { display:flex; align-items:center; gap:2px; }
.ts-floating-workspaces button {
  appearance:none;
  display:grid;
  place-items:center;
  width:29px;
  height:29px;
  border:1px solid transparent;
  border-radius:7px;
  padding:0;
  background:transparent;
  color:var(--ts-muted);
  cursor:pointer;
}
.ts-floating-workspaces button:hover { background:var(--ts-hover); color:var(--ts-text); }
.ts-floating-workspaces button[aria-pressed="true"] { border-color:color-mix(in srgb,var(--ts-accent) 55%,var(--ts-border)); background:var(--ts-accent-soft); color:var(--ts-text); }
.ts-floating-workspaces svg { width:15px; height:15px; }
.ts-floating-editor .ts-workbar { border-top:0; }
.ts-floating-editor .ts-workbar-secondary { display:none; }
`],

  // .ts-floating-editor-title span
  [10800, `
@media (max-width: 600px) {
  .ts-floating-editor-title span { display:none; }
  .ts-floating-editor-actions button:first-child { width:30px; padding:0; overflow:hidden; color:transparent; position:relative; }
  .ts-floating-editor-actions button:first-child::after { content:'↩'; position:absolute; inset:0; display:grid; place-items:center; color:var(--ts-muted); font-size:16px; }
  .ts-floating-editor-actions button:last-child { width:28px; }
}
`],

  // .ts-widget-tools button
  [11100, `
/* Compact widget tools read as icons with labels, not glyphs floating over
   microscopic captions. */
.ts-widget-tools button {
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:5px;
  padding:6px 3px 5px;
  line-height:1;
}
.ts-widget-tools button > svg { width:16px; height:16px; flex:0 0 auto; }
.ts-widget-tools button small { display:block; line-height:1.05; }
.ts-widget-boost-row {
  display:grid;
  grid-template-columns:minmax(0,1fr) 34px;
  gap:5px;
  margin:0 8px 7px;
}
.ts-widget-boost-row .ts-widget-boost { width:100%; margin:0; min-width:0; }
.ts-widget-boost-shuffle {
  appearance:none;
  display:grid;
  place-items:center;
  width:34px;
  min-width:34px;
  border:1px solid var(--ts-border);
  border-radius:8px;
  padding:0;
  background:var(--lumiverse-fill-subtle,rgba(0,0,0,.08));
  color:var(--ts-accent);
  cursor:pointer;
}
.ts-widget-boost-shuffle:hover:not(:disabled) { background:var(--ts-hover); color:var(--ts-text); }
.ts-widget-boost-shuffle:disabled { opacity:.3; cursor:not-allowed; }
.ts-widget-boost-shuffle svg { width:16px; height:16px; }
`],

  // .ts-widget-tools button
  [11300, `
@media (max-width: 600px) {
  .ts-widget-tools button { gap:5px; min-height:50px; padding-block:7px 6px; }
  .ts-widget-tools button > svg { width:17px; height:17px; }
  .ts-widget-tools button small { font-size:8.5px; }
}
/* Desktop keeps the titlebar drag affordance. Mobile gets a dedicated edge
   handle so the title/actions never need to move when the sheet flips sides. */
.ts-mobile-sheet-handle { display:none; }
.ts-mobile-edge-toggle { display:none!important; }
@media (max-width: 600px) {
  .ts-floating-editor[data-mobile-edge="bottom"] { top:auto!important; bottom:8px!important; border-radius:16px 16px 12px 12px; }
  .ts-floating-editor[data-mobile-edge="top"] { top:8px!important; bottom:auto!important; border-radius:12px 12px 16px 16px; }
  .ts-floating-editor-head { cursor:default; padding-top:9px; }
  .ts-floating-editor-head::before { display:none!important; }
  .ts-mobile-sheet-handle {
    display:block;
    position:absolute;
    left:50%;
    top:0;
    z-index:8;
    width:78px;
    height:16px;
    transform:translateX(-50%);
    cursor:ns-resize;
    touch-action:none;
  }
  .ts-floating-editor[data-mobile-edge="top"] .ts-mobile-sheet-handle { top:auto; bottom:0; }
  .ts-mobile-sheet-handle > i {
    position:absolute;
    left:50%;
    top:5px;
    width:34px;
    height:3px;
    border-radius:99px;
    transform:translateX(-50%);
    background:color-mix(in srgb,var(--ts-text) 25%,transparent);
    pointer-events:none;
  }
  .ts-floating-editor[data-mobile-edge="top"] .ts-mobile-sheet-handle > i { top:auto; bottom:5px; }
/* One button always offers the only useful opposite edge. */
  .ts-mobile-edge-toggle {
    display:grid!important;
    place-items:center;
    width:30px!important;
    min-width:30px;
    padding:0!important;
    color:var(--ts-muted)!important;
    overflow:visible!important;
    position:relative;
  }
  .ts-mobile-edge-toggle::after { content:none!important; }
  .ts-mobile-edge-toggle svg { transition:transform .14s ease; }
  .ts-floating-editor[data-mobile-edge="top"] .ts-mobile-edge-toggle svg { transform:rotate(180deg); }
/* so bind the compact Return treatment to the actual Return action instead. */
  .ts-floating-editor-actions [data-widget-action="dock"] {
    padding:0;
    color:transparent;
    position:relative;
  }
  .ts-floating-editor-actions [data-widget-action="dock"]::after {
    content:'↩';
    position:absolute;
    inset:0;
    display:grid;
    place-items:center;
    color:var(--ts-muted);
    font-size:16px;
  }
}
`],

  // .ts-floating-editor .ts-style-stack-head
  [17500, `
.ts-floating-editor .ts-style-stack-head { flex-wrap:wrap; }
.ts-floating-editor .ts-style-stack-tools { width:100%; justify-content:flex-start; }
.ts-floating-editor .ts-save-style-menu { flex:0 0 auto; }
`],

  // .ts-floating-editor .ts-save-style-popover
  [17900, `
.ts-floating-editor .ts-save-style-popover { left:0; right:auto; transform:none; width:min(260px,calc(100vw - 24px)); }
`],

  // .ts-inspector-density
  [19500, `
/* Float keeps the same authoring surface on phones, but the chrome stops
   pretending it has desktop acreage. Density scales only the scroll body;
   the title/workspace/window controls remain full-size touch targets. */
.ts-inspector-density { width:100%; min-width:0; }
.ts-floating-minimize { display:grid; place-items:center; width:30px; padding:0!important; }
.ts-floating-minimize svg { width:15px; height:15px; }
.ts-floating-action-divider { display:block; width:1px; height:20px; margin:0 2px; background:var(--ts-border); opacity:.8; }
.ts-mobile-density-toggle { display:none!important; }
@media (max-width: 600px) {
  .ts-floating-editor[data-mobile-density="80"] { --ts-mobile-density-scale:.8; }
  .ts-floating-editor[data-mobile-density="60"] { --ts-mobile-density-scale:.6; }
/* Palette owns its cockpit typography. Theme font/scale can style the app,
     not turn Smart into a 22px display heading inside the editor. */
  .ts-floating-editor [data-theme-studio-root] {
    --lumiverse-font-scale:1;
    font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
    font-size:12px;
  }
/* Tabs are one semantic island; edge/density/minimize/close are another. */
  .ts-floating-editor-head {
    grid-template-columns:minmax(40px,1fr) auto auto;
    align-items:center;
    gap:5px;
    min-height:42px;
    padding:8px 5px 5px 8px;
  }
  .ts-floating-editor-title { min-width:40px; }
  .ts-floating-editor-title strong { font:750 9px/1 ui-sans-serif,system-ui,sans-serif; }
  .ts-floating-workspaces {
    display:grid;
    grid-template-columns:repeat(4,30px);
    gap:1px;
    padding:2px;
    border:1px solid var(--ts-border);
    border-radius:8px;
    background:color-mix(in srgb,var(--ts-surface) 74%,transparent);
  }
  .ts-floating-workspaces button { width:30px; height:30px; border-radius:6px; }
  .ts-floating-workspaces svg { width:15px; height:15px; }
  .ts-floating-editor-actions {
    display:flex;
    align-items:center;
    gap:1px;
    min-width:0;
    padding-left:5px;
    border-left:1px solid var(--ts-border);
  }
  .ts-floating-editor-actions button {
    display:grid;
    place-items:center;
    width:29px;
    min-width:29px;
    height:30px;
    min-height:30px;
    padding:0;
    font-family:ui-sans-serif,system-ui,sans-serif;
  }
  .ts-mobile-density-toggle {
    display:grid!important;
    width:38px!important;
    min-width:38px!important;
    color:var(--ts-muted)!important;
    font:800 8px/1 ui-sans-serif,system-ui,sans-serif!important;
    letter-spacing:-.2px;
  }
  .ts-floating-editor-actions [data-widget-action="dock"] {
    width:30px;
    min-width:30px;
    color:var(--ts-muted)!important;
    overflow:visible;
  }
  .ts-floating-editor-actions [data-widget-action="dock"]::after { content:none!important; }
  .ts-floating-minimize svg,.ts-mobile-edge-toggle svg { width:15px; height:15px; }
  .ts-floating-close { font-size:15px!important; }
/* Workbar remains unscaled and tappable, but its select/text no longer
     inherits giant theme typography. Pick/Group and Guides/Smart stay two
     visibly separate tool families. */
  .ts-floating-editor .ts-workbar { padding:5px 6px; gap:4px; overflow:hidden; }
  .ts-floating-editor .ts-workbar-primary { width:100%; gap:4px; }
  .ts-floating-editor .ts-workbar-mode-group,
  .ts-floating-editor .ts-workbar-guide-group {
    gap:2px;
    padding:2px;
    border-radius:7px;
  }
  .ts-floating-editor .ts-workbar-divider { height:20px; }
  .ts-floating-editor .ts-workbar .ts-btn { min-height:29px; padding:4px 7px; font:700 9px/1 ui-sans-serif,system-ui,sans-serif; }
  .ts-floating-editor .ts-guide-mode {
    width:76px;
    min-width:72px;
    height:29px;
    min-height:29px;
    padding:4px 22px 4px 7px;
    overflow:hidden;
    text-overflow:ellipsis;
    white-space:nowrap;
    font:700 10px/1 ui-sans-serif,system-ui,sans-serif!important;
  }
/* The padding itself is deliberately empty: either edge is always a safe
     vertical pan lane even when a packet contains several range sliders. */
  .ts-floating-editor .ts-scroll {
    display:flex;
    flex-direction:column;
    align-items:center;
    padding:7px var(--ts-mobile-scroll-gutter) 16px!important;
    touch-action:pan-y;
  }
  .ts-floating-editor .ts-inspector-density {
    width:100%;
    max-width:100%;
    min-width:0;
    box-sizing:border-box;
    zoom:var(--ts-mobile-density-scale);
  }
/* Mobile form density. 100% is still fully usable; 80/60 expose more of
     the same controls without scaling the persistent toolbar itself. */
  .ts-floating-editor .ts-inspector-density :is(.ts-input,.ts-number,.ts-project-select,.ts-search) {
    min-height:34px;
    padding:6px 8px;
    font:500 11px/1.2 ui-sans-serif,system-ui,sans-serif;
  }
  .ts-floating-editor .ts-inspector-density select.ts-input {
    height:34px;
    overflow:hidden;
    text-overflow:ellipsis;
    white-space:nowrap;
  }
  .ts-floating-editor .ts-inspector-density .ts-field { margin-top:8px; }
  .ts-floating-editor .ts-inspector-density .ts-label { margin-bottom:4px; font-size:10px; }
  .ts-floating-editor .ts-inspector-density .ts-range-row { grid-template-columns:minmax(0,1fr) 64px; gap:6px; }
  .ts-floating-editor .ts-inspector-density .ts-range { touch-action:none; }
  .ts-floating-editor .ts-inspector-density .ts-advanced { margin-top:8px; }
  .ts-floating-editor .ts-inspector-density .ts-advanced > summary { padding:7px 0 1px; font-size:9px; }
  .ts-floating-editor .ts-inspector-density .ts-packet { margin-bottom:7px; }
  .ts-floating-editor .ts-inspector-density .ts-packet-body { padding:9px; }
  .ts-floating-editor .ts-inspector-density .ts-inline-fields { gap:6px; }
  .ts-floating-editor .ts-inspector-density .ts-dimension-row.is-fixed { grid-template-columns:76px minmax(56px,1fr) minmax(92px,104px); gap:6px; }
  .ts-floating-editor .ts-inspector-density .ts-primary-dimension.is-fixed { grid-template-columns:76px minmax(56px,1fr) minmax(92px,104px); gap:6px; }
  .ts-floating-editor .ts-inspector-density .ts-size-mode { height:34px; }
  .ts-floating-editor .ts-inspector-density .ts-box-grid { gap:6px; margin-top:8px; }
}
`],
  [20700, `
@media (max-width:360px) {
  .ts-floating-editor-head { grid-template-columns:auto minmax(0,1fr); }
  .ts-floating-editor-title { grid-column:1 / -1; min-width:0; }
  .ts-floating-editor-title span { display:none; }
  .ts-floating-editor-actions { justify-content:flex-end; padding-left:3px; }
  .ts-floating-workspaces { grid-template-columns:repeat(4,28px); }
  .ts-floating-workspaces button { width:28px; }
}
`],
  [22100, `
/* Mini picker: compact quick tools, target row and contextual commands. */
.ts-widget-panel { width:min(286px,calc(100vw - 16px)); box-sizing:border-box; padding:6px; border-radius:12px; }
.ts-widget-panel *, .ts-widget-launch-shell * { box-sizing:border-box; }
.ts-widget-panel > header { height:34px; padding:0 3px 0 4px; border-bottom:0; }
.ts-widget-panel > header strong { font-size:12px; }
.ts-widget-panel > header > div > svg { color:var(--ts-muted); }
.ts-widget-panel > header button { display:grid; place-items:center; width:32px; height:32px; }
.ts-widget-tools { gap:3px; padding:3px 0 6px; }
.ts-widget-tools button { min-height:48px; padding:5px 2px; border:1px solid transparent; background:transparent; gap:4px; border-radius:7px; }
.ts-widget-tools button small { font-size:10px; }
.ts-widget-tools button[aria-pressed="true"] { color:var(--ts-accent); }
.ts-widget-tools button[aria-pressed="true"] small { color:inherit; }
.ts-widget-panel .ts-widget-target { display:grid; grid-template-columns:18px minmax(0,1fr) 16px; align-items:center; width:100%; margin:0 0 6px; padding:8px; gap:7px; background:var(--ts-surface); }
.ts-widget-target > span { min-width:0; display:grid; gap:2px; }
.ts-widget-target strong,.ts-widget-target small { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ts-widget-target strong { font-size:12px; font-weight:650; }
.ts-widget-target small { font-size:10px; font-weight:400; }
.ts-widget-target > svg { color:var(--ts-muted); }
.ts-widget-empty { color:var(--ts-muted); margin:0 0 6px; padding:6px; font-size:11px; }
.ts-widget-boost-row { margin:0; padding-top:5px; border-top:1px solid var(--ts-border); grid-template-columns:minmax(0,1fr) 36px; }
.ts-widget-boost-row .ts-widget-boost { border-color:transparent; background:transparent; min-height:40px; padding:5px 6px; }
.ts-widget-boost > svg { color:var(--ts-accent); }
.ts-widget-boost strong { font-size:11px; }
.ts-widget-boost small { font-size:10px; }
.ts-widget-boost-shuffle { width:36px; min-width:36px; background:transparent; border-color:transparent; }
.ts-widget-popover { margin:0 0 6px; padding:7px; background:var(--ts-surface); }
.ts-widget-popover-head { display:flex; justify-content:space-between; align-items:center; padding:0 2px 5px; }
.ts-widget-popover-head strong { font-size:12px; }
.ts-widget-popover-head button { display:grid; place-items:center; width:30px; height:30px; border:0; border-radius:6px; background:transparent; color:var(--ts-muted); cursor:pointer; }
.ts-widget-command-list { display:grid; gap:3px; }
.ts-widget-command-list button { display:grid; grid-template-columns:16px minmax(0,1fr) 16px; align-items:center; text-align:left; gap:7px; padding:8px 6px; min-height:42px; border:1px solid var(--ts-border); border-radius:6px; background:var(--ts-elevated); color:var(--ts-text); cursor:pointer; font:inherit; }
.ts-widget-command-list button:disabled { opacity:.45; cursor:not-allowed; }
.ts-widget-command-list button > span { display:grid; gap:3px; min-width:0; }
.ts-widget-command-list strong { font-size:11px; }
.ts-widget-command-list small { color:var(--ts-muted); font-size:10px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ts-widget-command-list svg { color:var(--ts-muted); }
.ts-widget-popover p { font-size:10px; line-height:1.4; }
.ts-widget-selectors { margin-top:6px; }
.ts-widget-selectors summary { display:flex; justify-content:space-between; align-items:center; font-size:10px; color:var(--ts-muted); cursor:pointer; list-style:none; }
.ts-widget-selectors summary::-webkit-details-marker { display:none; }
.ts-widget-selectors[open] summary svg { transform:rotate(180deg); }
.ts-widget-selectors code { white-space:pre-wrap; overflow-wrap:anywhere; font-size:10px; max-height:76px; overflow:auto; }
.ts-widget-launch-shell { border-radius:12px; }
.ts-widget-launch-shell .ts-widget-grip { width:22px; }
.ts-widget-launch-shell .ts-widget-launch { min-width:38px; height:40px; padding:0 9px; }
.ts-widget-root button:focus-visible,.ts-widget-root summary:focus-visible,.ts-theme-nav button:focus-visible { outline:2px solid var(--ts-accent); outline-offset:1px; }
.ts-widget-root button:hover:not(:disabled) { color:var(--ts-text); background:var(--ts-hover); }
`],
]
