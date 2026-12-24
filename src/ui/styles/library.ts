import type { StyleFragment } from './assemble'

/** Style Library, pack workbench, gallery, preview families, and dock presentation. */
export const libraryStyles: readonly StyleFragment[] = [
  // .ts-preset-library
  [5400, `
/* Themes → quick-style recipe library. */
.ts-preset-library { --ts-preset-card-bg:var(--lumiverse-fill-subtle,rgba(0,0,0,.08)); }
.ts-preset-categories { overflow-x:auto; scrollbar-width:none; }
.ts-preset-categories::-webkit-scrollbar { display:none; }
.ts-preset-categories button { appearance:none; display:inline-flex; align-items:center; gap:5px; min-height:31px; border:1px solid var(--ts-border); border-radius:99px; padding:5px 9px; background:var(--ts-preset-card-bg); color:var(--ts-muted); cursor:pointer; font:inherit; font-size:9px; }
.ts-preset-categories button span { color:var(--ts-accent); }
.ts-preset-categories button[aria-pressed="true"] { border-color:var(--ts-accent); background:var(--ts-accent-soft); color:var(--ts-text); }
.ts-preset-category-copy { display:flex; justify-content:space-between; gap:10px; align-items:baseline; margin:5px 1px 8px; }
.ts-preset-category-copy strong { font-size:11px; }
.ts-preset-category-copy span { color:var(--ts-muted); font-size:9px; text-align:right; }
.ts-preset-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }
.ts-preset-card { display:grid; grid-template-rows:92px minmax(0,1fr) auto; min-width:0; overflow:hidden; border:1px solid var(--ts-border); border-radius:10px; background:var(--ts-elevated); }
.ts-preset-card:hover { border-color:color-mix(in srgb,var(--ts-accent) 54%,var(--ts-border)); }
.ts-preset-preview { position:relative; overflow:hidden; border-bottom:1px solid var(--ts-border); background:linear-gradient(145deg,color-mix(in srgb,var(--ts-accent-soft) 40%,transparent),var(--lumiverse-bg-deep,#0e0b16)); --preview-accent:var(--ts-quick-accent,var(--ts-accent)); --preview-text:var(--ts-quick-text,var(--ts-text)); }
.ts-preset-card-copy { padding:8px 9px 6px; }
.ts-preset-card-copy strong { display:block; font-size:10px; }
.ts-preset-card-copy p { min-height:2.7em; margin:3px 0 5px; color:var(--ts-muted); font-size:8px; line-height:1.35; }
.ts-preset-card-copy span { color:var(--ts-dim); font-size:7px; text-transform:uppercase; letter-spacing:.06em; }
.ts-preset-card > .ts-btn { margin:0 8px 8px; min-height:30px; font-size:9px; }
.ts-preset-preview .ts-preview-avatar { position:absolute; left:13px; top:17px; width:38px; height:38px; border-radius:9px; background:linear-gradient(135deg,#3a637d,#b85a96); box-shadow:inset 0 0 0 1px rgba(255,255,255,.18); }
.ts-preset-preview .ts-preview-name { position:absolute; left:58px; top:17px; max-width:calc(100% - 68px); overflow:hidden; color:var(--ts-text); font-size:11px; font-weight:760; white-space:nowrap; }
.ts-preset-preview .ts-preview-line { position:absolute; left:58px; height:4px; border-radius:99px; background:color-mix(in srgb,var(--ts-text) 22%,transparent); }
.ts-preset-preview .ts-preview-line-a { top:38px; width:58%; }
.ts-preset-preview .ts-preview-line-b { top:48px; width:42%; }
.ts-preset-preview .ts-preview-meta { position:absolute; left:58px; bottom:13px; color:var(--ts-dim); font:6px/1.2 var(--lumiverse-font-mono,monospace); }
.ts-preset-preview[data-preset-preview="avatar-large"] .ts-preview-avatar { width:58px; height:58px; top:15px; border-radius:14px; }
.ts-preset-preview[data-preset-preview="avatar-large"] .ts-preview-name,.ts-preset-preview[data-preset-preview="avatar-large"] .ts-preview-line,.ts-preset-preview[data-preset-preview="avatar-large"] .ts-preview-meta { left:79px; }
.ts-preset-preview[data-preset-preview="avatar-fade"] .ts-preview-avatar { inset:0; width:100%; height:100%; border-radius:0; background:linear-gradient(to bottom,rgba(58,99,125,.95) 0%,rgba(184,90,150,.75) 46%,transparent 100%); }
.ts-preset-preview[data-preset-preview="avatar-fade"] .ts-preview-name { left:50%; top:auto; bottom:25px; max-width:90%; transform:translateX(-50%); font-family:Georgia,serif; font-size:13px; text-align:center; text-shadow:0 1px 5px rgba(0,0,0,.65); }
.ts-preset-preview[data-preset-preview="avatar-fade"] .ts-preview-line { display:none; }
.ts-preset-preview[data-preset-preview="avatar-fade"] .ts-preview-meta { display:block; left:50%; bottom:8px; transform:translateX(-50%); border-radius:99px; padding:3px 6px; background:rgba(0,0,0,.68); color:#eee8f5; white-space:nowrap; }
.ts-preset-preview[data-preset-preview="avatar-halo"] .ts-preview-avatar { border-radius:99px; box-shadow:0 0 0 2px var(--ts-quick-accent,#a98cff),0 0 16px color-mix(in srgb,var(--ts-quick-accent,#8b6cff) 65%,transparent); }
.ts-preset-preview[data-preset-preview="name-serif"] .ts-preview-name { left:14px; top:22px; font-family:Georgia,serif; font-size:24px; }
.ts-preset-preview[data-preset-preview="name-serif"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="name-serif"] .ts-preview-line,.ts-preset-preview[data-preset-preview="name-serif"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview="name-gradient"] .ts-preview-name { left:14px; top:23px; font-size:22px; background:linear-gradient(105deg,var(--ts-quick-accent,#f08bd8),var(--ts-quick-text,#8c7bff)); background-clip:text; -webkit-background-clip:text; color:transparent; }
.ts-preset-preview[data-preset-preview="name-gradient"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="name-gradient"] .ts-preview-line,.ts-preset-preview[data-preset-preview="name-gradient"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview="name-caps"] .ts-preview-name { left:14px; top:34px; font-size:8px; letter-spacing:2px; text-transform:uppercase; color:var(--ts-muted); }
.ts-preset-preview[data-preset-preview="name-caps"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="name-caps"] .ts-preview-line,.ts-preset-preview[data-preset-preview="name-caps"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview="message-prose"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="message-prose"] .ts-preview-name,.ts-preset-preview[data-preset-preview="message-prose"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview="message-prose"] .ts-preview-line { left:14px; height:5px; }
.ts-preset-preview[data-preset-preview="message-prose"] .ts-preview-line-a { top:29px; width:78%; }
.ts-preset-preview[data-preset-preview="message-prose"] .ts-preview-line-b { top:43px; width:64%; }
.ts-preset-preview[data-preset-preview="message-media-wide"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="message-media-wide"] .ts-preview-name,.ts-preset-preview[data-preset-preview="message-media-wide"] .ts-preview-line,.ts-preset-preview[data-preset-preview="message-media-wide"] .ts-preview-meta,.ts-preset-preview[data-preset-preview="message-media-inset"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="message-media-inset"] .ts-preview-name,.ts-preset-preview[data-preset-preview="message-media-inset"] .ts-preview-line,.ts-preset-preview[data-preset-preview="message-media-inset"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview="message-media-wide"]::after { content:''; position:absolute; left:12px; right:12px; top:13px; bottom:13px; border-radius:8px; background:linear-gradient(135deg,#232937 0 33%,#596271 33% 58%,#1a1f2a 58%); box-shadow:inset 0 0 0 1px rgba(255,255,255,.12); }
.ts-preset-preview[data-preset-preview="message-media-inset"]::after { content:''; position:absolute; width:72%; left:14%; top:15px; bottom:15px; border-radius:10px; background:linear-gradient(135deg,#252b38,#626b79 50%,#1c2029); box-shadow:0 8px 18px rgba(0,0,0,.34),inset 0 0 0 1px rgba(255,255,255,.14); }
.ts-preset-preview[data-preset-preview="message-soft"]::before { content:''; position:absolute; inset:13px; border:1px solid var(--ts-border); border-radius:10px; background:rgba(255,255,255,.045); }
.ts-preset-preview[data-preset-preview="message-soft"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="message-soft"] .ts-preview-name,.ts-preset-preview[data-preset-preview="message-soft"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview="message-soft"] .ts-preview-line { left:26px; z-index:1; }
.ts-preset-preview[data-preset-preview="meta-caps"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="meta-caps"] .ts-preview-name,.ts-preset-preview[data-preset-preview="meta-caps"] .ts-preview-line { display:none; }
.ts-preset-preview[data-preset-preview="meta-caps"] .ts-preview-meta { left:14px; bottom:auto; top:38px; letter-spacing:1.7px; font-size:8px; }
.ts-preset-preview[data-preset-preview="meta-pill"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="meta-pill"] .ts-preview-name,.ts-preset-preview[data-preset-preview="meta-pill"] .ts-preview-line { display:none; }
.ts-preset-preview[data-preset-preview="meta-pill"] .ts-preview-meta { left:14px; bottom:auto; top:31px; border-radius:99px; padding:7px 9px; background:var(--ts-accent-soft); color:var(--ts-muted); font-size:7px; }
.ts-preset-preview[data-preset-preview="bubble-glass"]::before,.ts-preset-preview[data-preset-preview="bubble-outline"]::before { content:''; position:absolute; inset:11px; border-radius:15px; }
.ts-preset-preview[data-preset-preview="bubble-glass"]::before { border:1px solid rgba(255,255,255,.12); background:rgba(20,18,29,.58); box-shadow:0 12px 25px rgba(0,0,0,.28); }
.ts-preset-preview[data-preset-preview="bubble-outline"]::before { border:1px solid rgba(184,168,255,.42); }
.ts-preset-preview[data-preset-preview^="bubble-"] .ts-preview-avatar { width:24px; height:24px; left:23px; top:24px; z-index:1; }
.ts-preset-preview[data-preset-preview^="bubble-"] .ts-preview-name { left:53px; top:23px; z-index:1; font-size:8px; }
.ts-preset-preview[data-preset-preview^="bubble-"] .ts-preview-line { left:23px; z-index:1; }
.ts-preset-preview[data-preset-preview^="bubble-"] .ts-preview-line-a { top:56px; width:62%; }
.ts-preset-preview[data-preset-preview^="bubble-"] .ts-preview-line-b { display:none; }
.ts-preset-preview[data-preset-preview^="bubble-"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview^="actions-"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview^="actions-"] .ts-preview-name,.ts-preset-preview[data-preset-preview^="actions-"] .ts-preview-line,.ts-preset-preview[data-preset-preview^="actions-"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview^="actions-"]::before { content:'•••'; position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); min-width:74px; border-radius:999px; padding:9px 13px; color:var(--ts-muted); text-align:center; font:700 10px/1 var(--lumiverse-font-family,system-ui,sans-serif); letter-spacing:5px; }
.ts-preset-preview[data-preset-preview="actions-glass"]::before { border:1px solid rgba(255,255,255,.14); background:rgba(23,19,31,.64); box-shadow:0 8px 18px rgba(0,0,0,.24); backdrop-filter:blur(8px); }
.ts-preset-preview[data-preset-preview="actions-quiet"]::before { border:1px solid rgba(255,255,255,.08); background:rgba(255,255,255,.035); opacity:.72; }
.ts-preset-preview[data-preset-preview="input-glass"]::before,.ts-preset-preview[data-preset-preview="input-compact"]::before { content:''; position:absolute; left:12px; right:12px; bottom:17px; height:34px; border-radius:12px; border:1px solid var(--ts-border); }
.ts-preset-preview[data-preset-preview="input-glass"]::before { background:rgba(23,19,31,.78); box-shadow:0 12px 22px rgba(0,0,0,.28); }
.ts-preset-preview[data-preset-preview="input-compact"]::before { height:25px; bottom:22px; border-radius:9px; background:rgba(255,255,255,.035); }
.ts-preset-preview[data-preset-preview="input-jewel-send"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="input-jewel-send"] .ts-preview-name,.ts-preset-preview[data-preset-preview="input-jewel-send"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview="input-jewel-send"]::before { content:''; position:absolute; left:14px; right:58px; bottom:25px; height:22px; border:1px solid var(--ts-border); border-radius:8px; background:rgba(255,255,255,.025); }
.ts-preset-preview[data-preset-preview="input-jewel-send"]::after { content:'➤'; position:absolute; right:16px; bottom:17px; display:grid; place-items:center; width:36px; height:36px; border-radius:999px; border:1px solid rgba(174,183,195,.5); background:#29313b; color:#f4f7fb; font:700 12px/1 system-ui,sans-serif; box-shadow:0 4px 12px rgba(0,0,0,.26); }
.ts-preset-preview[data-preset-preview="input-jewel-send"] .ts-preview-line { display:none; }
.ts-preset-preview[data-preset-preview^="input-"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview^="input-"] .ts-preview-name,.ts-preset-preview[data-preset-preview^="input-"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview^="input-"] .ts-preview-line { left:25px; bottom:31px; top:auto; z-index:1; width:58%; height:3px; }
.ts-preset-preview[data-preset-preview^="input-"] .ts-preview-line-b { display:none; }
`],

  // .ts-preset-categories
  [7100, `
@media (max-width: 600px) {
  .ts-preset-categories { margin-inline: -2px; }
}
`],

  // .ts-preset-categories
  [7500, `
/* Quick Styles are a gallery, not a sideways timeline. */
.ts-preset-categories { padding-bottom:3px; }
.ts-preset-grid { align-items:stretch; }
`],

  // .ts-preset-grid
  [7900, `
@media (max-width: 600px) {
  .ts-preset-grid { grid-template-columns:1fr; }
}
`],

  // .ts-preset-categories
  [8600, `
/* Core galleries wrap; sideways scrolling belongs to timelines, not presets. */
.ts-preset-categories { display:flex; flex-wrap:wrap; overflow:visible; gap:5px; padding:2px 0 5px; }
.ts-preset-categories button { flex:0 1 auto; }
`],

  // .ts-preset-preview[data-preset-preview^="prose-"]
  [8800, `
/* Tiny prose previews for the new MessageContent starter looks. */
.ts-preset-preview[data-preset-preview^="prose-"] { padding:12px 14px; }
.ts-preset-preview[data-preset-preview^="prose-"] .ts-preview-avatar,
.ts-preset-preview[data-preset-preview^="prose-"] .ts-preview-name,
.ts-preset-preview[data-preset-preview^="prose-"] .ts-preview-line,
.ts-preset-preview[data-preset-preview^="prose-"] .ts-preview-meta {
  display:none;
}
.ts-preset-preview[data-preset-preview="prose-h1"]::after { content:'Chapter One'; font:700 22px/1.1 Georgia,serif; background:linear-gradient(105deg,var(--ts-quick-text,#f0c8df),var(--ts-quick-accent,#a98cff)); -webkit-background-clip:text; background-clip:text; color:transparent; }
.ts-preset-preview[data-preset-preview="prose-h2"]::after { content:'A quieter heading'; color:#d9c8f2; font:700 17px/1.2 Georgia,serif; }
.ts-preset-preview[data-preset-preview="prose-h3"]::after { content:'Third-level heading'; color:#cbbbe2; font:700 14px/1.22 Georgia,serif; }
.ts-preset-preview[data-preset-preview="prose-h4"]::after { content:'SMALL SECTION LABEL'; color:#bcaad8; font:800 10px/1.25 var(--lumiverse-font-family,system-ui,sans-serif); letter-spacing:.8px; }
.ts-preset-preview[data-preset-preview="prose-p"]::after { content:'A paragraph with enough room to breathe, without changing the entire message surface.'; color:var(--ts-muted); font:10px/1.65 var(--lumiverse-font-family,system-ui,sans-serif); }
.ts-preset-preview[data-preset-preview="prose-code"]::after { content:'const cute = true;'; display:block; border:1px solid rgba(255,255,255,.1); border-radius:8px; padding:9px; background:rgba(11,10,18,.68); color:#ddd6e8; font:9px/1.4 var(--lumiverse-font-mono,monospace); }
.ts-preset-preview[data-preset-preview="prose-bold"]::after { content:'Important words'; color:#d8c3ff; font:800 15px/1.2 var(--lumiverse-font-family,system-ui,sans-serif); }
.ts-preset-preview[data-preset-preview="prose-italic"]::after { content:'a quieter aside…'; color:#cbc1d8; opacity:.78; font:italic 14px/1.2 Georgia,serif; letter-spacing:.18px; }
`],

  // .ts-preset-preview[data-preset-preview="avatar-hero-left"] .ts-preview-avatar
  [9700, `
/* Quick-style hero family previews. */
.ts-preset-preview[data-preset-preview="avatar-hero-left"] .ts-preview-avatar,
.ts-preset-preview[data-preset-preview="avatar-hero-soft"] .ts-preview-avatar {
  inset:0;
  width:100%;
  height:100%;
  border-radius:0;
}
.ts-preset-preview[data-preset-preview="avatar-hero-left"] .ts-preview-avatar { background:linear-gradient(to bottom,rgba(38,86,111,.98),rgba(153,72,127,.7) 50%,transparent 100%); }
.ts-preset-preview[data-preset-preview="avatar-hero-left"] .ts-preview-name { left:13px; top:auto; bottom:25px; max-width:80%; font-family:Georgia,serif; font-size:13px; text-shadow:0 1px 5px rgba(0,0,0,.65); }
.ts-preset-preview[data-preset-preview="avatar-hero-left"] .ts-preview-meta { left:13px; bottom:7px; border-radius:99px; padding:3px 6px; background:rgba(0,0,0,.65); }
.ts-preset-preview[data-preset-preview="avatar-hero-left"] .ts-preview-line { display:none; }
.ts-preset-preview[data-preset-preview="avatar-hero-soft"] .ts-preview-avatar { background:linear-gradient(to bottom,rgba(72,102,123,.92),rgba(133,87,143,.55) 55%,transparent 100%); }
.ts-preset-preview[data-preset-preview="avatar-hero-soft"] .ts-preview-name { left:50%; top:auto; bottom:24px; transform:translateX(-50%); font-family:Georgia,serif; font-size:12px; }
.ts-preset-preview[data-preset-preview="avatar-hero-soft"] .ts-preview-meta { left:50%; bottom:7px; transform:translateX(-50%); border-radius:99px; padding:3px 6px; background:rgba(0,0,0,.58); }
.ts-preset-preview[data-preset-preview="avatar-hero-soft"] .ts-preview-line { display:none; }
.ts-preset-preview[data-preset-preview="avatar-backdrop"]::before { content:''; position:absolute; inset:0; background:linear-gradient(to bottom,rgba(73,84,117,.33),transparent),radial-gradient(circle at 65% 32%,rgba(171,116,195,.28),transparent 58%); opacity:.8; }
.ts-preset-preview[data-preset-preview="avatar-backdrop"] .ts-preview-avatar { width:34px; height:34px; top:24px; left:18px; z-index:1; border-radius:10px; }
.ts-preset-preview[data-preset-preview="avatar-backdrop"] .ts-preview-name { left:60px; top:27px; z-index:1; }
.ts-preset-preview[data-preset-preview="avatar-backdrop"] .ts-preview-line { left:60px; z-index:1; }
.ts-preset-preview[data-preset-preview="avatar-backdrop"] .ts-preview-meta { left:60px; z-index:1; }
.ts-preset-preview[data-preset-preview="avatar-scene-backdrop"]::before { content:''; position:absolute; inset:0; background:linear-gradient(90deg,rgba(47,69,86,.94),rgba(122,69,108,.92)); opacity:1; }
.ts-preset-preview[data-preset-preview="avatar-scene-backdrop"]::after { content:''; position:absolute; left:0; right:0; bottom:0; height:58%; background:linear-gradient(to bottom,transparent,rgba(0,0,0,.52)); }
.ts-preset-preview[data-preset-preview="avatar-scene-backdrop"] .ts-preview-avatar { width:34px; height:34px; top:24px; left:18px; z-index:2; border-radius:10px; box-shadow:0 2px 10px rgba(0,0,0,.38); }
.ts-preset-preview[data-preset-preview="avatar-scene-backdrop"] .ts-preview-name { left:60px; top:27px; z-index:2; color:#fff; text-shadow:0 1px 5px rgba(0,0,0,.72); }
.ts-preset-preview[data-preset-preview="avatar-scene-backdrop"] .ts-preview-line { left:60px; z-index:2; background:rgba(255,255,255,.34); }
.ts-preset-preview[data-preset-preview="avatar-scene-backdrop"] .ts-preview-meta { left:60px; z-index:2; color:rgba(255,255,255,.72); }
/* Whole-prose suites get mini composition previews instead of pretending one
   token is the entire recipe. */
.ts-preset-preview[data-preset-preview^="prose-suite-"] .ts-preview-avatar,
.ts-preset-preview[data-preset-preview^="prose-suite-"] .ts-preview-name,
.ts-preset-preview[data-preset-preview^="prose-suite-"] .ts-preview-line,
.ts-preset-preview[data-preset-preview^="prose-suite-"] .ts-preview-meta {
  display:none;
}
.ts-preset-preview[data-preset-preview^="prose-suite-"]::before { position:absolute; left:12px; right:12px; top:12px; content:'CHAPTER TITLE'; font-size:11px; font-weight:800; letter-spacing:.7px; }
.ts-preset-preview[data-preset-preview^="prose-suite-"]::after { position:absolute; left:12px; right:12px; top:35px; content:'Section headingA Small prose rhythm with emphasis.A  const style = cute;'; white-space:pre-line; color:var(--ts-muted); font-size:8px; line-height:1.8; }
.ts-preset-preview[data-preset-preview="prose-suite-editorial"]::before { color:#efe7f7; font-family:Georgia,serif; letter-spacing:0; }
.ts-preset-preview[data-preset-preview="prose-suite-editorial"]::after { font-family:Georgia,serif; }
.ts-preset-preview[data-preset-preview="prose-suite-neon"]::before { background:linear-gradient(90deg,var(--ts-quick-accent,#f16bd7),var(--ts-quick-text,#8e8cff)); -webkit-background-clip:text; background-clip:text; color:transparent; text-shadow:0 0 10px rgba(160,92,255,.25); }
.ts-preset-preview[data-preset-preview="prose-suite-terminal"]::before { color:#c9ffd8; font-family:var(--lumiverse-font-mono,monospace); letter-spacing:1.4px; }
.ts-preset-preview[data-preset-preview="prose-suite-terminal"]::after { color:#b4c5ba; font-family:var(--lumiverse-font-mono,monospace); }
`],

  // .ts-preset-subsection
  [10000, `
.ts-preset-subsection { margin-top:11px; }
.ts-preset-subheading { display:flex; justify-content:space-between; align-items:center; gap:8px; margin:0 1px 6px; }
.ts-preset-subheading strong { color:var(--ts-text); font-size:9px; letter-spacing:.04em; text-transform:uppercase; }
.ts-preset-subheading span { display:grid; place-items:center; min-width:20px; height:18px; border-radius:999px; background:var(--lumiverse-fill-subtle,rgba(255,255,255,.04)); color:var(--ts-dim); font-size:7px; }
.ts-preset-card-actions { display:grid; grid-template-columns:minmax(0,1fr) 34px; gap:6px; padding:0 8px 8px; }
.ts-preset-card-actions .ts-btn { margin:0; min-height:31px; }
.ts-preset-card-actions .ts-btn-icon { width:34px; padding:0; }
.ts-preset-card-actions svg { width:14px; height:14px; }
.ts-preset-card:hover { box-shadow:0 0 0 1px color-mix(in srgb,var(--ts-quick-accent,var(--ts-accent)) 20%,transparent); }
.ts-preset-card[data-preset-applied="true"] { border-color:color-mix(in srgb,var(--ts-quick-accent,var(--ts-accent)) 38%,var(--ts-border)); }
.ts-preset-card-title { display:flex; align-items:center; justify-content:space-between; gap:7px; }
.ts-preset-card-title .ts-chip { flex:none; font-size:7px; }
.ts-preset-reset:not(:disabled) { color:var(--ts-muted); }
.ts-preset-reset:not(:disabled):hover { color:var(--ts-text); border-color:var(--ts-accent); }
`],

  // .ts-preset-preview[data-preset-preview^="prose-headings-"]
  [10400, `
/* Coordinated H1-H4 Quick Style previews. Each card is a full heading system. */
.ts-preset-preview[data-preset-preview^="prose-headings-"] { padding:10px 12px; }
.ts-preset-preview[data-preset-preview^="prose-headings-"] .ts-preview-avatar { display:none; }
.ts-preset-preview[data-preset-preview^="prose-headings-"] .ts-preview-name,
.ts-preset-preview[data-preset-preview^="prose-headings-"] .ts-preview-line,
.ts-preset-preview[data-preset-preview^="prose-headings-"] .ts-preview-meta {
  display:block;
  position:absolute;
  left:12px;
  right:12px;
  width:auto;
  height:auto;
  transform:none;
  background:none;
  border:0;
  padding:0;
}
.ts-preset-preview[data-preset-preview^="prose-headings-"] .ts-preview-name { top:10px; font-size:0; }
.ts-preset-preview[data-preset-preview^="prose-headings-"] .ts-preview-name::before { content:'H1 · Chapter'; }
.ts-preset-preview[data-preset-preview^="prose-headings-"] .ts-preview-line-a { top:37px; }
.ts-preset-preview[data-preset-preview^="prose-headings-"] .ts-preview-line-a::before { content:'H2 · Section'; }
.ts-preset-preview[data-preset-preview^="prose-headings-"] .ts-preview-line-b { top:56px; }
.ts-preset-preview[data-preset-preview^="prose-headings-"] .ts-preview-line-b::before { content:'H3 · Minor heading'; }
.ts-preset-preview[data-preset-preview^="prose-headings-"] .ts-preview-meta { top:74px; bottom:auto; font-size:0; }
.ts-preset-preview[data-preset-preview^="prose-headings-"] .ts-preview-meta::before { content:'H4 · LABEL'; }
.ts-preset-preview[data-preset-preview="prose-headings-editorial"] .ts-preview-name::before { font:700 19px/1 Georgia,serif; background:linear-gradient(90deg,var(--ts-quick-text),var(--ts-quick-accent)); -webkit-background-clip:text; background-clip:text; color:transparent; }
.ts-preset-preview[data-preset-preview="prose-headings-editorial"] .ts-preview-line-a::before { color:var(--ts-quick-accent); font:700 13px/1 Georgia,serif; }
.ts-preset-preview[data-preset-preview="prose-headings-editorial"] .ts-preview-line-b::before { color:color-mix(in srgb,var(--ts-quick-text) 78%,transparent); font:700 10px/1 Georgia,serif; }
.ts-preset-preview[data-preset-preview="prose-headings-editorial"] .ts-preview-meta::before { color:color-mix(in srgb,var(--ts-quick-accent) 70%,var(--ts-quick-text)); font:800 7px/1 system-ui,sans-serif; letter-spacing:1px; }
.ts-preset-preview[data-preset-preview="prose-headings-terminal"] :is(.ts-preview-name,.ts-preview-line,.ts-preview-meta)::before { font-family:var(--lumiverse-font-mono,monospace); }
.ts-preset-preview[data-preset-preview="prose-headings-terminal"] .ts-preview-name::before { color:var(--ts-quick-text); font-size:15px; font-weight:800; letter-spacing:1px; }
.ts-preset-preview[data-preset-preview="prose-headings-terminal"] .ts-preview-line-a::before { color:var(--ts-quick-accent); font-size:10px; font-weight:700; }
.ts-preset-preview[data-preset-preview="prose-headings-terminal"] .ts-preview-line-b::before { color:color-mix(in srgb,var(--ts-quick-text) 70%,transparent); font-size:8px; }
.ts-preset-preview[data-preset-preview="prose-headings-terminal"] .ts-preview-meta::before { color:color-mix(in srgb,var(--ts-quick-accent) 72%,transparent); font-size:7px; letter-spacing:1px; }
.ts-preset-preview[data-preset-preview="prose-headings-neon"] .ts-preview-name::before { background:linear-gradient(90deg,var(--ts-quick-accent),var(--ts-quick-text)); -webkit-background-clip:text; background-clip:text; color:transparent; font:850 16px/1 system-ui,sans-serif; letter-spacing:1px; text-shadow:0 0 9px color-mix(in srgb,var(--ts-quick-accent) 45%,transparent); }
.ts-preset-preview[data-preset-preview="prose-headings-neon"] .ts-preview-line-a::before { color:var(--ts-quick-accent); font:800 10px/1 system-ui,sans-serif; text-transform:uppercase; letter-spacing:.8px; }
.ts-preset-preview[data-preset-preview="prose-headings-neon"] .ts-preview-line-b::before { color:color-mix(in srgb,var(--ts-quick-text) 82%,var(--ts-quick-accent)); font:800 8px/1 system-ui,sans-serif; }
.ts-preset-preview[data-preset-preview="prose-headings-neon"] .ts-preview-meta::before { color:color-mix(in srgb,var(--ts-quick-accent) 70%,transparent); font:800 7px/1 system-ui,sans-serif; letter-spacing:1.1px; }
.ts-preset-preview[data-preset-preview="prose-headings-minimal"] .ts-preview-name::before { color:var(--ts-quick-text); font:760 17px/1 system-ui,sans-serif; }
.ts-preset-preview[data-preset-preview="prose-headings-minimal"] .ts-preview-line-a::before { color:color-mix(in srgb,var(--ts-quick-text) 88%,transparent); font:720 11px/1 system-ui,sans-serif; }
.ts-preset-preview[data-preset-preview="prose-headings-minimal"] .ts-preview-line-b::before { color:color-mix(in srgb,var(--ts-quick-text) 72%,transparent); font:680 9px/1 system-ui,sans-serif; }
.ts-preset-preview[data-preset-preview="prose-headings-minimal"] .ts-preview-meta::before { color:color-mix(in srgb,var(--ts-quick-text) 58%,transparent); font:760 7px/1 system-ui,sans-serif; letter-spacing:.8px; }
`],

  // .ts-preset-grid-compact
  [11600, `
.ts-preset-grid-compact { grid-template-columns:repeat(2,minmax(0,1fr)); }
.ts-library-context-note,
.ts-library-audit {
  display:grid;
  grid-template-columns:minmax(0,1fr) auto;
  gap:10px;
  align-items:center;
  margin:9px 0;
  border:1px solid color-mix(in srgb,var(--ts-accent) 28%,var(--ts-border));
  border-radius:10px;
  padding:9px 10px;
  background:var(--ts-accent-soft);
}
.ts-library-context-note { grid-template-columns:1fr; }
.ts-library-context-note strong,.ts-library-audit strong { display:block; font-size:10px; }
.ts-library-context-note span,.ts-library-audit span:not(.ts-chip) { display:block; margin-top:2px; color:var(--ts-muted); font-size:8px; line-height:1.4; }
.ts-library-empty-cta { width:100%; margin-top:8px; border:1px dashed var(--ts-border); border-radius:10px; padding:18px 12px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.08)); color:var(--ts-muted); cursor:pointer; font:inherit; font-size:10px; }
.ts-library-empty-cta:hover { border-color:var(--ts-accent); color:var(--ts-text); }
`],

  // .ts-style-library-root
  [11800, `
.ts-style-library-root {
  --ts-surface:var(--lumiverse-bg,#1c1826);
  --ts-elevated:var(--lumiverse-bg-elevated,#231e30);
  --ts-hover:var(--lumiverse-bg-hover,#2d283a);
  --ts-border:var(--lumiverse-border,rgba(147,112,219,.18));
  --ts-text:var(--lumiverse-text,rgba(255,255,255,.9));
  --ts-muted:var(--lumiverse-text-muted,rgba(255,255,255,.62));
  --ts-dim:var(--lumiverse-text-dim,rgba(255,255,255,.4));
  --ts-accent:var(--lumiverse-primary,#9370db);
  --ts-accent-soft:var(--lumiverse-primary-015,rgba(147,112,219,.15));
  position:fixed;
  inset:0;
  z-index:2147483647;
  color:var(--ts-text);
  font-family:var(--lumiverse-font-family,system-ui,sans-serif);
  font-size:calc(13px * var(--lumiverse-font-scale,1));
}
.ts-style-library-root[hidden] { display:none!important; }
.ts-style-library-root *,.ts-style-library-root *::before,.ts-style-library-root *::after { box-sizing:border-box; }
.ts-style-library-backdrop { position:absolute; inset:0; backdrop-filter:blur(3px); -webkit-backdrop-filter:blur(3px); }
.ts-style-library-modal { position:absolute; display:grid; grid-template-rows:auto auto minmax(0,1fr); min-width:0; overflow:hidden; background:color-mix(in srgb,var(--ts-surface) 96%,transparent); }
.ts-style-library-head { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:12px; align-items:start; padding:16px 18px 13px; border-bottom:1px solid var(--ts-border); background:var(--ts-elevated); }
.ts-style-library-head .ts-kicker { margin-bottom:3px; }
.ts-style-library-head h2 { margin:0; font-size:20px; line-height:1.1; font-weight:760; }
.ts-style-library-head > div > span { display:block; margin-top:4px; color:var(--ts-muted); font-size:9px; }
.ts-style-library-head .ts-btn-icon { width:34px; height:34px; }
.ts-style-library-toolbar { display:grid; gap:8px; padding:11px 16px; border-bottom:1px solid var(--ts-border); background:color-mix(in srgb,var(--ts-elevated) 88%,transparent); }
.ts-library-search { display:grid; grid-template-columns:auto minmax(0,1fr); gap:9px; align-items:center; }
.ts-library-search > span,.ts-library-layout-filter > span { color:var(--ts-dim); font-size:8px; font-weight:750; letter-spacing:.08em; text-transform:uppercase; }
.ts-library-filter-row { display:flex; flex-wrap:wrap; gap:5px; }
.ts-library-filter-row button { appearance:none; border:1px solid var(--ts-border); border-radius:999px; padding:5px 9px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.08)); color:var(--ts-muted); cursor:pointer; font:inherit; font-size:8px; }
.ts-library-filter-row button:hover { color:var(--ts-text); border-color:color-mix(in srgb,var(--ts-accent) 48%,var(--ts-border)); }
.ts-library-filter-row button[aria-pressed="true"] { color:var(--ts-text); border-color:var(--ts-accent); background:var(--ts-accent-soft); }
.ts-library-family-row { max-height:66px; overflow-y:auto; scrollbar-width:thin; }
.ts-library-layout-filter { display:grid; grid-template-columns:auto minmax(0,1fr); gap:9px; align-items:center; }
.ts-style-library-toolbar .ts-quick-builder { margin:1px 0 0; padding:8px 9px; }
.ts-style-library-toolbar .ts-quick-builder-head { margin-bottom:6px; }
.ts-style-library-toolbar .ts-recent { display:none; }
.ts-style-library-scroll { min-height:0; overflow:auto; padding:15px 16px 24px; overscroll-behavior:contain; touch-action:pan-y; -webkit-overflow-scrolling:touch; }
.ts-library-group + .ts-library-group { margin-top:18px; }
.ts-library-group-head { display:flex; align-items:center; justify-content:space-between; gap:10px; margin:0 2px 8px; }
.ts-library-group-head strong { font-size:11px; }
.ts-library-group-head span { min-width:24px; border-radius:99px; padding:2px 6px; background:var(--lumiverse-fill-subtle,rgba(255,255,255,.04)); color:var(--ts-dim); text-align:center; font-size:8px; }
.ts-style-library-modal .ts-preset-grid { grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; }
.ts-style-library-modal .ts-preset-card { grid-template-rows:112px minmax(0,1fr) auto; }
.ts-library-targets { display:grid; gap:2px; margin-top:6px; min-width:0; }
.ts-preset-card-copy .ts-library-targets span { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-muted); font-size:7px; line-height:1.35; text-transform:none; letter-spacing:0; }
.ts-preset-card-copy .ts-library-targets b { color:var(--ts-dim); font-size:6.5px; font-weight:800; letter-spacing:.06em; text-transform:uppercase; }
.ts-library-badges { display:flex!important; flex-wrap:wrap; gap:4px; margin-top:5px; }
.ts-library-badge { display:inline-flex!important; width:auto!important; margin:0!important; border:1px solid var(--ts-border); border-radius:999px; padding:2px 5px!important; color:var(--ts-dim)!important; font-size:6.5px!important; font-weight:700; letter-spacing:.04em!important; line-height:1!important; text-transform:uppercase; }
.ts-library-family { color:var(--ts-text)!important; border-color:color-mix(in srgb,var(--ts-accent) 35%,var(--ts-border)); background:var(--ts-accent-soft); }
.ts-library-empty { display:grid; place-items:center; min-height:220px; border:1px dashed var(--ts-border); border-radius:14px; padding:24px; text-align:center; }
.ts-library-empty strong { font-size:13px; }
.ts-library-empty span { max-width:460px; margin-top:5px; color:var(--ts-muted); font-size:9px; line-height:1.5; }
.ts-library-audit { margin:0 0 13px; }
@media (max-width: 860px) {
  .ts-style-library-modal .ts-preset-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
}
`],

  // .ts-preset-grid-compact
  [12000, `
@media (max-width: 600px) {
  .ts-preset-grid-compact { grid-template-columns:1fr; }
  .ts-style-library-head { padding:13px 13px 10px; }
  .ts-style-library-head h2 { font-size:17px; }
  .ts-style-library-head > div > span { font-size:8px; }
  .ts-style-library-toolbar { padding:9px 11px; gap:7px; }
  .ts-library-search { grid-template-columns:1fr; gap:4px; }
  .ts-library-layout-filter { grid-template-columns:1fr; gap:5px; }
  .ts-library-family-row { flex-wrap:wrap; overflow-x:hidden; overflow-y:auto; max-height:88px; padding-bottom:2px; scrollbar-width:none; }
  .ts-library-family-row::-webkit-scrollbar { display:none; }
  .ts-style-library-scroll { padding:11px 10px 20px; scrollbar-width:none; }
  .ts-style-library-scroll::-webkit-scrollbar { display:none; }
  .ts-style-library-modal .ts-preset-grid { grid-template-columns:1fr; }
  .ts-style-library-modal .ts-preset-card { grid-template-rows:104px minmax(0,1fr) auto; }
}
.ts-library-view-row { display:flex; flex-wrap:wrap; gap:5px; }
.ts-library-view-row button { appearance:none; border:1px solid var(--ts-border); border-radius:999px; padding:5px 10px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.08)); color:var(--ts-muted); cursor:pointer; font:inherit; font-size:8px; }
.ts-library-view-row button[aria-pressed="true"] { border-color:var(--ts-accent); background:var(--ts-accent-soft); color:var(--ts-text); }
.ts-pack-group { margin-bottom:18px; }
.ts-pack-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
.ts-pack-card { position:relative; min-width:0; overflow:hidden; border:1px solid color-mix(in srgb,var(--ts-accent) 24%,var(--ts-border)); border-radius:12px; background:var(--ts-elevated); }
.ts-pack-card:hover { border-color:color-mix(in srgb,var(--ts-accent) 58%,var(--ts-border)); }
.ts-pack-open { appearance:none; display:grid; grid-template-columns:minmax(150px,.9fr) minmax(0,1.1fr); width:100%; min-height:152px; padding:0; border:0; background:transparent; color:inherit; text-align:left; cursor:pointer; font:inherit; }
.ts-pack-copy { display:flex; flex-direction:column; justify-content:center; min-width:0; padding:14px 44px 14px 14px; }
.ts-pack-copy > div { display:flex; align-items:center; gap:7px; flex-wrap:wrap; }
.ts-pack-copy strong { font-size:14px; }
.ts-pack-copy p { margin:7px 0 9px; color:var(--ts-muted); font-size:9px; line-height:1.45; }
.ts-pack-copy > span { color:var(--ts-dim); font-size:7px; font-weight:720; letter-spacing:.06em; text-transform:uppercase; }
.ts-pack-favorite { position:absolute; top:9px; right:9px; width:30px; height:30px; z-index:2; }
.ts-pack-preview { position:relative; min-width:0; overflow:hidden; border-right:1px solid var(--ts-border); background:linear-gradient(145deg,color-mix(in srgb,var(--ts-quick-accent,var(--ts-accent)) 13%,#09090c),#07070a 64%); }
.ts-pack-preview::before { content:''; position:absolute; inset:0; opacity:.34; background-image:radial-gradient(circle,currentColor .7px,transparent .9px); background-size:10px 10px; color:var(--ts-quick-accent,var(--ts-accent)); }
.ts-pack-preview > strong { position:absolute; left:14px; bottom:30px; z-index:2; color:var(--ts-quick-text,var(--ts-text)); font:900 18px/1 Georgia,serif; letter-spacing:.04em; }
.ts-pack-preview > small { position:absolute; left:14px; right:10px; bottom:12px; z-index:2; color:color-mix(in srgb,var(--ts-quick-text,var(--ts-text)) 72%,transparent); font-size:7px; text-transform:uppercase; letter-spacing:.08em; }
.ts-pack-panel { position:absolute; display:block; border:1px solid color-mix(in srgb,var(--ts-quick-accent,var(--ts-accent)) 68%,var(--ts-border)); background:rgba(255,255,255,.035); }
.ts-pack-panel-a { left:13px; top:13px; width:45%; height:54px; transform:skewX(-7deg); }
.ts-pack-panel-b { right:13px; top:24px; width:31%; height:68px; border-width:2px; }
.ts-pack-detail { grid-template-rows:auto minmax(0,1fr); }
.ts-pack-detail-head { align-items:center; }
.ts-pack-head-title { display:flex; align-items:flex-start; gap:10px; min-width:0; }
.ts-pack-head-title .ts-btn-icon { flex:none; }
/* roomy side; persistent pack controls live in their own independently
   scrolling rail instead of pushing every recipe below palette/asset chrome. */
.ts-pack-workspace { display:grid; grid-template-columns:minmax(0,1fr) 286px; min-width:0; min-height:0; overflow:hidden; }
.ts-pack-main { min-width:0; min-height:0; overflow:auto; overscroll-behavior:contain; touch-action:pan-y; -webkit-overflow-scrolling:touch; scrollbar-width:thin; }
.ts-pack-sidebar { min-width:0; min-height:0; overflow:auto; overscroll-behavior:contain; border-left:1px solid var(--ts-border); padding:11px; background:color-mix(in srgb,var(--ts-elevated) 92%,var(--ts-surface)); scrollbar-width:thin; }
.ts-pack-sidebar-inner { display:grid; gap:9px; }
.ts-pack-side-actions,.ts-pack-side-section { border:1px solid color-mix(in srgb,var(--ts-accent) 22%,var(--ts-border)); border-radius:10px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.07)); }
.ts-pack-side-actions { padding:10px; }
.ts-pack-side-heading { display:flex; align-items:flex-start; justify-content:space-between; gap:8px; }
.ts-pack-side-heading > div { display:grid; gap:2px; min-width:0; }
.ts-pack-side-heading .ts-kicker { margin:0; }
.ts-pack-side-heading strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:11px; }
.ts-pack-side-actions > p { margin:8px 1px 0; color:var(--ts-muted); font-size:7.5px; line-height:1.42; }
.ts-pack-main-actions { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:6px; margin-top:9px; }
.ts-pack-main-actions .ts-btn { min-width:0; }
.ts-pack-side-section { overflow:hidden; }
.ts-pack-side-section > summary { list-style:none; display:grid; grid-template-columns:minmax(0,1fr) auto 12px; gap:7px; align-items:center; padding:9px 10px; cursor:pointer; user-select:none; }
.ts-pack-side-section > summary::-webkit-details-marker { display:none; }
.ts-pack-side-section > summary > div { display:grid; gap:2px; min-width:0; }
.ts-pack-side-section > summary strong { font-size:9px; }
.ts-pack-side-section > summary span:not(.ts-chip) { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--ts-muted); font-size:7px; }
.ts-pack-side-section > summary > i { color:var(--ts-dim); font-style:normal; font-size:10px; transform:rotate(-90deg); transition:transform .12s ease; }
.ts-pack-side-section[open] > summary > i { transform:rotate(0); }
.ts-pack-side-section[open] > summary { border-bottom:1px solid var(--ts-border); }
.ts-pack-side-body { padding:9px; }
.ts-pack-sidebar .ts-quick-builder { margin:0; border:0; border-radius:0; padding:0; background:transparent; }
.ts-pack-sidebar .ts-quick-builder-head { display:none; }
.ts-pack-sidebar .ts-quick-builder-grid { grid-template-columns:1fr; gap:7px; }
.ts-pack-sidebar .ts-quick-intensity { margin-top:7px; }
.ts-pack-sidebar .ts-recent { margin-top:7px; }
.ts-pack-hero { display:grid; grid-template-columns:minmax(230px,.86fr) minmax(0,1.14fr); min-height:166px; border-bottom:1px solid var(--ts-border); background:var(--ts-elevated); }
.ts-pack-preview-large { min-height:166px; border-right:1px solid var(--ts-border); }
.ts-pack-preview-large > strong { left:20px; bottom:45px; font-size:26px; }
.ts-pack-preview-large > small { left:21px; bottom:23px; font-size:7px; }
.ts-pack-preview-large .ts-pack-panel-a { left:20px; top:19px; width:47%; height:67px; }
.ts-pack-preview-large .ts-pack-panel-b { right:22px; top:31px; width:33%; height:88px; }
.ts-pack-summary { align-self:center; padding:16px 18px; }
.ts-pack-summary-row { display:flex; flex-wrap:wrap; gap:5px; }
.ts-pack-summary > strong { display:block; margin-top:10px; font-size:11px; }
.ts-pack-summary p { margin:5px 0 0; color:var(--ts-muted); font-size:8px; line-height:1.45; }
.ts-pack-detail-scroll { padding:14px 16px 24px; }
.ts-pack-assets { display:grid; gap:6px; }
.ts-pack-asset { display:grid; grid-template-columns:28px minmax(0,1fr) auto; gap:7px; align-items:center; border:1px solid var(--ts-border); border-radius:8px; padding:7px; background:color-mix(in srgb,var(--ts-elevated) 72%,transparent); }
.ts-pack-asset-icon { display:grid; place-items:center; width:28px; height:28px; border-radius:7px; background:var(--ts-accent-soft); color:var(--ts-accent); font-size:13px; }
.ts-pack-asset strong,.ts-pack-asset span:not(.ts-chip) { display:block; font-size:7.5px; }
.ts-pack-asset small { display:-webkit-box; margin-top:2px; overflow:hidden; -webkit-box-orient:vertical; -webkit-line-clamp:2; color:var(--ts-muted); font-size:6.5px; line-height:1.35; }
.ts-pack-asset .ts-chip { align-self:start; font-size:6px; }
.ts-library-card-actions { grid-template-columns:minmax(0,1fr) 34px 34px 34px; }
.ts-library-card-actions [data-library-favorite][aria-pressed="true"],.ts-pack-favorite[aria-pressed="true"],.ts-pack-head-actions [data-library-favorite][aria-pressed="true"] { color:var(--ts-accent); border-color:color-mix(in srgb,var(--ts-accent) 55%,var(--ts-border)); background:var(--ts-accent-soft); }
/* Pack art reads like a publication spread: hairline rules, image crop, column
   rhythm, and serif identity. The anatomy preview owns its Bubble/Minimal morph. */
.ts-pack-preview[data-pack-preview="editorial"] { background:linear-gradient(145deg,#101419,#080a0d 68%); }
.ts-pack-preview[data-pack-preview="editorial"]::before { opacity:.42; color:var(--ts-quick-accent,var(--ts-accent)); background-image:linear-gradient(90deg,transparent 0 9%,currentColor 9% 9.35%,transparent 9.35% 63%,currentColor 63% 63.25%,transparent 63.25%),linear-gradient(0deg,transparent 0 73%,color-mix(in srgb,currentColor 42%,transparent) 73% 73.5%,transparent 73.5%); background-size:100% 100%; }
.ts-pack-preview[data-pack-preview="editorial"] > strong { font-weight:700; letter-spacing:-.025em; }
.ts-pack-preview[data-pack-preview="editorial"] > small { letter-spacing:.13em; }
.ts-pack-preview[data-pack-preview="editorial"] .ts-pack-panel { transform:none; background:transparent; }
.ts-pack-preview[data-pack-preview="editorial"] .ts-pack-panel-a { left:12%; top:13%; width:42%; height:43%; border:0; border-top:1px solid color-mix(in srgb,var(--ts-quick-accent,var(--ts-accent)) 58%,var(--ts-border)); border-bottom:1px solid color-mix(in srgb,var(--ts-quick-accent,var(--ts-accent)) 28%,var(--ts-border)); background:linear-gradient(135deg,rgba(255,255,255,.025),rgba(255,255,255,.095)); }
.ts-pack-preview[data-pack-preview="editorial"] .ts-pack-panel-b { right:9%; top:19%; width:27%; height:32%; border:0; border-left:1px solid color-mix(in srgb,var(--ts-quick-accent,var(--ts-accent)) 42%,var(--ts-border)); background:repeating-linear-gradient(0deg,transparent 0 8px,rgba(255,255,255,.10) 8px 10px,transparent 10px 14px); }
.ts-pack-preview-large[data-pack-preview="editorial"] .ts-pack-panel-a { left:11%; top:12%; width:44%; height:45%; }
.ts-pack-preview-large[data-pack-preview="editorial"] .ts-pack-panel-b { right:9%; top:18%; width:28%; height:34%; }
.ts-pack-hero[data-pack-layout-preview="minimal"] .ts-pack-preview[data-pack-preview="editorial"] .ts-pack-preview-rail { display:block; left:24%; top:16px; bottom:17px; width:1px; box-shadow:none; opacity:.55; }
.ts-pack-hero[data-pack-layout-preview="minimal"] .ts-pack-preview[data-pack-preview="editorial"] .ts-pack-panel-a { left:8%; top:18%; width:12%; height:38%; }
.ts-pack-hero[data-pack-layout-preview="minimal"] .ts-pack-preview[data-pack-preview="editorial"] .ts-pack-panel-b { left:29%; right:10%; top:19%; width:auto; height:31%; border-left:0; }
.ts-pack-hero[data-pack-layout-preview="minimal"] .ts-pack-preview[data-pack-preview="editorial"] > strong { left:29%; }
.ts-pack-hero[data-pack-layout-preview="minimal"] .ts-pack-preview[data-pack-preview="editorial"] > small { left:29%; }
.ts-pack-hero[data-pack-layout-preview="bubble"] .ts-pack-preview[data-pack-preview="editorial"] .ts-pack-preview-rail { display:none; }
/* Editorial recipe thumbnails stay deliberately quiet. The pack should remain
   editorial even when the shared accent is hot pink, cyan, or cursed lime. */
.ts-preset-preview[data-preset-preview^="editorial-"] { background:linear-gradient(145deg,#101419,#080a0d); color:var(--ts-quick-text,#f4eef8); }
.ts-preset-preview[data-preset-preview^="editorial-"]::before { content:''; position:absolute; inset:10px 12px auto; height:1px; background:color-mix(in srgb,var(--ts-quick-accent,#9370db) 42%,transparent); }
.ts-preset-preview[data-preset-preview^="editorial-"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview^="editorial-"] .ts-preview-name,.ts-preset-preview[data-preset-preview^="editorial-"] .ts-preview-line,.ts-preset-preview[data-preset-preview^="editorial-"] .ts-preview-meta { z-index:2; }
.ts-preset-preview[data-preset-preview="editorial-feature"] .ts-preview-avatar { left:12px; top:18px; width:48%; height:59px; border-radius:0; background:linear-gradient(135deg,#242126,#4c4548); filter:saturate(.72); }
.ts-preset-preview[data-preset-preview="editorial-feature"] .ts-preview-name { left:55%; top:24px; font-family:Georgia,serif; font-size:13px; font-weight:700; letter-spacing:-.25px; }
.ts-preset-preview[data-preset-preview="editorial-feature"] .ts-preview-line { left:55%; height:2px; opacity:.55; }
.ts-preset-preview[data-preset-preview="editorial-feature"] .ts-preview-line-a { top:47px; width:34%; }
.ts-preset-preview[data-preset-preview="editorial-feature"] .ts-preview-line-b { top:55px; width:27%; }
.ts-preset-preview[data-preset-preview="editorial-feature"] .ts-preview-meta { left:55%; bottom:15px; background:transparent; border:0; padding:0; text-transform:uppercase; letter-spacing:.7px; }
.ts-preset-preview[data-preset-preview="editorial-column"]::after { content:''; position:absolute; left:26px; top:17px; bottom:14px; width:1px; background:color-mix(in srgb,var(--ts-quick-accent,#9370db) 58%,transparent); }
.ts-preset-preview[data-preset-preview="editorial-column"] .ts-preview-avatar { left:10px; top:25px; width:12px; height:32px; border-radius:0; border:1px solid color-mix(in srgb,var(--ts-quick-accent,#9370db) 48%,transparent); }
.ts-preset-preview[data-preset-preview="editorial-column"] .ts-preview-name { left:38px; top:22px; font-family:Georgia,serif; font-size:11px; font-weight:700; }
.ts-preset-preview[data-preset-preview="editorial-column"] .ts-preview-line { left:38px; height:3px; }
.ts-preset-preview[data-preset-preview="editorial-column"] .ts-preview-line-a { top:44px; width:58%; }
.ts-preset-preview[data-preset-preview="editorial-column"] .ts-preview-line-b { top:53px; width:46%; }
.ts-preset-preview[data-preset-preview="editorial-column"] .ts-preview-meta { left:38px; bottom:14px; background:transparent; border:0; padding:0; }
.ts-preset-preview[data-preset-preview="editorial-correspondence"] { background:linear-gradient(112deg,#e3ded4 0%,#d7d5cf 62%,#ccd5d3 100%); border-color:color-mix(in srgb,var(--ts-quick-accent,#92a6b3) 58%,#bfc8c5); color:#30383c; }
.ts-preset-preview[data-preset-preview="editorial-correspondence"]::before { background:color-mix(in srgb,var(--ts-quick-accent,#92a6b3) 44%,transparent); }
.ts-preset-preview[data-preset-preview="editorial-correspondence"] .ts-preview-avatar { left:12px; top:15px; width:50px; height:50px; border-radius:999px; border:4px solid #e9e2d6; box-shadow:0 0 0 1px color-mix(in srgb,var(--ts-quick-accent,#92a6b3) 62%,transparent); background:linear-gradient(135deg,#d7d2c9,#7a7f80); filter:saturate(.52) contrast(1.02); }
.ts-preset-preview[data-preset-preview="editorial-correspondence"] .ts-preview-name { left:73px; top:19px; color:#30383c; font-family:Georgia,serif; font-size:13px; font-weight:700; letter-spacing:-.2px; }
.ts-preset-preview[data-preset-preview="editorial-correspondence"] .ts-preview-meta { left:73px; top:44px; bottom:auto; color:#657278; background:transparent; border:0; padding:0; text-transform:uppercase; letter-spacing:.8px; }
.ts-preset-preview[data-preset-preview="editorial-correspondence"] .ts-preview-line { left:18px; height:2px; color:#566368; opacity:.6; }
.ts-preset-preview[data-preset-preview="editorial-correspondence"] .ts-preview-line-a { top:73px; width:72%; box-shadow:0 9px 0 currentColor; }
.ts-preset-preview[data-preset-preview="editorial-correspondence"] .ts-preview-line-b { top:91px; width:48%; }
.ts-preset-preview[data-preset-preview="editorial-byline"] .ts-preview-avatar { display:none; }
.ts-preset-preview[data-preset-preview="editorial-byline"] .ts-preview-name { left:17px; top:27px; font-family:Georgia,serif; font-size:16px; font-weight:700; letter-spacing:-.35px; }
.ts-preset-preview[data-preset-preview="editorial-byline"] .ts-preview-meta { left:17px; top:51px; bottom:auto; background:transparent; border:0; padding:0; text-transform:uppercase; letter-spacing:1px; }
.ts-preset-preview[data-preset-preview="editorial-byline"] .ts-preview-line { left:17px; top:auto; bottom:18px; height:1px; }
.ts-preset-preview[data-preset-preview="editorial-byline"] .ts-preview-line-a { width:66%; }
.ts-preset-preview[data-preset-preview="editorial-byline"] .ts-preview-line-b { display:none; }
.ts-preset-preview[data-preset-preview="editorial-headings"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="editorial-headings"] .ts-preview-name,.ts-preset-preview[data-preset-preview="editorial-headings"] .ts-preview-line,.ts-preset-preview[data-preset-preview="editorial-headings"] .ts-preview-meta,.ts-preset-preview[data-preset-preview="editorial-quote"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="editorial-quote"] .ts-preview-name,.ts-preset-preview[data-preset-preview="editorial-quote"] .ts-preview-line,.ts-preset-preview[data-preset-preview="editorial-quote"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview="editorial-headings"]::after { content:'FEATURE TITLEA Section headingA SMALL DECKA ISSUE NOTE'; position:absolute; left:15px; top:20px; white-space:pre-line; color:var(--ts-quick-text,#f4eef8); font:700 8px/1.95 Georgia,serif; letter-spacing:-.05px; }
.ts-preset-preview[data-preset-preview="editorial-quote"]::after { content:'“A sentence worthA pulling into the margin.”'; position:absolute; left:18px; right:16px; top:25px; border-left:1px solid var(--ts-quick-accent,#9370db); padding:8px 0 8px 12px; white-space:pre-line; color:var(--ts-quick-text,#f4eef8); font:italic 11px/1.45 Georgia,serif; }
.ts-preset-preview[data-preset-preview="editorial-prose"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="editorial-prose"] .ts-preview-name,.ts-preset-preview[data-preset-preview="editorial-prose"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview="editorial-prose"] .ts-preview-line { left:18px; height:3px; opacity:.58; }
.ts-preset-preview[data-preset-preview="editorial-prose"] .ts-preview-line-a { top:31px; width:72%; box-shadow:0 11px 0 currentColor,0 22px 0 currentColor; }
.ts-preset-preview[data-preset-preview="editorial-prose"] .ts-preview-line-b { top:64px; width:51%; }
.ts-preset-preview[data-preset-preview="editorial-avatar"] .ts-preview-avatar { left:50%; top:19px; width:58px; height:58px; transform:translateX(-50%); border-radius:999px; border:1px solid color-mix(in srgb,var(--ts-quick-accent,#9370db) 68%,transparent); background:linear-gradient(135deg,#d8d3ca,#706c70); filter:saturate(.45) contrast(.98); box-shadow:0 7px 14px -9px #000; }
.ts-preset-preview[data-preset-preview="editorial-avatar"] .ts-preview-name,.ts-preset-preview[data-preset-preview="editorial-avatar"] .ts-preview-line,.ts-preset-preview[data-preset-preview="editorial-avatar"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview="editorial-composer"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="editorial-composer"] .ts-preview-name,.ts-preset-preview[data-preset-preview="editorial-composer"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview="editorial-composer"] { background:linear-gradient(135deg,#e9dfd0,#d3d8d4); border-color:color-mix(in srgb,var(--ts-quick-accent,#9370db) 44%,#738288); }
.ts-preset-preview[data-preset-preview="editorial-composer"]::after { content:'✒'; position:absolute; right:17px; bottom:18px; display:grid; place-items:center; width:33px; height:33px; border:0; background:#efe3d3; color:#355d69; font:17px/1 Georgia,serif; box-shadow:inset 0 0 0 1px rgba(109,133,140,.38); transform:rotate(-2.4deg); clip-path:polygon(8% 0,16% 4%,24% 0,32% 4%,40% 0,48% 4%,56% 0,64% 4%,72% 0,80% 4%,88% 0,96% 4%,100% 8%,96% 16%,100% 24%,96% 32%,100% 40%,96% 48%,100% 56%,96% 64%,100% 72%,96% 80%,100% 88%,96% 96%,92% 100%,84% 96%,76% 100%,68% 96%,60% 100%,52% 96%,44% 100%,36% 96%,28% 100%,20% 96%,12% 100%,4% 96%,0 92%,4% 84%,0 76%,4% 68%,0 60%,4% 52%,0 44%,4% 36%,0 28%,4% 20%,0 12%,4% 4%); }
.ts-preset-preview[data-preset-preview="editorial-composer"] .ts-preview-line { left:18px; right:62px; top:auto; bottom:28px; width:auto; height:2px; opacity:.48; background:#59666b; }
/* Manga recipe thumbnails intentionally read like paper/panel composition rather than generic cards. */
.ts-preset-preview[data-preset-preview^="manga-"] { background:#08080b; color:var(--ts-quick-text,#f4eef8); }
.ts-preset-preview[data-preset-preview^="manga-"]::before { content:''; position:absolute; inset:0; opacity:.25; background-image:radial-gradient(circle,var(--ts-quick-accent,#9370db) .6px,transparent .9px); background-size:9px 9px; }
.ts-preset-preview[data-preset-preview^="manga-"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview^="manga-"] .ts-preview-name,.ts-preset-preview[data-preset-preview^="manga-"] .ts-preview-line,.ts-preset-preview[data-preset-preview^="manga-"] .ts-preview-meta { z-index:2; }
.ts-preset-preview[data-preset-preview="manga-panel"] { border-bottom:3px solid var(--ts-quick-accent,#9370db); }
.ts-preset-preview[data-preset-preview="manga-panel"] .ts-preview-avatar { left:9px; top:9px; width:62%; height:74px; border-radius:0; background:linear-gradient(135deg,#20232b,#444a59); box-shadow:4px 4px 0 rgba(0,0,0,.7); }
.ts-preset-preview[data-preset-preview="manga-panel"] .ts-preview-name { left:56%; top:26px; font-size:12px; font-weight:900; text-transform:uppercase; letter-spacing:1px; }
.ts-preset-preview[data-preset-preview="manga-panel"] .ts-preview-line { left:56%; height:4px; }
.ts-preset-preview[data-preset-preview="manga-panel"] .ts-preview-line-a { top:48px; width:33%; }
.ts-preset-preview[data-preset-preview="manga-panel"] .ts-preview-line-b { top:59px; width:25%; }
.ts-preset-preview[data-preset-preview="manga-panel"] .ts-preview-meta { left:56%; bottom:12px; border:1px solid var(--ts-quick-accent,#9370db); border-radius:0; padding:2px 4px; background:#050507; }
.ts-preset-preview[data-preset-preview="manga-margin"]::after { content:''; position:absolute; left:16px; top:11px; bottom:11px; width:2px; background:var(--ts-quick-accent,#9370db); }
.ts-preset-preview[data-preset-preview="manga-margin"] .ts-preview-avatar { left:25px; top:18px; width:38px; height:52px; border-radius:0; border:2px solid var(--ts-quick-text,#f4eef8); }
.ts-preset-preview[data-preset-preview="manga-margin"] .ts-preview-name { left:74px; top:21px; font-size:10px; font-weight:900; text-transform:uppercase; }
.ts-preset-preview[data-preset-preview="manga-margin"] .ts-preview-line { left:74px; height:4px; }
.ts-preset-preview[data-preset-preview="manga-margin"] .ts-preview-line-a { top:43px; width:46%; }
.ts-preset-preview[data-preset-preview="manga-margin"] .ts-preview-line-b { top:54px; width:35%; }
.ts-preset-preview[data-preset-preview="manga-margin"] .ts-preview-meta { left:74px; bottom:14px; }
.ts-preset-preview[data-preset-preview="manga-ink"]::after { content:''; position:absolute; inset:13px; border:2px solid var(--ts-quick-accent,#9370db); }
.ts-preset-preview[data-preset-preview="manga-ink"] .ts-preview-avatar { display:none; }
.ts-preset-preview[data-preset-preview="manga-ink"] .ts-preview-name { left:25px; top:25px; font-weight:900; text-transform:uppercase; }
.ts-preset-preview[data-preset-preview="manga-ink"] .ts-preview-line { left:25px; }
.ts-preset-preview[data-preset-preview="manga-headings"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="manga-headings"] .ts-preview-name,.ts-preset-preview[data-preset-preview="manga-headings"] .ts-preview-line,.ts-preset-preview[data-preset-preview="manga-headings"] .ts-preview-meta,.ts-preset-preview[data-preset-preview="manga-caption"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="manga-caption"] .ts-preview-name,.ts-preset-preview[data-preset-preview="manga-caption"] .ts-preview-line,.ts-preset-preview[data-preset-preview="manga-caption"] .ts-preview-meta,.ts-preset-preview[data-preset-preview="manga-code"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="manga-code"] .ts-preview-name,.ts-preset-preview[data-preset-preview="manga-code"] .ts-preview-line,.ts-preset-preview[data-preset-preview="manga-code"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview="manga-headings"]::after { content:'CHAPTER 01A SECOND SCENEA MINOR BEATA SMALL LABEL'; position:absolute; left:13px; right:13px; top:12px; white-space:pre-line; color:var(--ts-quick-accent,#9370db); font:900 8px/2 var(--lumiverse-font-family,system-ui,sans-serif); letter-spacing:.8px; }
.ts-preset-preview[data-preset-preview="manga-caption"]::after { content:'NARRATION BOX'; position:absolute; left:17px; right:17px; top:22px; border:2px solid var(--ts-quick-accent,#9370db); padding:14px 9px; color:var(--ts-quick-text,#f4eef8); background:#0a0a0d; font:800 8px/1.2 var(--lumiverse-font-family,system-ui,sans-serif); letter-spacing:.8px; }
.ts-preset-preview[data-preset-preview="manga-avatar"] .ts-preview-avatar { left:50%; top:10px; width:64px; height:76px; transform:translateX(-50%) rotate(-4deg); border:6px solid #fff; border-radius:0; background:linear-gradient(135deg,#ececec,#555); filter:saturate(.12) contrast(1.25); box-shadow:8px 8px 0 #000; }
.ts-preset-preview[data-preset-preview="manga-avatar"] .ts-preview-name,.ts-preset-preview[data-preset-preview="manga-avatar"] .ts-preview-line,.ts-preset-preview[data-preset-preview="manga-avatar"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview="manga-composer"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="manga-composer"] .ts-preview-name,.ts-preset-preview[data-preset-preview="manga-composer"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview="manga-composer"]::after { content:'→'; position:absolute; right:16px; bottom:19px; display:grid; place-items:center; width:30px; height:30px; border:2px solid #fff; background:#fff; color:#050506; font-weight:950; box-shadow:4px 4px 0 #000; }
.ts-preset-preview[data-preset-preview="manga-composer"] .ts-preview-line { left:16px; right:58px; top:auto; bottom:23px; width:auto; height:16px; border:2px solid #fff; background:#f4f1e9; opacity:1; box-shadow:3px 3px 0 #000; }
.ts-preset-preview[data-preset-preview="manga-code"]::after { content:'01  panel.draw();A02  // ink + dots'; position:absolute; left:15px; right:15px; top:18px; border:2px solid var(--ts-quick-accent,#9370db); padding:11px; white-space:pre-line; color:var(--ts-quick-text,#f4eef8); font:9px/1.6 var(--lumiverse-font-mono,monospace); }
.ts-preset-preview[data-preset-preview="manga-media"] .ts-preview-avatar,.ts-preset-preview[data-preset-preview="manga-media"] .ts-preview-name,.ts-preset-preview[data-preset-preview="manga-media"] .ts-preview-line,.ts-preset-preview[data-preset-preview="manga-media"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview="manga-media"]::after { content:''; position:absolute; left:12px; right:12px; top:11px; bottom:11px; border:2px solid #fff; background:linear-gradient(118deg,#0b0b0c 0 19%,#e9e9e9 19% 34%,#4c4c4e 34% 52%,#f5f5f5 52% 64%,#222 64% 100%); filter:grayscale(1) contrast(1.2); box-shadow:5px 5px 0 #000; }
@media (max-width: 760px) {
  .ts-pack-grid { grid-template-columns:1fr; }
  .ts-pack-open { grid-template-columns:120px minmax(0,1fr); min-height:134px; }
  .ts-pack-workspace { grid-template-columns:1fr; grid-template-rows:auto minmax(0,1fr); grid-template-areas:"sidebar" "main"; }
  .ts-pack-main { grid-area:main; scrollbar-width:none; }
  .ts-pack-main::-webkit-scrollbar { display:none; }
  .ts-pack-sidebar { grid-area:sidebar; overflow:visible; border-left:0; border-bottom:1px solid var(--ts-border); padding:7px 9px; }
  .ts-pack-sidebar-inner { grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; }
  .ts-pack-side-actions { grid-column:1 / -1; display:grid; grid-template-columns:minmax(0,1fr) minmax(190px,.9fr); gap:8px; align-items:center; padding:7px 8px; }
  .ts-pack-side-heading { min-width:0; }
  .ts-pack-side-heading > .ts-chip { flex:none; }
  .ts-pack-side-actions .ts-pack-main-actions { margin:0; }
  .ts-pack-side-actions > p { display:none; }
  .ts-pack-side-section > summary { min-height:39px; padding:7px 8px; }
  .ts-pack-side-section > summary .ts-chip { display:none; }
  .ts-pack-side-body { padding:8px; }
  .ts-pack-hero { grid-template-columns:minmax(170px,.8fr) minmax(0,1.2fr); min-height:136px; }
  .ts-pack-preview-large { min-height:136px; }
  .ts-pack-preview-large > strong { left:15px; bottom:38px; font-size:21px; }
  .ts-pack-preview-large > small { left:16px; bottom:19px; }
  .ts-pack-preview-large .ts-pack-panel-a { left:15px; top:15px; height:52px; }
  .ts-pack-preview-large .ts-pack-panel-b { right:16px; top:25px; height:70px; }
  .ts-pack-summary { padding:11px 12px; }
  .ts-pack-summary > strong { margin-top:7px; font-size:10px; }
  .ts-pack-detail-scroll { padding:11px 10px 20px; }
  .ts-library-card-actions { grid-template-columns:minmax(0,1fr) 38px 38px 38px; }
}
@media (max-width: 520px) {
  .ts-pack-detail-head > .ts-pack-head-title > div > span { display:none; }
  .ts-pack-sidebar-inner { grid-template-columns:1fr 1fr; }
  .ts-pack-side-actions { grid-template-columns:1fr; gap:6px; }
  .ts-pack-side-heading > div > strong { display:none; }
  .ts-pack-main-actions { grid-template-columns:1fr 1fr; }
  .ts-pack-side-section > summary { grid-template-columns:minmax(0,1fr) 12px; }
  .ts-pack-side-section > summary > .ts-chip { display:none; }
  .ts-pack-hero { grid-template-columns:1fr; }
  .ts-pack-preview-large { min-height:112px; border-right:0; border-bottom:1px solid var(--ts-border); }
  .ts-pack-summary { display:none; }
}
`],

  // .ts-library-browser
  [12600, `
/* Packs and recipe cards are the content; navigation/search/filter chrome gets
   out of their way. Families now filter recipe cards only and live behind a
   nested filter dialog instead of occupying the top half of the library. */
.ts-library-browser { grid-template-rows:auto minmax(0,1fr); }
.ts-library-workspace { display:grid; grid-template-columns:218px minmax(0,1fr); min-width:0; min-height:0; overflow:hidden; }
.ts-library-sidebar { display:flex; flex-direction:column; gap:12px; min-width:0; min-height:0; overflow:auto; padding:12px; border-right:1px solid var(--ts-border); background:color-mix(in srgb,var(--ts-elevated) 90%,var(--ts-surface)); scrollbar-width:thin; }
.ts-library-view-nav { display:grid; gap:4px; }
.ts-library-view-nav button { appearance:none; display:grid; grid-template-columns:20px minmax(0,1fr); gap:7px; align-items:center; width:100%; border:1px solid transparent; border-radius:8px; padding:8px 9px; background:transparent; color:var(--ts-muted); text-align:left; cursor:pointer; font:inherit; }
.ts-library-view-nav button > span { display:grid; place-items:center; width:20px; height:20px; border-radius:6px; background:var(--lumiverse-fill-subtle,rgba(255,255,255,.035)); color:var(--ts-dim); font-size:10px; }
.ts-library-view-nav button:hover { border-color:var(--ts-border); color:var(--ts-text); background:var(--lumiverse-fill-subtle,rgba(255,255,255,.025)); }
.ts-library-view-nav button[aria-pressed="true"] { border-color:color-mix(in srgb,var(--ts-accent) 42%,var(--ts-border)); background:var(--ts-accent-soft); color:var(--ts-text); }
.ts-library-view-nav button[aria-pressed="true"] > span { color:var(--ts-accent); background:color-mix(in srgb,var(--ts-accent) 14%,transparent); }
.ts-library-side-status { display:grid; gap:4px; padding:11px 10px; border-top:1px solid var(--ts-border); border-bottom:1px solid var(--ts-border); }
.ts-library-side-status .ts-kicker { margin:0; }
.ts-library-side-status > p { margin:0; color:var(--ts-muted); line-height:1.45; }
.ts-library-tune { margin-top:auto; overflow:hidden; border:1px solid color-mix(in srgb,var(--ts-accent) 22%,var(--ts-border)); border-radius:10px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.06)); }
.ts-library-tune > summary { list-style:none; display:grid; grid-template-columns:minmax(0,1fr) 12px; gap:8px; align-items:center; min-height:46px; padding:8px 9px; cursor:pointer; user-select:none; }
.ts-library-tune > summary::-webkit-details-marker { display:none; }
.ts-library-tune > summary > div { display:grid; gap:4px; min-width:0; }
.ts-library-tune > summary span { display:flex; align-items:center; gap:4px; color:var(--ts-muted); }
.ts-library-tune > summary i { width:9px; height:9px; border:1px solid color-mix(in srgb,var(--ts-text) 30%,transparent); border-radius:999px; background:var(--swatch); }
.ts-library-tune > summary b { color:var(--ts-dim); font-size:10px; font-weight:500; transform:rotate(-90deg); transition:transform .12s ease; }
.ts-library-tune[open] > summary b { transform:rotate(0); }
.ts-library-tune[open] > summary { border-bottom:1px solid var(--ts-border); }
.ts-library-tune-body { padding:9px; }
.ts-library-tune .ts-quick-builder { margin:0; border:0; border-radius:0; padding:0; background:transparent; }
.ts-library-tune .ts-quick-builder-head { display:none; }
.ts-library-tune .ts-quick-builder-grid { grid-template-columns:1fr; gap:7px; }
.ts-library-tune .ts-quick-intensity { margin-top:7px; }
.ts-library-tune .ts-recent { margin-top:7px; }
.ts-library-results { display:grid; grid-template-rows:auto minmax(0,1fr); min-width:0; min-height:0; overflow:hidden; }
.ts-library-results-toolbar { display:grid; gap:8px; padding:11px 14px 10px; border-bottom:1px solid var(--ts-border); background:color-mix(in srgb,var(--ts-elevated) 88%,transparent); }
.ts-library-results-title { display:flex; align-items:end; justify-content:space-between; gap:12px; min-width:0; }
.ts-library-results-title > div { display:grid; gap:1px; min-width:0; }
.ts-library-results-title .ts-kicker { margin:0; }
.ts-library-results-title > span { flex:none; color:var(--ts-dim); }
.ts-library-search-row { display:grid; grid-template-columns:minmax(0,1fr) auto auto; gap:7px; align-items:end; }
.ts-library-browser .ts-library-search { display:grid; grid-template-columns:1fr; gap:4px; min-width:0; }
.ts-library-browser .ts-library-search > span { color:var(--ts-dim); font-weight:750; letter-spacing:.07em; text-transform:uppercase; }
.ts-library-browser .ts-library-search .ts-search { width:100%; min-width:0; }
.ts-library-pack-owned-toggle { appearance:none; display:flex; align-items:center; gap:7px; min-height:34px; border:1px solid var(--ts-border); border-radius:9px; padding:5px 9px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.06)); color:var(--ts-muted); cursor:pointer; font:inherit; font-size:8.5px; font-weight:680; white-space:nowrap; }
.ts-library-pack-owned-toggle:hover { border-color:color-mix(in srgb,var(--ts-accent) 48%,var(--ts-border)); color:var(--ts-text); }
.ts-library-toggle-track { position:relative; flex:none; width:25px; height:14px; border:1px solid var(--ts-border); border-radius:999px; background:var(--lumiverse-fill-subtle,rgba(255,255,255,.04)); transition:border-color .12s ease,background .12s ease; }
.ts-library-toggle-track > i { position:absolute; top:2px; left:2px; width:8px; height:8px; border-radius:999px; background:var(--ts-dim); transition:translate .12s ease,background .12s ease; }
.ts-library-pack-owned-toggle[aria-pressed="true"] { border-color:color-mix(in srgb,var(--ts-accent) 46%,var(--ts-border)); color:var(--ts-text); background:color-mix(in srgb,var(--ts-accent-soft) 64%,transparent); }
.ts-library-pack-owned-toggle[aria-pressed="true"] .ts-library-toggle-track { border-color:color-mix(in srgb,var(--ts-accent) 68%,var(--ts-border)); background:color-mix(in srgb,var(--ts-accent) 22%,transparent); }
.ts-library-pack-owned-toggle[aria-pressed="true"] .ts-library-toggle-track > i { translate:11px 0; background:var(--ts-accent); }
.ts-library-filter-trigger { position:relative; min-width:78px; height:34px; }
.ts-library-filter-trigger > span { display:grid; place-items:center; min-width:16px; height:16px; margin-left:5px; border-radius:999px; background:var(--ts-accent); color:var(--ts-on-accent,#fff); font-size:7px; }
.ts-library-active-filters { display:flex; flex-wrap:wrap; gap:5px; align-items:center; min-height:24px; }
.ts-library-active-filters > span { margin-right:2px; color:var(--ts-dim); font-size:7px; font-weight:750; letter-spacing:.06em; text-transform:uppercase; }
.ts-library-active-filters button { appearance:none; border:1px solid color-mix(in srgb,var(--ts-accent) 35%,var(--ts-border)); border-radius:999px; padding:4px 7px; background:var(--ts-accent-soft); color:var(--ts-muted); cursor:pointer; font:inherit; font-size:7px; }
.ts-library-active-filters button:hover { color:var(--ts-text); border-color:var(--ts-accent); }
.ts-library-active-filters button > span { margin-left:3px; color:var(--ts-accent); }
.ts-library-active-filters button:last-child { margin-left:auto; border-color:transparent; background:transparent; color:var(--ts-dim); }
.ts-library-browser .ts-library-group-head { align-items:end; }
.ts-library-browser .ts-library-group-head > div { display:grid; gap:2px; }
.ts-library-browser .ts-library-group-head small { color:var(--ts-dim); font-weight:500; }
/* Packs read like album covers instead of oversized recipe cards. */
.ts-library-browser .ts-pack-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
.ts-library-browser .ts-pack-card { border-radius:10px; }
.ts-library-browser .ts-pack-open { display:grid; grid-template-columns:1fr; }
.ts-library-browser .ts-pack-preview { border-right:0; border-bottom:1px solid var(--ts-border); }
.ts-library-browser .ts-pack-copy { justify-content:flex-start; }
.ts-library-browser .ts-pack-copy p { display:-webkit-box; margin:6px 0 8px; overflow:hidden; -webkit-box-orient:vertical; -webkit-line-clamp:3; font-size:7.5px; line-height:1.42; }
.ts-library-browser .ts-pack-favorite { top:8px; right:8px; width:28px; height:28px; }
/* Yes, this is intentionally a modal in the modal. The filter vocabulary can
   grow without turning the library header into a tag-management dashboard. */
.ts-library-filter-layer { position:absolute; inset:0; z-index:20; display:grid; place-items:center; padding:18px; }
.ts-library-filter-scrim { position:absolute; inset:0; width:100%; height:100%; border:0; padding:0; background:rgba(0,0,0,.58); backdrop-filter:blur(2px); -webkit-backdrop-filter:blur(2px); cursor:default; }
.ts-library-filter-dialog { position:relative; display:grid; grid-template-rows:auto minmax(0,1fr) auto; width:min(540px,calc(100% - 24px)); max-height:min(680px,calc(100% - 28px)); overflow:hidden; border:1px solid color-mix(in srgb,var(--ts-accent) 38%,var(--ts-border)); border-radius:14px; background:var(--ts-elevated); box-shadow:0 22px 70px rgba(0,0,0,.55); }
.ts-library-filter-dialog > header { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:12px; align-items:start; padding:13px 14px 11px; border-bottom:1px solid var(--ts-border); }
.ts-library-filter-dialog > header .ts-kicker { margin:0 0 2px; }
.ts-library-filter-dialog > header h3 { margin:0; font-size:15px; }
.ts-library-filter-dialog > header span { display:block; max-width:430px; margin-top:4px; color:var(--ts-muted); font-size:8px; line-height:1.4; }
.ts-library-filter-body { min-height:0; overflow:auto; padding:12px 14px; scrollbar-width:thin; }
.ts-library-filter-body > section + section { margin-top:15px; padding-top:14px; border-top:1px solid var(--ts-border); }
.ts-library-filter-label { display:flex; justify-content:space-between; gap:10px; align-items:baseline; margin-bottom:7px; }
.ts-library-filter-label strong { font-size:9px; }
.ts-library-filter-label span { color:var(--ts-dim); font-size:7px; }
.ts-library-filter-grid,.ts-library-family-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px; }
.ts-library-filter-grid-small { grid-template-columns:repeat(3,minmax(0,1fr)); max-width:320px; }
.ts-library-filter-grid button,.ts-library-family-grid button { appearance:none; min-height:33px; border:1px solid var(--ts-border); border-radius:8px; padding:6px 8px; background:var(--lumiverse-fill-subtle,rgba(0,0,0,.06)); color:var(--ts-muted); cursor:pointer; font:inherit; font-size:8px; text-align:left; }
.ts-library-filter-grid button:hover,.ts-library-family-grid button:hover { border-color:color-mix(in srgb,var(--ts-accent) 48%,var(--ts-border)); color:var(--ts-text); }
.ts-library-filter-grid button[aria-pressed="true"],.ts-library-family-grid button[aria-pressed="true"] { border-color:var(--ts-accent); background:var(--ts-accent-soft); color:var(--ts-text); }
.ts-library-filter-dialog > footer { display:grid; grid-template-columns:minmax(0,1fr) auto auto; gap:7px; align-items:center; padding:10px 14px; border-top:1px solid var(--ts-border); background:color-mix(in srgb,var(--ts-surface) 72%,transparent); }
.ts-library-filter-dialog > footer > span { color:var(--ts-dim); font-size:7.5px; }
@media (max-width: 960px) {
  .ts-library-workspace { grid-template-columns:188px minmax(0,1fr); }
  .ts-library-browser .ts-pack-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
}
@media (max-width: 760px) {
  .ts-library-browser { grid-template-rows:auto minmax(0,1fr); }
  .ts-library-browser .ts-style-library-head { padding:11px 12px 9px; }
  .ts-library-workspace { grid-template-columns:1fr; grid-template-rows:auto minmax(0,1fr); }
  .ts-library-sidebar { display:grid; gap:6px; overflow:visible; padding:7px 8px; border-right:0; border-bottom:1px solid var(--ts-border); }
  .ts-library-view-nav { grid-template-columns:repeat(4,minmax(0,1fr)); gap:4px; }
  .ts-library-view-nav button { display:flex; justify-content:center; gap:4px; min-width:0; padding:6px 4px; text-align:center; }
  .ts-library-view-nav button > span { width:16px; height:16px; font-size:8px; }
  .ts-library-side-status { display:none; }
  .ts-library-tune { margin-top:0; }
  .ts-library-tune > summary { min-height:34px; padding:5px 8px; }
  .ts-library-tune > summary > div { display:flex; justify-content:space-between; gap:8px; align-items:center; }
  .ts-library-results-toolbar { gap:6px; padding:8px 9px; }
  .ts-library-results-title { display:none; }
  .ts-library-search-row { grid-template-columns:minmax(0,1fr) auto auto; align-items:end; }
  .ts-library-browser .ts-library-search > span { display:none; }
  .ts-library-filter-trigger { height:32px; min-width:72px; }
  .ts-library-active-filters { flex-wrap:nowrap; overflow-x:auto; padding-bottom:1px; scrollbar-width:none; }
  .ts-library-active-filters::-webkit-scrollbar { display:none; }
  .ts-library-active-filters > span { display:none; }
  .ts-library-active-filters button { flex:none; }
  .ts-library-active-filters button:last-child { margin-left:0; }
  .ts-library-browser .ts-library-group-head small { display:none; }
  .ts-library-browser .ts-pack-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .ts-library-filter-layer { place-items:end center; padding:0; }
  .ts-library-filter-dialog { width:100%; max-height:82%; border-width:1px 0 0; border-radius:16px 16px 0 0; }
  .ts-library-filter-dialog > header { padding:11px 12px 9px; }
  .ts-library-filter-dialog > header span { font-size:7.5px; }
  .ts-library-filter-body { padding:10px 12px; }
  .ts-library-filter-grid,.ts-library-family-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .ts-library-filter-grid-small { grid-template-columns:repeat(3,minmax(0,1fr)); max-width:none; }
  .ts-library-filter-dialog > footer { grid-template-columns:1fr 1fr; padding:9px 12px; }
  .ts-library-filter-dialog > footer > span { display:none; }
}
@media (max-width: 520px) {
  .ts-library-browser .ts-style-library-head > div > span { display:none; }
  .ts-library-view-nav button > span { display:none; }
  .ts-library-browser .ts-pack-grid { grid-template-columns:1fr; }
  .ts-library-browser .ts-pack-copy p { -webkit-line-clamp:3; }
  .ts-library-search-row { grid-template-columns:minmax(0,1fr) auto; }
  .ts-library-browser .ts-library-search { grid-column:1 / -1; }
  .ts-library-pack-owned-toggle { grid-column:1; justify-self:start; min-height:31px; padding:4px 8px; font-size:8px; }
  .ts-library-filter-trigger { grid-column:2; }
  .ts-library-filter-label { display:grid; gap:2px; }
}
.ts-library-family-jump { appearance:none; cursor:pointer; font:inherit; }
.ts-library-family-jump:hover { border-color:var(--ts-accent); color:var(--ts-text)!important; }
/* message anatomy, stage a custom subset, then apply/reset that blend without
   inventing a second styling engine. */
.ts-pack-workbench-actions { padding:10px; }
.ts-pack-layout-picker { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:4px; margin-top:9px; padding:3px; border:1px solid var(--ts-border); border-radius:8px; background:color-mix(in srgb,var(--ts-surface) 72%,transparent); }
.ts-pack-layout-picker button { appearance:none; min-width:0; border:0; border-radius:6px; padding:6px 5px; background:transparent; color:var(--ts-muted); cursor:pointer; font:inherit; font-size:7.5px; font-weight:720; }
.ts-pack-layout-picker button:hover:not(:disabled) { color:var(--ts-text); background:var(--lumiverse-fill-subtle,rgba(255,255,255,.04)); }
.ts-pack-layout-picker button[aria-pressed="true"] { background:var(--ts-accent-soft); color:var(--ts-text); box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ts-accent) 50%,var(--ts-border)); }
.ts-pack-layout-picker button:disabled { opacity:.35; cursor:not-allowed; }
.ts-pack-selection-summary { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:5px; margin-top:8px; }
.ts-pack-selection-summary > div { display:grid; gap:1px; min-width:0; border:1px solid var(--ts-border); border-radius:7px; padding:6px 7px; background:color-mix(in srgb,var(--ts-elevated) 58%,transparent); }
.ts-pack-selection-summary strong { font-size:11px; line-height:1; }
.ts-pack-selection-summary span { overflow:hidden; color:var(--ts-dim); font-size:6.5px; text-overflow:ellipsis; white-space:nowrap; }
.ts-pack-selection-tools { display:flex; flex-wrap:wrap; gap:4px; margin-top:7px; }
.ts-pack-selection-tools button { appearance:none; border:1px solid var(--ts-border); border-radius:999px; padding:4px 7px; background:transparent; color:var(--ts-muted); cursor:pointer; font:inherit; font-size:6.5px; }
.ts-pack-selection-tools button:hover:not(:disabled) { border-color:color-mix(in srgb,var(--ts-accent) 50%,var(--ts-border)); color:var(--ts-text); }
.ts-pack-selection-tools button:disabled { opacity:.35; cursor:not-allowed; }
.ts-pack-main-actions-workbench { margin-top:8px; }
.ts-pack-secondary-actions { display:grid; grid-template-columns:1fr 1fr; gap:5px; margin-top:5px; padding-top:7px; border-top:1px solid var(--ts-border); }
.ts-pack-workbench-actions > p { margin-top:7px; }
.ts-pack-recipe-manifest[open] { border-color:color-mix(in srgb,var(--ts-accent) 38%,var(--ts-border)); }
.ts-pack-manifest { display:grid; gap:9px; }
.ts-pack-manifest-group { display:grid; gap:4px; }
.ts-pack-manifest-group > span { color:var(--ts-dim); font-size:6.5px; font-weight:780; letter-spacing:.07em; text-transform:uppercase; }
.ts-pack-manifest-row { appearance:none; display:grid; grid-template-columns:20px minmax(0,1fr) auto; gap:6px; align-items:center; width:100%; border:1px solid transparent; border-radius:7px; padding:5px; background:transparent; color:inherit; cursor:pointer; font:inherit; text-align:left; }
.ts-pack-manifest-row:hover:not(:disabled) { border-color:var(--ts-border); background:color-mix(in srgb,var(--ts-elevated) 62%,transparent); }
.ts-pack-manifest-row[aria-pressed="true"] { border-color:color-mix(in srgb,var(--ts-accent) 42%,var(--ts-border)); background:var(--ts-accent-soft); }
.ts-pack-manifest-row:disabled { opacity:.35; cursor:not-allowed; }
.ts-pack-check { display:grid; place-items:center; width:19px; height:19px; border:1px solid var(--ts-border); border-radius:5px; color:var(--ts-accent); font-size:9px; font-weight:900; }
.ts-pack-manifest-row[aria-pressed="true"] .ts-pack-check { border-color:var(--ts-accent); background:color-mix(in srgb,var(--ts-accent) 18%,transparent); }
.ts-pack-manifest-row > span:nth-child(2) { min-width:0; }
.ts-pack-manifest-row strong,.ts-pack-manifest-row small { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ts-pack-manifest-row strong { font-size:7.5px; }
.ts-pack-manifest-row small { margin-top:1px; color:var(--ts-dim); font-size:6.2px; }
.ts-pack-manifest-row i { color:var(--ts-accent); font-size:6px; font-style:normal; font-weight:800; text-transform:uppercase; }
.ts-pack-section-nav { position:sticky; top:0; z-index:5; display:flex; align-items:center; gap:4px; overflow-x:auto; padding:7px 14px; border-bottom:1px solid var(--ts-border); background:color-mix(in srgb,var(--ts-panel) 94%,transparent); backdrop-filter:blur(10px); scrollbar-width:none; }
.ts-pack-section-nav::-webkit-scrollbar { display:none; }
.ts-pack-section-nav > span { flex:none; margin-right:2px; color:var(--ts-dim); font-size:6.5px; font-weight:800; letter-spacing:.07em; text-transform:uppercase; }
.ts-pack-section-nav button { appearance:none; flex:none; border:1px solid var(--ts-border); border-radius:999px; padding:4px 8px; background:transparent; color:var(--ts-muted); cursor:pointer; font:inherit; font-size:6.8px; }
.ts-pack-section-nav button:hover { border-color:color-mix(in srgb,var(--ts-accent) 50%,var(--ts-border)); color:var(--ts-text); }
.ts-pack-recipe-section { scroll-margin-top:46px; }
.ts-pack-section-head { align-items:center!important; }
.ts-pack-section-head > div { display:grid; gap:2px; }
.ts-pack-section-head small { color:var(--ts-dim); font-size:6.5px; font-weight:500; }
.ts-pack-section-tools { display:flex; align-items:center; gap:5px; }
.ts-pack-section-tools > span { min-width:22px!important; }
.ts-pack-section-tools .ts-btn { min-height:25px; padding:4px 7px; font-size:6.5px; }
.ts-pack-recipe-card { position:relative; transition:border-color .12s ease,opacity .12s ease,box-shadow .12s ease; }
.ts-pack-recipe-card.is-pack-chosen { border-color:color-mix(in srgb,var(--ts-accent) 62%,var(--ts-border)); box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ts-accent) 15%,transparent); }
.ts-pack-recipe-card.is-pack-incompatible { opacity:.44; }
.ts-pack-card-select { position:absolute; z-index:4; top:7px; right:7px; appearance:none; display:flex; align-items:center; gap:4px; min-height:24px; border:1px solid color-mix(in srgb,var(--ts-accent) 38%,var(--ts-border)); border-radius:999px; padding:3px 7px 3px 4px; background:color-mix(in srgb,var(--ts-panel) 90%,transparent); color:var(--ts-muted); cursor:pointer; font:inherit; font-size:6.5px; font-weight:750; backdrop-filter:blur(7px); }
.ts-pack-card-select > span { display:grid; place-items:center; width:15px; height:15px; border-radius:50%; background:var(--ts-accent-soft); color:var(--ts-accent); font-size:8px; }
.ts-pack-card-select[aria-pressed="true"] { border-color:var(--ts-accent); color:var(--ts-text); background:color-mix(in srgb,var(--ts-accent-soft) 78%,var(--ts-panel)); }
.ts-pack-card-select:disabled { opacity:.72; cursor:not-allowed; }
.ts-pack-preview-rail { display:none; position:absolute; z-index:2; left:21px; top:19px; bottom:19px; width:3px; background:var(--ts-quick-accent,var(--ts-accent)); box-shadow:12px 0 0 color-mix(in srgb,var(--ts-quick-accent,var(--ts-accent)) 18%,transparent); }
.ts-pack-hero[data-pack-layout-preview="minimal"] .ts-pack-preview[data-pack-preview="manga"] .ts-pack-preview-rail { display:block; }
.ts-pack-hero[data-pack-layout-preview="minimal"] .ts-pack-preview[data-pack-preview="manga"] .ts-pack-panel-a { display:none; }
.ts-pack-hero[data-pack-layout-preview="minimal"] .ts-pack-preview[data-pack-preview="manga"] .ts-pack-panel-b { left:48px; right:auto; top:22px; width:33%; height:86px; transform:none; }
.ts-pack-hero[data-pack-layout-preview="minimal"] .ts-pack-preview[data-pack-preview="manga"] > strong { left:48%; }
.ts-pack-hero[data-pack-layout-preview="minimal"] .ts-pack-preview[data-pack-preview="manga"] > small { left:48%; }
.ts-pack-hero[data-pack-layout-preview="bubble"] .ts-pack-preview[data-pack-preview="manga"] .ts-pack-preview-rail { display:none; }
@media (max-width: 760px) {
  .ts-pack-workbench-actions { display:block; grid-column:1 / -1; }
  .ts-pack-workbench-actions .ts-pack-side-heading { margin-bottom:0; }
  .ts-pack-workbench-actions .ts-pack-main-actions { margin-top:7px; }
  .ts-pack-workbench-actions > p { display:none; }
  .ts-pack-selection-summary { grid-template-columns:repeat(3,minmax(0,1fr)); }
  .ts-pack-recipe-manifest { grid-column:1 / -1; }
  .ts-pack-section-nav { padding:6px 9px; }
  .ts-pack-card-select { top:6px; right:6px; }
}
@media (max-width: 520px) {
  .ts-pack-selection-summary { display:none; }
  .ts-pack-selection-tools { margin-top:6px; }
  .ts-pack-secondary-actions { padding-top:5px; }
  .ts-pack-workbench-actions .ts-pack-main-actions-workbench { grid-template-columns:1fr 1fr; }
  .ts-pack-section-nav > span { display:none; }
  .ts-pack-section-head small { display:none; }
  .ts-pack-section-tools .ts-btn { padding-inline:6px; }
  .ts-pack-card-select { min-height:22px; padding-right:6px; }
}
`],

  // .ts-style-library-modal.ts-pack-detail
  [12900, `
/* Pack detail is a workspace now, not a modal inside a modal. */
.ts-style-library-modal.ts-pack-detail { inset:0; border:0; border-radius:0; box-shadow:none; }
.ts-pack-detail .ts-pack-detail-head { min-height:62px; padding:10px 14px 9px; }
.ts-pack-detail .ts-pack-detail-head h2 { font-size:18px; }
.ts-pack-detail .ts-pack-detail-head > div > span { max-width:980px; }
.ts-pack-detail .ts-pack-workspace { grid-template-columns:minmax(0,1fr) 310px; }
.ts-pack-detail .ts-pack-main { padding-bottom:18px; }
.ts-pack-detail .ts-preset-grid { grid-template-columns:repeat(3,minmax(0,1fr)); }
@media (min-width: 1500px) {
  .ts-pack-detail .ts-pack-workspace { grid-template-columns:minmax(0,1fr) 326px; }
  .ts-pack-detail .ts-preset-grid { grid-template-columns:repeat(4,minmax(0,1fr)); }
}
`],

  // .ts-style-library-modal.ts-pack-detail
  [13100, `
@media (max-width: 900px) {
  .ts-style-library-modal.ts-pack-detail { inset:0; border-radius:0; }
  .ts-pack-detail .ts-pack-workspace { grid-template-columns:1fr; grid-template-rows:auto minmax(0,1fr); }
  .ts-pack-detail .ts-preset-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
}
@media (max-width: 560px) {
  .ts-pack-detail .ts-preset-grid { grid-template-columns:1fr; }
  .ts-pack-detail .ts-pack-detail-head > div > span { display:none; }
}
.ts-style-library-modal { inset:0; border:0; border-radius:0; box-shadow:none; }
.ts-style-library-head { border-radius:0; }
.ts-style-library-backdrop { background:rgba(0,0,0,.66); }
`],

  // .ts-pack-asset-bound
  [13400, `
.ts-pack-asset-bound { display:grid !important; grid-template-columns:1fr !important; gap:8px; }
.ts-pack-asset-bound-head { display:grid; grid-template-columns:auto minmax(0,1fr) auto; gap:8px; align-items:center; }
.ts-pack-asset-bound-head > div { display:grid; gap:2px; min-width:0; }
.ts-pack-asset-bound-head > div span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ts-pack-asset-bound > small { color:var(--ts-dim); font-size:8px; line-height:1.4; }
.ts-pack-asset-placement { display:grid; gap:8px; padding-top:7px; border-top:1px solid var(--ts-border); }
`],

  // .ts-pack-asset-offsets
  [13600, `
.ts-pack-asset-offsets { grid-template-columns:1fr 1fr; }
@media (max-width: 760px) {
  .ts-style-library-modal { inset:0; border-radius:0; }
}
`],

  // .ts-pack-preview[data-pack-preview="journal"]
  [14100, `
.ts-pack-preview[data-pack-preview="journal"] {
  background:
    linear-gradient(0deg, rgba(141,181,176,.08), rgba(141,181,176,.08)),
    #e9e2d5;
  color:#53615e;
}
.ts-pack-preview[data-pack-preview="journal"]::before {
  opacity:.7;
  color:color-mix(in srgb,var(--ts-quick-accent,#8db5b0) 58%,#8f8170);
  background-image:
    linear-gradient(90deg,transparent 0 8%,currentColor 8% 8.25%,transparent 8.25% 91%,currentColor 91% 91.2%,transparent 91.2%),
    repeating-linear-gradient(0deg,transparent 0 13px,rgba(90,96,91,.07) 13px 14px);
  background-size:100% 100%;
}
.ts-pack-preview[data-pack-preview="journal"] > strong { color:#475451; font-family:Georgia,serif; font-weight:700; letter-spacing:0; }
.ts-pack-preview[data-pack-preview="journal"] > small { color:#687773; letter-spacing:.09em; }
.ts-pack-preview[data-pack-preview="journal"] .ts-pack-panel { border:6px solid #fffdf7; border-radius:2px; background:linear-gradient(135deg,#a9b9b4,#667975); box-shadow:4px 6px 14px rgba(59,55,49,.22); }
.ts-pack-preview[data-pack-preview="journal"] .ts-pack-panel-a { left:11%; top:12%; width:35%; height:48%; transform:rotate(-2deg); }
.ts-pack-preview[data-pack-preview="journal"] .ts-pack-panel-a::after { content:''; position:absolute; width:42%; height:13px; left:30%; top:-12px; background:color-mix(in srgb,var(--ts-quick-accent,#8db5b0) 66%,#f5e3c6); opacity:.82; transform:rotate(3deg); }
.ts-pack-preview[data-pack-preview="journal"] .ts-pack-panel-b { right:11%; top:21%; width:31%; height:36%; transform:rotate(1.5deg); background:repeating-linear-gradient(0deg,#f7f3e9 0 10px,#dfe9e5 10px 11px); border-width:1px; }
.ts-pack-preview-large[data-pack-preview="journal"] .ts-pack-panel-a { left:10%; top:10%; width:34%; height:51%; }
.ts-pack-preview-large[data-pack-preview="journal"] .ts-pack-panel-b { right:10%; top:18%; width:33%; height:38%; }
.ts-pack-hero[data-pack-layout-preview="minimal"] .ts-pack-preview[data-pack-preview="journal"] .ts-pack-preview-rail { display:block; left:28%; top:18px; bottom:18px; width:1px; background:color-mix(in srgb,var(--ts-quick-accent,#8db5b0) 70%,#766e63); box-shadow:none; opacity:.6; }
.ts-pack-hero[data-pack-layout-preview="minimal"] .ts-pack-preview[data-pack-preview="journal"] .ts-pack-panel-a { left:8%; top:18%; width:15%; height:42%; }
.ts-pack-hero[data-pack-layout-preview="minimal"] .ts-pack-preview[data-pack-preview="journal"] .ts-pack-panel-b { left:34%; right:10%; top:20%; width:auto; height:29%; transform:none; }
.ts-pack-hero[data-pack-layout-preview="minimal"] .ts-pack-preview[data-pack-preview="journal"] > strong,
.ts-pack-hero[data-pack-layout-preview="minimal"] .ts-pack-preview[data-pack-preview="journal"] > small {
  left:34%;
}
/* The library had grown into a full-screen workspace while still using the
   microtype and elastic card rows from its compact-drawer ancestry. This pass
   gives the browser adult spacing, collapses the empty description acreage,
   turns pack sections into real sticky navigation, and finally gives Visual
   Novel its own preview identity. */
.ts-library-browser .ts-library-workspace { grid-template-columns:248px minmax(0,1fr); }
.ts-library-browser .ts-library-sidebar { gap:15px; padding:16px; }
.ts-library-browser .ts-library-view-nav { gap:6px; }
.ts-library-browser .ts-library-view-nav button { grid-template-columns:24px minmax(0,1fr); gap:9px; min-height:42px; border-radius:9px; padding:9px 10px; font-size:11px; font-weight:650; }
.ts-library-browser .ts-library-view-nav button > span { width:24px; height:24px; font-size:11px; }
.ts-library-browser .ts-library-side-status { gap:5px; padding:13px 11px; }
.ts-library-browser .ts-library-side-status > strong { font-size:12px; }
.ts-library-browser .ts-library-side-status > p { font-size:9px; line-height:1.5; }
.ts-library-browser .ts-library-tune > summary { min-height:54px; padding:10px 11px; }
.ts-library-browser .ts-library-tune > summary strong { font-size:10px; }
.ts-library-browser .ts-library-tune > summary span { font-size:8.5px; }
.ts-library-browser .ts-library-results-toolbar { gap:10px; padding:14px 18px 13px; }
.ts-library-browser .ts-library-results-title strong { font-size:14px; }
.ts-library-browser .ts-library-results-title > span { font-size:9.5px; }
.ts-library-browser .ts-library-search .ts-search { min-height:38px; font-size:11px; }
.ts-library-browser .ts-library-filter-trigger { height:38px; font-size:10px; }
.ts-library-browser .ts-style-library-scroll { padding:17px 18px 30px; }
.ts-library-browser .ts-library-group + .ts-library-group { margin-top:26px; }
.ts-library-browser .ts-library-group-head { margin:0 2px 10px; }
.ts-library-browser .ts-library-group-head small { line-height:1.35; }
/* Descriptions were intentionally removed; stop reserving their old apartment. */
.ts-library-browser .ts-pack-grid { gap:13px; }
.ts-library-browser .ts-pack-open { grid-template-rows:132px auto; min-height:0; }
.ts-library-browser .ts-pack-preview { min-height:132px; }
.ts-library-browser .ts-pack-preview > strong { font-size:19px; }
.ts-library-browser .ts-pack-preview > small { font-size:8px; }
.ts-library-browser .ts-pack-copy { min-height:64px; padding:11px 42px 12px 12px; }
.ts-library-browser .ts-pack-copy strong { font-size:12.5px; }
.ts-library-browser .ts-pack-copy > span { margin-top:7px; font-size:8px; }
.ts-library-browser .ts-preset-grid { align-items:start; gap:13px; }
.ts-library-browser .ts-preset-card { grid-template-rows:122px auto auto; }
.ts-library-browser .ts-preset-card-copy { padding:10px 10px 8px; }
.ts-library-browser .ts-preset-card-copy strong { font-size:11.5px; line-height:1.2; }
.ts-library-browser .ts-preset-card-copy .ts-library-targets span { font-size:7.7px; }
.ts-library-browser .ts-library-badges { gap:5px; margin-top:7px; }
.ts-library-browser .ts-library-badge { padding:3px 6px!important; font-size:7.3px!important; }
.ts-library-browser .ts-library-card-actions { padding:0 9px 9px; }
.ts-library-browser .ts-library-card-actions .ts-btn { min-height:34px; font-size:9.5px; }
/* Visual Novel finally stops borrowing the generic purple pack thumbnail. */
.ts-pack-preview[data-pack-preview="visual-novel"] {
  background:
    radial-gradient(circle at 72% 24%,color-mix(in srgb,var(--ts-quick-accent,#b88cff) 28%,transparent),transparent 34%),
    linear-gradient(150deg,#08070d 0%,#130c1e 58%,#08070d 100%);
}
.ts-pack-preview[data-pack-preview="visual-novel"]::before {
  opacity:.76;
  color:color-mix(in srgb,var(--ts-quick-accent,#b88cff) 78%,#ffffff);
  background-image:
    linear-gradient(90deg,transparent 0 4%,currentColor 4% 4.18%,transparent 4.18% 95.82%,currentColor 95.82% 96%,transparent 96%),
    linear-gradient(0deg,transparent 0 76%,color-mix(in srgb,currentColor 34%,transparent) 76% 76.4%,transparent 76.4%),
    radial-gradient(circle,currentColor .65px,transparent .8px);
  background-size:100% 100%,100% 100%,13px 13px;
}
.ts-pack-preview[data-pack-preview="visual-novel"] .ts-pack-panel { transform:none; }
.ts-pack-preview[data-pack-preview="visual-novel"] .ts-pack-panel-a {
  left:7%;
  top:9%;
  width:49%;
  height:49%;
  border:1px solid color-mix(in srgb,var(--ts-quick-accent,#b88cff) 64%,transparent);
  border-radius:8px 8px 2px 2px;
  background:
    linear-gradient(180deg,transparent 48%,rgba(4,3,8,.84)),
    radial-gradient(ellipse at 58% 32%,color-mix(in srgb,var(--ts-quick-accent,#b88cff) 32%,#d8b2ca),transparent 24%),
    linear-gradient(135deg,#252433,#09090f 72%);
  box-shadow:inset 0 -20px 34px rgba(0,0,0,.55),0 8px 24px rgba(0,0,0,.2);
}
.ts-pack-preview[data-pack-preview="visual-novel"] .ts-pack-panel-a::after {
  content:'♥';
  position:absolute;
  right:9px;
  bottom:7px;
  color:var(--ts-quick-accent,#b88cff);
  font-size:12px;
  text-shadow:0 0 12px currentColor;
}
.ts-pack-preview[data-pack-preview="visual-novel"] .ts-pack-panel-b {
  left:31%;
  right:6%;
  top:auto;
  bottom:12%;
  width:auto;
  height:31%;
  border:1px solid color-mix(in srgb,var(--ts-quick-accent,#b88cff) 70%,#ffffff 8%);
  border-radius:5px;
  background:linear-gradient(180deg,rgba(23,13,35,.9),rgba(9,6,15,.96));
  box-shadow:inset 0 0 0 2px rgba(255,255,255,.025),0 10px 30px rgba(0,0,0,.34);
}
.ts-pack-preview[data-pack-preview="visual-novel"] .ts-pack-panel-b::before,
.ts-pack-preview[data-pack-preview="visual-novel"] .ts-pack-panel-b::after {
  content:'';
  position:absolute;
  left:10px;
  right:18%;
  height:1px;
  background:color-mix(in srgb,var(--ts-quick-text,var(--ts-text)) 58%,transparent);
}
.ts-pack-preview[data-pack-preview="visual-novel"] .ts-pack-panel-b::before { top:10px; }
.ts-pack-preview[data-pack-preview="visual-novel"] .ts-pack-panel-b::after { top:17px; right:38%; opacity:.65; }
.ts-pack-preview[data-pack-preview="visual-novel"] > strong { color:var(--ts-quick-text,var(--ts-text)); font-family:Georgia,serif; letter-spacing:.02em; text-shadow:0 3px 16px #000; }
.ts-pack-preview[data-pack-preview="visual-novel"] > small { color:color-mix(in srgb,var(--ts-quick-text,var(--ts-text)) 70%,transparent); }
/* Workbench hierarchy: banner first, then sticky section navigation, then cards. */
.ts-pack-detail .ts-pack-hero { position:relative; grid-template-columns:1fr; min-height:150px; }
.ts-pack-detail .ts-pack-preview-large { min-height:150px; border-right:0; }
.ts-pack-detail .ts-pack-summary {
  position:absolute;
  z-index:4;
  top:12px;
  right:14px;
  align-self:auto;
  min-width:160px;
  border:1px solid color-mix(in srgb,var(--ts-accent) 32%,var(--ts-border));
  border-radius:10px;
  padding:9px 10px;
  background:color-mix(in srgb,var(--ts-panel) 82%,transparent);
  box-shadow:0 8px 28px rgba(0,0,0,.22);
  backdrop-filter:blur(10px);
  -webkit-backdrop-filter:blur(10px);
}
.ts-pack-detail .ts-pack-summary > strong { margin-top:7px; font-size:11px; }
.ts-pack-detail .ts-pack-preview-large > strong { font-size:27px; }
.ts-pack-detail .ts-pack-preview-large > small { font-size:8px; }
.ts-pack-detail .ts-pack-section-nav {
  position:sticky;
  top:0;
  z-index:8;
  display:flex;
  align-items:stretch;
  gap:6px;
  overflow-x:auto;
  padding:9px 14px;
  border-bottom:1px solid var(--ts-border);
  background:color-mix(in srgb,var(--ts-panel) 96%,transparent);
  backdrop-filter:blur(14px);
  -webkit-backdrop-filter:blur(14px);
  scrollbar-width:none;
}
.ts-pack-detail .ts-pack-section-nav::-webkit-scrollbar { display:none; }
.ts-pack-detail .ts-pack-section-nav > span { display:flex; align-items:center; flex:none; margin:0 3px 0 0; color:var(--ts-dim); font-size:8px; font-weight:800; letter-spacing:.08em; text-transform:uppercase; }
.ts-pack-detail .ts-pack-section-nav button {
  appearance:none;
  display:grid;
  grid-template-columns:minmax(0,1fr) auto;
  gap:10px;
  align-items:center;
  flex:1 0 145px;
  min-height:42px;
  border:1px solid var(--ts-border);
  border-radius:9px;
  padding:8px 10px;
  background:color-mix(in srgb,var(--ts-elevated) 66%,transparent);
  color:var(--ts-muted);
  cursor:pointer;
  font:inherit;
  font-size:10px;
  font-weight:720;
  text-align:left;
  transition:border-color .12s ease,background .12s ease,color .12s ease;
}
.ts-pack-detail .ts-pack-section-nav button small { display:grid; place-items:center; min-width:22px; height:22px; border-radius:999px; background:var(--lumiverse-fill-subtle,rgba(255,255,255,.05)); color:var(--ts-dim); font-size:8px; }
.ts-pack-detail .ts-pack-section-nav button:hover { border-color:color-mix(in srgb,var(--ts-accent) 52%,var(--ts-border)); color:var(--ts-text); }
.ts-pack-detail .ts-pack-section-nav button[aria-current="true"] { border-color:color-mix(in srgb,var(--ts-accent) 72%,var(--ts-border)); background:var(--ts-accent-soft); color:var(--ts-text); box-shadow:inset 0 -2px 0 var(--ts-accent); }
.ts-pack-detail .ts-pack-section-nav button[aria-current="true"] small { color:var(--ts-accent); background:color-mix(in srgb,var(--ts-accent) 14%,transparent); }
.ts-pack-detail .ts-pack-recipe-section { scroll-margin-top:72px; }
.ts-pack-detail .ts-pack-detail-scroll { padding:18px 18px 30px; }
.ts-pack-detail .ts-pack-recipe-section + .ts-pack-recipe-section { margin-top:30px; padding-top:4px; border-top:1px solid color-mix(in srgb,var(--ts-border) 70%,transparent); }
.ts-pack-detail .ts-pack-section-head { margin-bottom:11px; }
.ts-pack-detail .ts-pack-section-head strong { font-size:13px; }
.ts-pack-detail .ts-pack-section-head small { font-size:8.5px; }
.ts-pack-detail .ts-pack-section-tools .ts-btn { min-height:30px; padding:5px 9px; font-size:8.5px; }
/* The right rail was functionally good and typographically microscopic. */
.ts-pack-detail .ts-pack-sidebar { padding:12px; }
.ts-pack-detail .ts-pack-sidebar-inner { gap:11px; }
.ts-pack-detail .ts-pack-side-actions { padding:12px; }
.ts-pack-detail .ts-pack-side-heading strong { font-size:12px; }
.ts-pack-detail .ts-pack-layout-picker button { min-height:32px; font-size:9.5px; }
.ts-pack-detail .ts-pack-selection-summary { gap:6px; }
.ts-pack-detail .ts-pack-selection-summary > div { padding:8px; }
.ts-pack-detail .ts-pack-selection-summary strong { font-size:13px; }
.ts-pack-detail .ts-pack-selection-summary span { font-size:8px; }
.ts-pack-detail .ts-pack-selection-tools button { padding:5px 8px; font-size:8px; }
.ts-pack-detail .ts-pack-main-actions-workbench .ts-btn,
.ts-pack-detail .ts-pack-secondary-actions .ts-btn {
  min-height:35px;
  font-size:9px;
}
.ts-pack-detail .ts-pack-side-section > summary { padding:11px 12px; }
.ts-pack-detail .ts-pack-side-section > summary strong { font-size:10.5px; }
.ts-pack-detail .ts-pack-side-section > summary span:not(.ts-chip) { font-size:8px; }
.ts-pack-detail .ts-pack-manifest-group > span { font-size:8px; }
.ts-pack-detail .ts-pack-manifest-row { grid-template-columns:22px minmax(0,1fr) auto; gap:7px; padding:7px; }
.ts-pack-detail .ts-pack-manifest-row strong { font-size:9.5px; }
.ts-pack-detail .ts-pack-manifest-row small { font-size:8px; }
.ts-pack-detail .ts-pack-manifest-row i { font-size:7px; }
.ts-pack-detail .ts-pack-card-select { min-height:27px; padding:4px 8px 4px 5px; font-size:8px; }
.ts-pack-detail .ts-pack-recipe-card { grid-template-rows:118px auto auto; }
.ts-pack-detail .ts-preset-card-copy { padding:9px 9px 7px; }
.ts-pack-detail .ts-preset-card-copy strong { font-size:10.5px; }
.ts-pack-detail .ts-library-badge { font-size:7px!important; }
@media (max-width: 900px) {
  .ts-library-browser .ts-library-workspace { grid-template-columns:190px minmax(0,1fr); }
  .ts-pack-detail .ts-pack-summary { right:10px; top:10px; }
}
@media (max-width: 760px) {
  .ts-pack-detail .ts-pack-summary { display:none; }
  .ts-pack-detail .ts-pack-section-nav { padding:7px 9px; }
  .ts-pack-detail .ts-pack-section-nav > span { display:none; }
  .ts-pack-detail .ts-pack-section-nav button { flex:0 0 132px; min-height:38px; padding:7px 8px; font-size:9px; }
  .ts-pack-detail .ts-pack-detail-scroll { padding:13px 10px 24px; }
}
@media (max-width: 600px) {
  .ts-library-browser .ts-library-workspace { grid-template-columns:1fr; }
  .ts-library-browser .ts-library-sidebar { display:grid; grid-template-columns:1fr auto; gap:8px; overflow:visible; padding:9px 10px; border-right:0; border-bottom:1px solid var(--ts-border); }
  .ts-library-browser .ts-library-view-nav { display:flex; gap:4px; overflow-x:auto; }
  .ts-library-browser .ts-library-view-nav button { display:flex; flex:none; min-height:36px; padding:7px 9px; font-size:9px; }
  .ts-library-browser .ts-library-view-nav button > span { width:20px; height:20px; }
  .ts-library-browser .ts-library-side-status { display:none; }
  .ts-library-browser .ts-library-tune { margin:0; align-self:start; }
  .ts-library-browser .ts-style-library-scroll { padding:12px 10px 22px; }
  .ts-library-browser .ts-pack-open { grid-template-columns:120px minmax(0,1fr); grid-template-rows:1fr; min-height:138px; }
  .ts-library-browser .ts-pack-preview { min-height:138px; border-right:1px solid var(--ts-border); border-bottom:0; }
  .ts-library-browser .ts-pack-copy { min-height:0; justify-content:center; }
}
/* The library has only a handful of stable surface families. Keep that
   primary browse axis visible beside the current result heading; reserve the
   filter sheet for compatibility/family constraints that actually need it. */
.ts-library-browser .ts-library-results-title {
  display:grid;
  grid-template-columns:auto minmax(0,1fr) auto;
  gap:16px;
  align-items:end;
}
.ts-library-browser .ts-library-results-heading { min-width:max-content; }
.ts-library-browser .ts-library-surface-nav {
  display:flex;
  min-width:0;
  gap:6px;
  align-items:center;
  overflow-x:auto;
  padding:0 2px 1px;
  scrollbar-width:none;
}
.ts-library-browser .ts-library-surface-nav::-webkit-scrollbar { display:none; }
.ts-library-browser .ts-library-surface-nav button {
  appearance:none;
  flex:none;
  min-height:30px;
  border:1px solid var(--ts-border);
  border-radius:999px;
  padding:6px 11px;
  background:transparent;
  color:var(--ts-muted);
  cursor:pointer;
  font:inherit;
  font-size:9.5px;
  font-weight:680;
  line-height:1;
}
.ts-library-browser .ts-library-surface-nav button:hover {
  border-color:color-mix(in srgb,var(--ts-accent) 48%,var(--ts-border));
  color:var(--ts-text);
  background:var(--lumiverse-fill-subtle,rgba(255,255,255,.035));
}
.ts-library-browser .ts-library-surface-nav button[aria-pressed="true"] {
  border-color:color-mix(in srgb,var(--ts-accent) 78%,var(--ts-border));
  background:var(--ts-accent-soft);
  color:var(--ts-text);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ts-accent) 22%,transparent);
}
.ts-library-browser .ts-library-filter-trigger { min-width:108px; }
@media (max-width: 760px) {
  .ts-library-browser .ts-library-results-title {
    grid-template-columns:minmax(0,1fr) auto;
    align-items:center;
    gap:8px;
  }
  .ts-library-browser .ts-library-results-heading { grid-column:1; grid-row:1; }
  .ts-library-browser .ts-library-results-title > [data-library-result-count] { grid-column:2; grid-row:1; }
  .ts-library-browser .ts-library-surface-nav {
    grid-column:1 / -1;
    grid-row:2;
    margin-top:2px;
  }
  .ts-library-browser .ts-library-surface-nav button { min-height:29px; padding:6px 10px; font-size:8.5px; }
  .ts-library-browser .ts-library-filter-trigger { min-width:92px; }
}
`],

  // .ts-library-view-nav button[data-library-view="my-styles"]
  [14800, `
.ts-library-view-nav button[data-library-view="my-styles"] { margin-top:7px; border-top-color:color-mix(in srgb,var(--ts-accent) 26%,transparent); }
`],

  // .ts-library-browser .ts-library-view-nav
  [16600, `
@media (max-width: 760px) {
  .ts-library-browser .ts-library-view-nav { grid-template-columns:none; }
  .ts-library-view-nav button[data-library-view="my-styles"] { margin-top:0; }
}
`],

  // .ts-library-view-nav button
  [18100, `
.ts-library-view-nav button { font-size:10.5px; }
.ts-library-side-status > strong { font-size:11px; }
.ts-library-side-status > p { font-size:9px; }
.ts-library-tune > summary strong { font-size:10px; }
.ts-library-tune > summary span { font-size:8.5px; }
.ts-library-results-title strong { font-size:13px; }
.ts-library-results-title > span { font-size:9px; }
.ts-library-browser .ts-library-search > span { font-size:8.5px; }
.ts-library-browser .ts-library-group-head strong { font-size:12px; }
.ts-library-browser .ts-library-group-head small { font-size:9px; }
`],

  // .ts-library-view-nav button
  [18700, `
@media (max-width: 520px) {
  .ts-library-view-nav button { font-size:10px; }
}
/* Quick-look actions stay on one line. Reset no longer rents a second row. */
.ts-preset-card-actions:not(.ts-library-card-actions) { grid-template-columns:minmax(0,1fr) 34px 34px; }
.ts-preset-card-actions:not(.ts-library-card-actions):not(:has(.ts-preset-reset)) { grid-template-columns:minmax(0,1fr) 34px; }
.ts-preset-card-compact .ts-preset-card-actions { align-items:stretch; }
`],

  // .ts-preset-preview[data-preset-preview="editorial-roster"]
  [19400, `
.ts-preset-preview[data-preset-preview="editorial-roster"] { background:linear-gradient(100deg,#dad5cb,#cfd5d1); border-color:#6d7c82; }
.ts-preset-preview[data-preset-preview="editorial-roster"]::before { content:'CONTRIBUTORS'; position:absolute; left:10px; top:14px; color:#53636a; font:800 6px/1 ui-monospace,monospace; letter-spacing:.9px; opacity:.72; }
.ts-preset-preview[data-preset-preview="editorial-roster"] .ts-preview-avatar { left:18px; top:35px; width:25px; height:25px; border:1px solid #68787e; border-radius:1px; filter:saturate(.62) grayscale(.08); box-shadow:46px 0 0 -1px #d4d0c8,92px 0 0 -1px #d4d0c8; }
.ts-preset-preview[data-preset-preview="editorial-roster"] .ts-preview-name { left:13px; top:64px; width:35px; color:#39474c; font-family:Georgia,serif; font-size:7px; text-align:center; box-shadow:46px 8px 0 -7px #52666d; }
.ts-preset-preview[data-preset-preview="editorial-roster"] .ts-preview-meta { display:none; }
.ts-preset-preview[data-preset-preview="editorial-roster"] .ts-preview-line { display:none; }
`],

  // .ts-style-library-head-actions
  [19700, `
/* Header actions remain reachable in either presentation. */
.ts-style-library-head-actions,
.ts-pack-head-actions {
  display:flex;
  align-items:center;
  justify-content:flex-end;
  gap:7px;
}
.ts-library-presentation-toggle {
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:6px;
  min-height:34px;
  padding:6px 9px;
  white-space:nowrap;
}
.ts-library-presentation-toggle > span:first-child { font-size:12px; }
.ts-library-presentation-toggle > span:last-child { font-size:8.5px; font-weight:720; }
/* Native dock mode: the host owns placement and resize geometry. Palette owns
   only the panel contents, so there is no fixed overlay/backdrop at all. */
.ts-style-library-dock-host {
  min-width:0;
  min-height:0;
  height:100%;
  overflow:hidden;
}
.ts-style-library-root-docked {
  position:relative;
  inset:auto;
  z-index:auto;
  width:100%;
  height:100%;
  min-width:0;
  min-height:0;
  overflow:hidden;
}
.ts-style-library-root-docked .ts-style-library-backdrop { display:none!important; }
.ts-style-library-root-docked .ts-style-library-modal {
  position:relative!important;
  inset:auto!important;
  width:100%;
  height:100%;
  min-width:0;
  min-height:0;
  border:0!important;
  border-radius:0!important;
  box-shadow:none!important;
}
.ts-style-library-root-docked .ts-style-library-head {
  padding:10px 11px 9px;
  align-items:center;
}
.ts-style-library-root-docked .ts-style-library-head h2 { font-size:16px; }
.ts-style-library-root-docked .ts-style-library-head > div > span { display:none; }
.ts-style-library-root-docked .ts-library-presentation-toggle > span:last-child { display:none; }
.ts-style-library-root-docked .ts-library-presentation-toggle { width:34px; padding:0; }
.ts-style-library-root-docked .ts-library-workspace {
  grid-template-columns:1fr!important;
  grid-template-rows:auto minmax(0,1fr);
}
.ts-style-library-root-docked .ts-library-sidebar {
  display:grid!important;
  grid-template-columns:1fr!important;
  gap:8px!important;
  min-height:0;
  overflow:visible!important;
  padding:9px 10px!important;
  border-right:0!important;
  border-bottom:1px solid var(--ts-border);
}
.ts-style-library-root-docked .ts-library-view-nav {
  display:flex!important;
  gap:4px!important;
  overflow-x:auto;
  scrollbar-width:none;
}
.ts-style-library-root-docked .ts-library-view-nav::-webkit-scrollbar { display:none; }
.ts-style-library-root-docked .ts-library-view-nav button {
  display:flex!important;
  flex:none;
  width:auto;
  min-height:34px;
  padding:6px 8px;
  font-size:8.5px;
}
.ts-style-library-root-docked .ts-library-view-nav button > span { width:18px; height:18px; }
.ts-style-library-root-docked .ts-library-side-status { display:none!important; }
.ts-style-library-root-docked .ts-library-tune {
  width:100%;
  margin:0!important;
  align-self:stretch!important;
}
.ts-style-library-root-docked .ts-library-tune > summary { min-height:38px; padding:7px 9px; }
.ts-style-library-root-docked .ts-library-tune > summary > div {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:8px;
}
.ts-style-library-root-docked .ts-library-results-toolbar { padding:10px; }
.ts-style-library-root-docked .ts-library-results-title {
  grid-template-columns:minmax(0,1fr) auto;
  align-items:center;
  gap:7px;
}
.ts-style-library-root-docked .ts-library-results-heading { grid-column:1; grid-row:1; }
.ts-style-library-root-docked .ts-library-results-title > [data-library-result-count] { grid-column:2; grid-row:1; }
.ts-style-library-root-docked .ts-library-surface-nav {
  grid-column:1 / -1;
  grid-row:2;
  margin-top:1px;
}
.ts-style-library-root-docked .ts-library-search-row {
  grid-template-columns:minmax(0,1fr) auto;
  gap:7px;
}
.ts-style-library-root-docked .ts-library-search { grid-column:1 / -1; }
.ts-style-library-root-docked .ts-library-pack-owned-toggle { justify-self:start; }
.ts-style-library-root-docked .ts-library-filter-trigger { min-width:90px; }
.ts-style-library-root-docked .ts-style-library-scroll { padding:11px 10px 22px!important; }
.ts-style-library-root-docked .ts-pack-grid { grid-template-columns:1fr!important; gap:12px!important; }
.ts-style-library-root-docked .ts-pack-open {
  grid-template-columns:116px minmax(0,1fr)!important;
  grid-template-rows:1fr!important;
  min-height:132px!important;
}
.ts-style-library-root-docked .ts-pack-preview {
  min-height:132px!important;
  border-right:1px solid var(--ts-border)!important;
  border-bottom:0!important;
}
.ts-style-library-root-docked .ts-pack-copy { min-height:0!important; justify-content:center; }
.ts-style-library-root-docked .ts-style-library-modal .ts-preset-grid { grid-template-columns:1fr!important; }
/* Pack workbench in a 340–720px native dock uses one scroll lane. Controls
   come first, then the recipe gallery, instead of crushing a 310px side rail. */
.ts-style-library-root-docked .ts-pack-workspace {
  display:flex!important;
  flex-direction:column;
  min-height:0;
  overflow:auto!important;
  scrollbar-width:thin;
}
.ts-style-library-root-docked .ts-pack-sidebar {
  order:-1;
  flex:none;
  overflow:visible!important;
  padding:10px!important;
  border-left:0!important;
  border-bottom:1px solid var(--ts-border);
}
.ts-style-library-root-docked .ts-pack-main {
  flex:none;
  overflow:visible!important;
  min-height:0;
}
.ts-style-library-root-docked .ts-pack-detail .ts-pack-hero { min-height:116px; }
.ts-style-library-root-docked .ts-pack-detail .ts-pack-preview-large { min-height:116px; }
.ts-style-library-root-docked .ts-pack-detail .ts-pack-summary { display:none; }
.ts-style-library-root-docked .ts-pack-detail .ts-pack-detail-scroll { padding:13px 10px 24px; }
.ts-style-library-root-docked .ts-pack-detail .ts-pack-section-nav { position:sticky; top:0; }
@media (max-width: 760px) {
  .ts-style-library-root:not(.ts-style-library-root-docked) .ts-style-library-modal {
    top:max(var(--app-interactive-safe-top, 0px), env(safe-area-inset-top, 0px))!important;
    right:env(safe-area-inset-right, 0px)!important;
    bottom:env(safe-area-inset-bottom, 0px)!important;
    left:env(safe-area-inset-left, 0px)!important;
    height:auto!important;
  }
  .ts-style-library-root:not(.ts-style-library-root-docked) .ts-style-library-head {
    min-height:58px;
    align-items:center;
    padding:10px max(12px,env(safe-area-inset-right,0px)) 9px max(12px,env(safe-area-inset-left,0px));
  }
  .ts-style-library-head .ts-btn-icon {
    flex:none;
    width:42px;
    min-width:42px;
    height:42px;
    min-height:42px;
  }
  .ts-library-presentation-toggle { display:none; }
}
`],

  // .ts-library-browser .ts-library-sidebar
  [19900, `
@media (max-width: 600px) {
  .ts-library-browser .ts-library-sidebar {
    grid-template-columns:minmax(0,1fr)!important;
    gap:8px!important;
  }
  .ts-library-browser .ts-library-view-nav {
    width:100%;
    min-width:0;
  }
  .ts-library-browser .ts-library-tune {
    grid-column:1 / -1;
    width:100%;
    margin:0!important;
    align-self:stretch!important;
  }
  .ts-library-browser .ts-library-tune > summary {
    width:100%;
    min-height:42px;
    padding:7px 9px;
  }
  .ts-library-browser .ts-pack-grid {
    grid-template-columns:1fr!important;
    gap:14px!important;
  }
  .ts-library-browser .ts-pack-card { border-radius:14px; }
}
/* Mobile's view strip should read like the dock strip, not like a sequence of
   mysterious full-width pages. The browse/filter block can also get out of
   the way without hiding the actual style cards. */
.ts-library-mobile-browse-toggle { display:none; }
`],

  // .ts-library-browser .ts-library-view-nav
  [20100, `
@media (max-width: 600px) {
  .ts-library-browser .ts-library-view-nav {
    display:flex!important;
    width:100%!important;
    min-width:0!important;
    gap:4px!important;
    overflow-x:auto!important;
    overflow-y:hidden!important;
    padding:0 18px 1px 0;
    scroll-snap-type:x proximity;
    overscroll-behavior-inline:contain;
    scrollbar-width:none;
  }
  .ts-library-browser .ts-library-view-nav::-webkit-scrollbar { display:none; }
  .ts-library-browser .ts-library-view-nav button {
    flex:0 0 auto!important;
    width:auto!important;
    min-width:max-content!important;
    scroll-snap-align:start;
  }
  .ts-library-mobile-browse-toggle {
    appearance:none;
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:10px;
    width:100%;
    min-height:42px;
    border:0;
    border-bottom:1px solid var(--ts-border);
    padding:8px 11px;
    background:color-mix(in srgb,var(--ts-elevated) 78%,transparent);
    color:var(--ts-text);
    cursor:pointer;
    font:inherit;
    text-align:left;
  }
  .ts-library-mobile-browse-toggle > span { display:grid; gap:1px; min-width:0; }
  .ts-library-mobile-browse-toggle small {
    color:var(--ts-dim);
    font-size:7px;
    font-weight:800;
    letter-spacing:.08em;
    text-transform:uppercase;
  }
  .ts-library-mobile-browse-toggle strong { overflow:hidden; font-size:10px; text-overflow:ellipsis; white-space:nowrap; }
  .ts-library-mobile-browse-toggle b { color:var(--ts-muted); font-size:11px; font-weight:500; transition:transform .14s ease; }
  .ts-library-results.is-mobile-browse-collapsed .ts-library-mobile-browse-toggle b { transform:rotate(-90deg); }
  .ts-library-results.is-mobile-browse-collapsed .ts-library-results-toolbar { display:none!important; }
}
@media (max-width: 520px) {
  .ts-library-browser .ts-pack-open {
    grid-template-columns:1fr!important;
    grid-template-rows:126px auto!important;
    min-height:0!important;
  }
  .ts-library-browser .ts-pack-preview {
    min-height:126px!important;
    border-right:0!important;
    border-bottom:1px solid var(--ts-border)!important;
  }
  .ts-library-browser .ts-pack-copy {
    min-height:76px!important;
    padding:12px 48px 13px 13px!important;
    justify-content:center;
  }
}
@media (max-width: 600px) {
  .ts-library-browser .ts-library-results {
    grid-template-rows:auto auto minmax(0,1fr)!important;
  }
  .ts-library-browser .ts-library-results.is-mobile-browse-collapsed {
    grid-template-rows:auto minmax(0,1fr)!important;
  }
}
@media (max-width: 760px) {
  .ts-pack-sidebar-inner > .ts-pack-side-section[open] {
    grid-column:1 / -1;
    width:100%;
    min-width:0;
  }
}
`],
  [23000, `
/* Library is an inline workspace. Only deliberate actions open the gallery. */
.ts-library-landing { min-width:0; container-type:inline-size; }
.ts-library-landing-head,.ts-landing-section-head { display:flex; justify-content:space-between; align-items:center; gap:8px; }
.ts-library-landing-head { margin-bottom:12px; }
.ts-library-landing-head h2 { margin:0; font-size:18px; line-height:1.25; letter-spacing:-.025em; }
.ts-library-landing-head p,.ts-landing-section-head p { margin:4px 0 0; font-size:11px; color:var(--ts-muted); overflow-wrap:anywhere; }
.ts-library-landing-head .ts-btn { display:flex; align-items:center; gap:5px; min-height:36px; flex:none; font-size:11px; }
.ts-library-shortcuts { display:flex; flex-wrap:wrap; gap:5px; }
.ts-library-shortcuts button { flex:1 1 30%; justify-content:center; }
.ts-library-shortcuts button[aria-pressed="true"] { border-color:var(--ts-accent); background:var(--ts-accent-soft); }
.ts-library-shortcuts button,.ts-landing-packs button { appearance:none; display:flex; align-items:center; min-width:0; gap:7px; padding:9px; min-height:38px; border:1px solid var(--ts-border); border-radius:8px; background:var(--ts-elevated); color:var(--ts-text); font:inherit; font-size:12px; text-align:left; cursor:pointer; }
.ts-library-shortcuts button:hover,.ts-landing-packs button:hover { border-color:var(--ts-accent); background:var(--ts-hover); }
.ts-library-shortcuts button svg { color:var(--ts-accent); flex:none; }
.ts-landing-section-head { margin:20px 0 9px; }
.ts-landing-section-head h3 { margin:0; font-size:14px; font-weight:650; }
.ts-landing-section-head > span { color:var(--ts-muted); font-size:11px; white-space:nowrap; }
.ts-landing-options { display:grid; gap:6px; margin-bottom:10px; }
.ts-landing-source { display:grid; grid-template-columns:auto minmax(0,1fr); align-items:center; gap:8px; color:var(--ts-muted); font-size:11px; }
.ts-landing-source .ts-select { min-height:34px; width:100%; min-width:0; font:inherit; font-size:12px; color:var(--ts-text); background:var(--ts-elevated); border:1px solid var(--ts-border); border-radius:6px; padding:5px 8px; }
.ts-landing-source .ts-select option { color:var(--ts-text); background:var(--ts-elevated); }
.ts-library-landing .ts-quick-palette-fold { margin:0; }
.ts-library-landing .ts-quick-palette-fold > summary { min-height:36px; }
.ts-library-landing .ts-quick-palette-fold > summary strong,.ts-library-landing .ts-quick-palette-fold > summary span { font-size:11px; }
.ts-library-landing .ts-preset-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:9px; align-items:stretch; }
.ts-library-landing .ts-preset-card { grid-template-rows:112px minmax(0,1fr) auto; border-radius:9px; }
.ts-library-landing .ts-preset-card-copy { padding:9px; }
.ts-library-landing .ts-preset-card-title strong { font-size:12px; line-height:1.3; }
.ts-library-landing .ts-preset-card-copy > span { display:block; margin-top:5px; color:var(--ts-muted); font-size:10px; text-transform:none; letter-spacing:0; line-height:1.35; }
.ts-library-landing .ts-preset-card-actions:not(.ts-library-card-actions):not(:has(.ts-preset-reset)) { grid-template-columns:minmax(0,1fr) 30px 30px; gap:4px; padding:0 7px 7px; }
.ts-library-landing .ts-preset-card-actions .ts-btn { min-height:34px; font-size:11px; padding:4px; }
.ts-library-landing .ts-preset-card-actions .ts-btn-icon { width:30px; }
.ts-library-landing .ts-preset-card-actions .ts-btn-icon[aria-pressed="true"] { color:var(--ts-accent); }
.ts-landing-packs { display:grid; gap:6px; }
.ts-landing-packs button { padding:5px; gap:9px; min-height:58px; }
.ts-landing-pack-art { width:86px; height:48px; flex:none; border-radius:5px; overflow:hidden; }
.ts-landing-pack-copy { display:grid; flex:1; gap:3px; min-width:0; }
.ts-landing-pack-copy strong { font-size:12px; }
.ts-landing-pack-copy small { font-size:11px; color:var(--ts-muted); }
.ts-landing-packs button > svg { color:var(--ts-muted); margin-right:4px; flex:none; }
.ts-pack-artwork { display:block; width:100%; height:100%; --cover-accent:var(--ts-quick-accent,var(--ts-accent,#a995e8)); }
.ts-pack-preview:has(> .ts-pack-artwork)::before,.ts-pack-preview:has(> .ts-pack-artwork)::after { content:none; }
.ts-pack-preview > .ts-pack-artwork { position:absolute; inset:0; }
.ts-pack-preview:has(> .ts-pack-artwork) > strong,.ts-pack-preview:has(> .ts-pack-artwork) > small { display:none; }
/* Covers are illustrations, not layout-specific screenshots. Keep the whole artwork visible. */
.ts-pack-preview > .ts-pack-artwork { background:var(--ts-elevated); }
.ts-pack-detail .ts-pack-hero { grid-template-columns:minmax(0,1fr) minmax(0,1fr); }
.ts-pack-detail .ts-pack-preview-large > .ts-pack-artwork { position:relative; height:150px; width:100%; }
.ts-pack-detail .ts-pack-summary { position:static; align-self:center; min-width:0; margin:10px; background:var(--ts-surface); box-shadow:none; backdrop-filter:none; -webkit-backdrop-filter:none; }
.ts-pack-detail .ts-pack-preview-large { min-height:150px; }
.ts-library-landing .ts-saved-style-grid { grid-template-columns:minmax(0,1fr); }
.ts-library-landing .ts-saved-style-card { grid-template-columns:auto minmax(0,1fr); }
.ts-library-landing .ts-saved-style-actions { grid-column:1/-1; }
.ts-library-landing .ts-landing-empty { min-height:120px; padding:18px; }
.ts-library-empty[hidden] { display:none!important; }
.ts-pack-favorite { background:var(--ts-surface); color:var(--ts-text); }
.ts-pack-favorite[aria-pressed="true"] { color:var(--ts-accent); }
.ts-library-browser .ts-pack-open { grid-template-columns:1fr; grid-template-rows:132px auto; }
@media(min-width:1200px) { .ts-library-browser .ts-pack-grid { grid-template-columns:repeat(4,minmax(0,1fr)); } }
@media(max-width:760px) { .ts-pack-detail .ts-pack-hero { grid-template-columns:1fr; } }
.ts-style-library-root-docked .ts-pack-detail .ts-pack-hero { grid-template-columns:1fr; }

.ts-library-browser .ts-pack-copy strong { font-size:14px; }
.ts-library-browser .ts-pack-copy > span { font-size:11px; text-transform:none; letter-spacing:0; color:var(--ts-muted); }
.ts-library-browser .ts-preset-card-title strong { font-size:13px; }
.ts-library-browser .ts-preset-card-copy .ts-library-targets span { font-size:10px; line-height:1.4; text-transform:none; letter-spacing:0; }
.ts-library-browser .ts-library-group-head strong { font-size:15px; }
.ts-library-browser .ts-library-group-head small { font-size:11px; }
.ts-library-browser .ts-library-badge { font-size:9px!important; }
.ts-library-browser .ts-library-card-actions .ts-btn { font-size:11px; }
.ts-library-browser .ts-library-search .ts-search { font-size:13px; }
@container (max-width:340px) {
  .ts-library-landing .ts-preset-grid { grid-template-columns:minmax(0,1fr); }
  .ts-library-landing .ts-preset-card { grid-template-rows:128px minmax(0,1fr) auto; }
  .ts-library-landing .ts-library-landing-head h2 { font-size:16px; }
}
`],
]
