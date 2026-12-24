# Native-value-first inspector

This increment starts from the cumulative Guides Fix overlay (schema 47; no schema change).

## Design workflow

Design defaults to **Visual**, with the full property editors, quick properties and searchable catalog directly available. **Computed** is a separate inspector view with CSS-style names, compact editable rows, a text filter and Modified toggle. Both share the same target, Base/Mobile scope and state. View and Scope use matching compact, labeled segmented controls. Computed reads native values automatically; the full reverse-engineered Visual source is available via Read base in the Properties header. Switching views does not change saved styles. The search is retained in memory, and filters rows in place; only the active view is rendered. Code Audit, matching-owner links, complex-value links, Read base, DOM map inspection and library edit handoffs open Visual, preserving the existing owner where applicable. Computed exposes the supported semantic declaration groups, not an exhaustive CSSOM dump; authored values retain Palette units and normalized presentation.


Pick a persistent element target or use Code → Elements. Appearance, Layout and Typography expose inline values for fill, opacity, corners, width, height, padding, margin, gap, horizontal/vertical overflow, text color, font size, font weight and alignment. Reading a target never materializes packets. Rendered means a computed sample of the mounted element in the actual viewport/cascade, not a guarantee that the underlying native CSS uses the displayed unit or value. Base and Mobile are authoring buckets, not a simulated viewport. Mixed samples are not represented as one native value. Unmounted targets show their saved authored values, with other values unavailable.

Enter a supported value and commit with Enter, Tab, blur or the select/color control. The solid color picker commits opaque color; the text field accepts RGB and hex alpha. The field hints describe the supported syntax. Reset releases the local semantic group, revealing the remaining cascade. Four-side padding, margin and corners are intentionally treated as one shorthand group; editing one row does not author its sibling rows. Rendered `auto` dimensions are sampled as used sizes; choose explicit lengths/fit-content/fill or reset for inheritance. No automatic source capture or layout rewrite occurs.

Local means the active saved target/state/scope owns the group. Pack identifies local recipe ownership. Other target is a matching saved selector in that bucket (not a full CSS cascade attribution). Click its value to navigate to the original owner. Multiple matching owners open the existing advanced stack; no arbitrary winner is chosen. Modified filters the inline rows only. The Visual view retains the complete editors, observed source, unmatched properties and the existing add/catalog workflow. Gradients/images and sizes with responsive boundary/mobile safety helpers open their Visual editor rather than flattening the value. Complex fill/ink can be released as a group; helper-dependent size must be edited/reset in its full editor. Layout groups, pseudo-surfaces and Composer Workshop retain their existing editing surface.

Visual property diagrams and drag behavior are documented in [Visual property controls](VISUAL_CONTROLS.md).

## Implementation

`src/ui/property-inspector.ts` defines typed descriptors, validation, ownership groups, and row rendering. New edits use the existing `editedFields` model. The same packet ID is preserved when editing an already existing type. Full legacy packets retain full ownership until a group is explicitly released, then convert to sparse ownership for the remaining groups. `ProjectStore.releasePacketFields` updates in place so releasing a property does not reorder the cascade. Removing the last normal packet releases recipe provenance for that slot; removing a Hover/Active/Focus/Disabled packet must not erase Normal recipe provenance. Partial recipe edits preserve the existing packet identity and recipe relationship; explicitly applying a recipe again may restore its authored defaults.

No changes to compiler semantics, native contracts, backend, or schema. The inline inspector is not a CSS conflict detector, nor a complete native cascade debugger. The Visual packet editors retain their existing semantics. Transaction history and render-lifecycle decomposition are follow-up work.

## Verification

- `bun run verify` on a normal development checkout.
- `python scripts/verify-property-inspector-browser.py --chromium <chromium executable>` (Python Playwright; optional `--preview` / `--modified-preview` / `--visual-preview` / `--visual-edited-preview`). This uses the built frontend and mock Spindle host, checks default Visual, search, tab switching, slider-to-Computed round trip, no-write selection, sparse edits, property reset, state isolation, invalid input, matching-owner navigation, unmounted targets and 320/390px geometry.
- `python scripts/verify-guides-browser.py --chromium <chromium executable>`.
- `python scripts/verify-classic-adv-browser.py --lumiverse-source <staging checkout> --chromium <chromium executable>`.

Live QA: select an unstyled and pack-styled element, edit a single value, check Code Audit contains only the intended new declaration group, reset it, switch Base/Mobile and interaction state, and inspect the same component through a different selector. Confirm no new duplicate selector when following the owner link. Check keyboard focus, color picker, floating inspector and native rendering on your actual theme.
