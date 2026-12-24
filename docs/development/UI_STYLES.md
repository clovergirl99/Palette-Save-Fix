# Palette UI stylesheet maintenance

Palette injects one UI stylesheet through `ctx.dom.addStyle(THEME_STUDIO_CSS)`. The compiler, project preview stylesheets, and native theme runtime are separate and unchanged.

## Feature ownership

`src/ui/styles.ts` is the assembly entry point. Edit UI rules in `src/ui/styles/`:

| Module | Responsibility |
| --- | --- |
| `foundation.ts` | Shared tokens, controls, shell chrome |
| `host-surfaces.ts` | Drawer viewport, floating editor, widget, mobile density |
| `inspector.ts` | Selection, workbar, structure, groups, state/responsive tools |
| `properties.ts` | Style packets, property controls, reusable style editing |
| `theme.ts` | Boost, fonts, theme controls, Quick Looks |
| `library.ts` | Library browser, pack workbench, previews, dock and mobile layouts |
| `composer-svg.ts` | Composer workshop and SVG/icon editing |
| `guides.ts` | Picker highlights and geometry overlays |
| `project-tools.ts` | Project actions, resources, code and diagnostics |

Some shared controls are intentionally owned by the feature that scopes them. Search the whole directory when modifying a shared selector, not only its base module.

## Cascade contract

The initial maintenance pass was behavior-preserving; the subsequent inspector redesign uses feature-owned rules and explicit new cascade positions. Historical release banners have been removed in favor of feature ownership; implementation rationale is retained where applicable. Each `[order, css]` tuple is a fragment of the existing author cascade. The assembler sorts by the explicit order, rejects duplicate positions and joins the fragments into one stylesheet. Import order is not cascade order. The original priority relative to host styles, `!important`, selector specificity, and overlapping responsive conditions remain intentional.

- Prefer editing an existing rule in its owning module; do not append another generic override block.
- Consolidate remaining variants only when their conditions and cascade behavior are understood. An identical selector at another breakpoint is not necessarily redundant.
- Keep dock/floating height chains and their scroll lane intact. Do not move a mobile rule to the desktop base simply to eliminate a duplicate selector.
- If a genuinely new fragment is needed, use an unused position between relevant existing fragments. Positions are spaced by 100 for that purpose. Do not renumber the entire cascade or depend on module import order.
- CSS in ordinary TypeScript template literals must escape literal backslashes as `\\`. This pass preserves the previous runtime CSS, including existing generated-content escape behavior.

The explicit positions are a transitional safety mechanism. As redesigned surfaces replace legacy styles, delete obsolete fragments and collapse each surface's own rules into a coherent base/variant structure. Do not treat the positions as a permanent design system or add an ever-growing chronological override tail.

## Verification

Run the existing project commands on the supported Bun development environment:

```sh
bun install --frozen-lockfile
bun run verify
```

`tests/ui-styles.test.ts` covers ordering, duplicate protection and key surface contracts. The existing browser lifecycle suite also asserts the mobile density contract. When changing viewport ownership, test desktop drawer scrolling, floating editor at 100/80/60 density, both mobile sheet edges, full-screen library, docked library and pack controls on narrow screens.

For the inspector redesign verification, see [Inspector UX foundation](INSPECTOR_UX.md).

The CSS cleanup was checked against the supplied pre-cleanup frontend bundle using real Chromium with a mock host, comparing the rendered DOM's computed stylesheet properties, pseudo-element properties and layout/scroll metrics before and after swapping stylesheets. The test is not a live Lumiverse integration test. The ordinary Bun/esbuild build and full test suite still need to be run on the development machine; the supplied frontend bundle was updated by replacing its verified matching CSS literal only, with no other bundled runtime code changed.
