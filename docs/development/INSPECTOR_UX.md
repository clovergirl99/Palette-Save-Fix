# Inspector UX foundation

The Design workspace now puts element browsing and common property actions above the fold. Advanced selector controls live under Target & scope; warnings remain visible. Library opens the existing library surface directly from the drawer and floating workspaces. Search filters the available property catalog in place, and the browser disclosure survives rerenders. Adding a common property still explicitly creates the existing default packet. Read style remains the non-authoring inspection path. No project schema, compiler, native host API, or backend change is required.

Control glyphs use the shared `src/ui/icons.ts` SVG vocabulary; existing specialized SVG artwork and meaningful text symbols are retained. UI CSS is organized in the existing feature-owned modules. The next phases should address native-value-first editing, history, theme/library interiors and rendering lifecycle decomposition.

## Verification

The bundled frontend was exercised in Chromium with a mocked Spindle host: selection, target configuration, direct background creation and gradient persistence, packet collapse, property search/no results/duplicate exclusion, component search and selection, Library open/close, drawer and floating header geometry at 320/390/1050px, and mobile density switching. No page errors were reported in that flow. The Bun lifecycle regression has also been added but requires the normal development environment to run.

Bun and esbuild were unavailable and registry access failed in the editing environment. The supplied frontend was built from the matching TypeScript module graph using a temporary ES2022 bundler, then exercised in Chromium. Backend bundle is unchanged. Regenerate with `bun run verify` before publishing; this is not live Lumiverse validation. Versions remain unchanged.

## Compact Design chrome

The project and workspace bars use compact spacing. Pick, Group, Canvas, the passive Guides toggle and the mini-widget visibility toggle remain visible. Tools is a separate accessible disclosure for guide visualization, parent/child navigation and target visibility. Its expanded state is session-local and its toggle recalculates the drawer scroll viewport without rerendering the inspector. Canvas has a single icon strip, with the selected tool name and contextual help below it. The original contextual toolbar remains unchanged. The target summary retains identity and match count; Target & scope contains the ladder, message-side controls and selector details. Visual/Computed and Base/Mobile share a row; the interaction-state buttons remain directly beneath it. Save style and Read page use named icon buttons; Read style retains its label. No appearance data or selection semantics changed.

The canvas fixture verifies that the first quick property controls are reachable in a 650px-tall drawer at widths 320, 390 and 460px, that Tools and Target & scope remain usable, and that opening and closing them does not persist edits. The property inspector and Guides fixtures exercise the new disclosure and unchanged editing/inspection paths. Live native drawer/floating UI validation and the normal Bun verification remain necessary.
