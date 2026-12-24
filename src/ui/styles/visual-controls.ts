import type { StyleFragment } from './assemble'

export const visualControlStyles: readonly StyleFragment[] = [[31000, `
.ts-v-gradient { display:grid; gap:8px; margin:12px 0 5px; min-width:0; }
.ts-v-angle,.ts-v-xy { position:relative; display:block; width:100%; height:112px; border:1px solid var(--ts-border); border-radius:8px; overflow:hidden; padding:0; cursor:crosshair; touch-action:none; user-select:none; background:var(--ts-elevated); }
.ts-v-angle { background:var(--v-paint), repeating-conic-gradient(#48434f 0% 25%,#322e39 0% 50%) 0 0 / 16px 16px; }
.ts-v-angle-line { position:absolute; left:50%; top:50%; width:2px; height:78px; background:white; transform:translate(-50%,-50%) rotate(var(--v-angle)); filter:drop-shadow(0 1px 2px #0009); pointer-events:none; }
.ts-v-angle-line:before,.ts-v-angle-line:after { content:''; position:absolute; left:50%; translate:-50% 0; width:12px; height:12px; border:2px solid white; border-radius:50%; box-sizing:border-box; }
.ts-v-angle-line:before { top:-5px; background:white; } .ts-v-angle-line:after { bottom:-5px; background:#25202d; }
.ts-v-track { position:relative; height:38px; margin:0 12px; }
.ts-v-track-rail { position:absolute; top:4px; left:0; right:0; height:15px; border-radius:5px; background:var(--v-paint), repeating-conic-gradient(#48434f 0% 25%,#322e39 0% 50%) 0 0 / 12px 12px; border:1px solid var(--ts-border); }
.ts-v-stop { position:absolute; top:17px; left:var(--v-pos); translate:-50% 0; width:23px; height:21px; padding:0; border:0; background:transparent; color:var(--ts-muted); cursor:ew-resize; touch-action:none; z-index:1; }
.ts-v-stop:before { content:''; display:block; position:absolute; top:1px; left:4px; width:15px; height:18px; background:currentColor; clip-path:polygon(50% 0,100% 38%,100% 100%,0 100%,0 38%); }
.ts-v-stop:after { content:''; display:block; position:absolute; top:3px; left:6px; width:11px; height:14px; background:var(--v-color); clip-path:polygon(50% 0,100% 38%,100% 100%,0 100%,0 38%); }
.ts-v-stop[aria-pressed=true] { color:var(--ts-text); z-index:2; filter:drop-shadow(0 0 3px var(--ts-accent)); }
.ts-v-stop:focus-visible,.ts-v-angle:focus-visible,.ts-v-xy:focus-visible,.ts-v-align button:focus-visible { outline:2px solid var(--ts-accent); outline-offset:2px; }
.ts-v-stop-select { display:flex; align-items:center; justify-content:space-between; gap:8px; } .ts-v-stop-select select { width:110px; }
.ts-packet-body [data-v-stop-panel][hidden] { display:none!important; }
.ts-v-xy { margin:8px 0; height:108px; } .ts-v-xy svg { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; }
.ts-v-cross-x,.ts-v-cross-y,.ts-v-dot { position:absolute; pointer-events:none; } .ts-v-cross-x { top:0; bottom:0; left:var(--v-x); border-left:1px dashed #fff9; } .ts-v-cross-y { left:0; right:0; top:var(--v-y); border-top:1px dashed #fff9; }
.ts-v-dot { left:var(--v-x); top:var(--v-y); translate:-50% -50%; width:13px; height:13px; background:#fff; border:2px solid #554666; border-radius:50%; box-shadow:0 1px 5px #0008; }
.ts-v-shadow-pad { background:color-mix(in srgb,var(--ts-elevated) 85%,var(--ts-accent)); height:94px; } .ts-v-shadow-center { position:absolute; inset:50% auto auto 50%; translate:-50% -50%; width:45px; height:34px; border:1px dashed var(--ts-muted); border-radius:5px; }
.ts-v-box-model { margin:12px 0; min-width:0; } .ts-v-box-layer { position:relative; display:grid; grid-template-columns:minmax(24px,36px) minmax(0,1fr) minmax(24px,36px); grid-template-rows:30px minmax(44px,auto) 30px; align-items:center; justify-items:stretch; padding:2px; gap:0; border-radius:8px; min-width:0; }
.ts-v-margin { background:color-mix(in srgb,#b38762 18%,var(--ts-elevated)); border:1px dashed #b3876266; } .ts-v-padding { grid-column:2;grid-row:2; background:color-mix(in srgb,#71966e 24%,var(--ts-elevated)); border:1px solid #71966e66; }
.ts-v-box-title { position:absolute; left:5px; top:4px; font-size:8px; color:var(--ts-muted); text-transform:capitalize; pointer-events:none; }
.ts-v-scrub-hint { font-size:10px; opacity:.65; text-align:center; margin-top:5px; }
.ts-v-side { cursor:ew-resize; touch-action:pan-y;  min-width:0; width:100%; color:var(--ts-text); text-align:center; font:inherit; font-size:12px; background:transparent; border:1px solid transparent; border-radius:4px; padding:3px 0; appearance:textfield; -moz-appearance:textfield; }
.ts-v-side::-webkit-inner-spin-button,.ts-v-side::-webkit-outer-spin-button { appearance:none; margin:0; } .ts-v-side:hover,.ts-v-side:focus { background:var(--ts-elevated); border-color:var(--ts-accent); outline:0; }
.ts-v-top { grid-column:2; grid-row:1; justify-self:center; width:45px; } .ts-v-bottom { grid-column:2; grid-row:3; justify-self:center; width:45px; } .ts-v-left {grid-column:1;grid-row:2;} .ts-v-right {grid-column:3;grid-row:2;}
.ts-v-content-box { grid-column:2; grid-row:2; min-height:49px; display:grid; place-items:center; color:var(--ts-text); font-size:10px; background:color-mix(in srgb,var(--ts-accent) 36%,var(--ts-elevated)); border-radius:5px; }
.ts-v-align { margin:10px auto; width:min(100%,180px); display:grid; grid-template-columns:repeat(3,1fr); gap:4px; border:1px solid var(--ts-border); border-radius:8px; padding:8px; position:relative; background:var(--ts-elevated); }
.ts-v-align:before,.ts-v-align:after { content:''; position:absolute; pointer-events:none; opacity:.5; } .ts-v-align:before { left:50%; top:6px;bottom:6px;border-left:1px dashed var(--ts-muted); } .ts-v-align:after { top:50%;left:6px;right:6px;border-top:1px dashed var(--ts-muted); }
.ts-v-align button { position:relative; z-index:1; border:0; background:transparent; min-height:34px; display:grid; place-items:center; border-radius:5px; cursor:pointer; } .ts-v-align button span { width:17px; height:17px; border-radius:4px; background:var(--ts-muted); opacity:.25; } .ts-v-align button:hover span { opacity:.65; } .ts-v-align button[aria-pressed=true] span { background:var(--ts-accent); opacity:1; }
.ts-v-sample { height:90px; margin:9px 0; border-radius:8px; border:1px solid var(--ts-border); background:var(--ts-elevated); display:grid; place-items:center; overflow:hidden; } .ts-v-sample>span { display:grid; place-items:center; width:80px; height:48px; background:color-mix(in srgb,var(--ts-accent) 42%,var(--ts-elevated)); border:1px solid var(--ts-accent); } .ts-v-shadow-sample>span,.ts-v-transform-sample>span { border-radius:7px; } .ts-v-transform-sample { height:112px; } .ts-v-transform-sample svg { width:22px;height:22px;color:var(--ts-text); }
@media(max-width:360px){.ts-v-box-layer{grid-template-columns:25px minmax(0,1fr) 25px}.ts-v-box-title{font-size:7px}.ts-v-side{font-size:11px}}

/* Isolated compiler-backed specimens; fixed local frame, never resize the studio. */
.ts-v-specimen { position:relative; isolation:isolate; border:1px solid var(--ts-border); border-radius:8px; background:var(--ts-elevated); margin:8px 0 4px; min-width:0; height:126px; overflow:hidden; }
.ts-v-specimen-caption { color:var(--ts-muted); font-size:10px; line-height:1.35; margin:0 0 10px; }
.ts-v-specimen svg { display:block; width:100%; height:100%; }
.ts-v-mask { background:repeating-conic-gradient(#39333e 0% 25%,#2b2632 0% 50%) 0 0 / 16px 16px; }
.ts-v-mask-image { position:absolute; inset:0; pointer-events:none; }
.ts-v-mask-handle { appearance:none; position:absolute; padding:0; border:0; background:none; color:white; touch-action:none; z-index:2; cursor:ns-resize; }
.ts-v-mask-top,.ts-v-mask-bottom { top:var(--v-boundary); left:var(--v-lane); width:24px; height:24px; translate:-50% -50%; }
.ts-v-mask-left,.ts-v-mask-right { left:var(--v-boundary); top:var(--v-lane); width:24px; height:24px; translate:-50% -50%; cursor:ew-resize; }
.ts-v-mask-top::before,.ts-v-mask-bottom::before { content:''; position:absolute; left:-1000px; right:-1000px; top:50%; pointer-events:none; border-top:1px dashed #fff; filter:drop-shadow(0 1px 1px #000); }
.ts-v-mask-left::before,.ts-v-mask-right::before { content:''; position:absolute; top:-1000px; bottom:-1000px; left:50%; pointer-events:none; border-left:1px dashed #fff; filter:drop-shadow(1px 0 1px #000); }
.ts-v-mask-handle span { position:absolute; width:12px; height:12px; border-radius:50%; background:#fff; border:2px solid white; box-shadow:0 0 0 1px #352841; translate:-50% -50%; }
.ts-v-mask-top span,.ts-v-mask-bottom span { left:50%; top:50%; } .ts-v-mask-left span,.ts-v-mask-right span { top:50%; left:50%; }
.ts-v-mask-end span { background:#3d304e; }
.ts-v-mask-handle:focus-visible span,.ts-v-border-edge:focus-visible span { outline:2px solid var(--ts-accent); outline-offset:3px; }
.ts-v-pattern>div { position:absolute; inset:0; }
.ts-v-glass>svg { position:absolute; inset:0; }
.ts-v-glass>div { position:absolute; inset:22px 16%; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px; border-radius:9px; color:#fff; text-shadow:0 1px 3px #14101c; }
.ts-v-glass strong { font-size:13px; } .ts-v-glass span { font-size:10px; }
.ts-v-border { display:grid; place-items:center; }
.ts-v-border-box { position:relative; width:min(150px,60%); height:72px; }
.ts-v-border-box>div { position:absolute; inset:0; box-sizing:border-box; background:color-mix(in srgb,var(--ts-accent) 22%,var(--ts-elevated)); outline:1px dashed var(--ts-muted); outline-offset:2px; }
.ts-v-border-edge { appearance:none; position:absolute; border:0; padding:0; display:grid; place-items:center; background:transparent; cursor:pointer; }
.ts-v-border-top,.ts-v-border-bottom { left:10%; right:10%; height:24px; translate:0 -50%; } .ts-v-border-top { top:0; } .ts-v-border-bottom { top:100%; }
.ts-v-border-left,.ts-v-border-right { top:10%; bottom:10%; width:24px; translate:-50% 0; } .ts-v-border-left { left:0; } .ts-v-border-right { left:100%; }
.ts-v-border-edge span { background:var(--ts-muted); opacity:.55; border:1px solid var(--ts-surface); border-radius:4px; width:22px; height:7px; }
.ts-v-border-left span,.ts-v-border-right span { width:7px;height:22px; }
.ts-v-border-edge[aria-pressed=true] span { opacity:1;background:var(--ts-accent); }
.ts-v-type { height:148px; padding:12px; }
.ts-v-type>div { overflow:auto; height:100%; overflow-wrap:anywhere; scrollbar-width:thin; overscroll-behavior:contain; }
.ts-v-type strong { display:block; font-size:1.6em; font-weight:inherit; line-height:1.05; margin-bottom:7px; }
.ts-v-overflow { padding:12px 22px; height:144px; background:repeating-conic-gradient(#332e3a 0% 25%,#292531 0% 50%) 0 0 / 16px 16px; }
.ts-v-overflow-frame { width:78%; height:88px; outline:1px dashed var(--ts-accent); border-radius:4px; background:color-mix(in srgb,var(--ts-surface) 72%,transparent); }
.ts-v-overflow-frame:focus-visible { outline:2px solid var(--ts-accent); }
.ts-v-overflow-content { width:140%; padding:4px; display:grid; gap:5px; }
.ts-v-overflow-content>div { display:flex; align-items:center; gap:5px; height:18px; border-radius:3px; background:color-mix(in srgb,var(--ts-accent) 18%,var(--ts-elevated)); padding:3px; }
.ts-v-overflow-content span { font-size:9px; color:var(--ts-muted); } .ts-v-overflow-content i { height:3px; width:35%; background:var(--ts-muted); border-radius:3px; opacity:.55; }
.ts-v-position { display:grid; place-items:center; height:116px; }
.ts-v-position-frame { position:relative; isolation:isolate; width:76%;height:80px; border:1px dashed var(--ts-muted); border-radius:4px; padding:16px; }
.ts-v-position-origin { position:absolute; top:16px;left:16px; width:48px;height:28px; border:1px dashed var(--ts-accent); opacity:.65; border-radius:4px; }
.ts-v-position-peer { position:absolute; top:32px;left:37%;width:50px;height:32px; z-index:2; background:var(--ts-hover); border:1px solid var(--ts-muted); border-radius:4px; }
.ts-v-position-item { position:relative; width:48px;height:28px; background:var(--ts-accent); border:1px solid var(--ts-text); border-radius:4px; translate:var(--v-nudge-x) var(--v-nudge-y); }
.ts-v-position[data-v-position-mode=anchored] .ts-v-position-item,.ts-v-position[data-v-position-mode=screen] .ts-v-position-item,.ts-v-position[data-v-position-mode=sticky] .ts-v-position-item { position:absolute; }
.ts-v-anchor-fields { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); grid-template-areas:'. top .' 'left center right' '. bottom .'; gap:5px; align-items:center; }
.ts-v-anchor-fields label:nth-child(1){grid-area:top}.ts-v-anchor-fields label:nth-child(2){grid-area:right}.ts-v-anchor-fields label:nth-child(3){grid-area:bottom}.ts-v-anchor-fields label:nth-child(4){grid-area:left}
.ts-v-anchor-fields::after { content:''; grid-area:center; border:1px dashed var(--ts-muted); border-radius:5px; height:42px; background:var(--ts-accent-soft); }
`]]
