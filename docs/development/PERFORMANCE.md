# Palette startup and render performance

This pass is based on the cumulative Compact Sidebar overlay. It does not change the native theme bridge contract, Boost canonicalization, project schema, CSS compiler semantics, or release versions.

## Changes

- Hydrate the persisted project and apply its Design, imported source and custom CSS immediately, using known persisted asset URLs. Native baseline cleanup and Boost still finish before inspector initialization completes. Native asset discovery is no longer on that UI initialization path; independently requested project and native-bundle assets are reconciled when both reads finish. Older refresh results and results after destruction are discarded.
- Compile canonical export CSS only in Code. Cache committed Design CSS by immutable store inputs, including forced interaction state, selected override and responsive scope. Cache imported source assembly by its store reference. Preserve normal transient preview behavior.
- Cache each live stylesheet's CSS input and asset-map revision. Unchanged resolved CSS neither reparses nor mutates the live DOM. Asset URL changes invalidate the cache, and transient clearing invalidates its own entry.
- Do not publish a store update for an identical asset list.
- Bound mounted component evidence traversal at the existing 220-element sample limit without materializing all descendants. The sample remains preorder, with the same root count limit.
- Suspend the whole-document image source observer when the active scope has no Auto/Full rules. Re-evaluate rules on store changes and viewport resize, restore native sources when rules stop applying, and remove listeners on destruction.

## Live startup diagnosis

Reload Palette in Lumiverse, wait for its drawer registration, then run in the browser DevTools console:

```js
console.table(performance.getEntriesByType('measure')
  .filter(entry => entry.name.startsWith('Palette: '))
  .map(({ name, duration }) => ({ phase: name, ms: Math.round(duration) })))
```

- `Load and normalize project`: persisted state RPC plus migration/hydration.
- `Initial CSS applied`: initial runtime setup and stylesheet application (not a paint-completion metric).
- `Time to initial CSS`: elapsed time from extension setup to initial CSS insertion.
- `Native baseline and Boost`: canonical native bridge cleanup, baseline acquisition and initial Boost application.
- `Inspector mount and catalog`: widget and inspector mounting plus native catalog work.
- `Time to transport ready`: elapsed time until both RPC listeners are registered and Spindle message delivery is released.
- `Time to ready`: elapsed time from setup to completed inspector initialization (not the Spindle transport signal).

These are local User Timing entries, not telemetry. Each setup replaces its own phase entries. A slow host before Palette's setup begins is outside these measurements. If the native phase dominates, collect console warnings and review the exact current Lumiverse staging revision and public Spindle contracts; the native-source firewall remains in place.

## Regression

```powershell
bun run verify
python scripts/verify-performance-browser.py --chromium <chromium-path>
```

Optional `--baseline-bundle <old frontend.js>` compares the same mocked host fixture. It holds native cleanup and asset enumeration open with separate gates, checks whether saved CSS is already present and readiness does not wait for assets, measures stylesheet validation calls/mutations during six workspace switches, verifies remapped asset CSS and undo, and checks mobile-only image promotion/restore. This proves relative work reduction under the fixture, not real-world startup milliseconds. For live QA, reload with Boost both on and off, switch themes during asset discovery, test an imported theme with assets, and test actual chat streaming and canvas drags.

## Follow-up: native startup and widget visibility

Audited the supplied Lumiverse-staging(4) archive: `frontend/src/hooks/useAppInit.ts` starts the small appearance/settings request independently of broad bootstrap; `src/services/bootstrap.service.ts` delivers the native theme, custom CSS and component overrides together; `frontend/src/App.tsx` gates app-shell mounting on `settingsLoaded`; `useThemeApplicator.ts` and `useCustomCSSApplicator.ts` apply in layout effects. The host still installs resolved variables inline, including character/extension contributions. This does not establish a new Spindle readiness contract.

Palette now clears the legacy worker mirror once on clean startup, defers canonical map acquisition until Colors/Backdrop need it, and leaves the existing resolved root variables alone. Stale Palette ownership markers still trigger canonical detox; explicit Refresh source still forces detox, including recovery of old unmarked inline variables. Failed detox preserves stale markers so recovery can be retried. The worker generator remains the exclusive transform source, and the late startup canonical-source watch remains. The native backend protocol has not changed.

The primary Design toolbar exposes the mini-widget visibility toggle even with Tools closed, with a pill-shaped floating-widget glyph. The mini widget's Edit action uses a diagonal open-editor glyph instead of a sidebar glyph.

The performance fixture covers clean unboosted, stale-marker, typography-only and Colors startup, including preservation of the native root and restoration on teardown. The canvas fixture checks widget visibility without opening Tools and at narrow drawer widths. For live verification, reload with Boost off, typography only, Colors/Backdrop enabled, and a character theme; hot reload and check explicit Refresh source. Compare the existing User Timing entries. No core files are changed.

## Follow-up: Studio render boundaries

The cumulative Native Startup & Widget overlay is the baseline for this pass. `src/ui/studio-surface.ts` owns the stable shell, project bar, workspace navigation, scroll container and density root. Project chrome is replaced only if its markup changes; the navigation buttons are retained. `ThemeStudioUI.render()` remains the authoritative full-workspace update for selection changes, authored project changes, workspace switches and complex editor interactions. Do not add a general HTML morph that could retain stale handler closures or overwrite transient input values.

Pure Guide presentation, Canvas tool/Snap changes and widget visibility instead use `renderTools()`. These replace only the workbar, then synchronize geometry, host scale, scroll viewport and widget. Do not call the full renderer for these actions. The widget's inner markup is reused if unchanged, and viewport RAF work is coalesced; a delayed callback no longer resets user scroll. Recipe transactions use the render revision to avoid a second render after a synchronous store notification; no-op transactions still refresh the UI.

Closed style packets construct no editor body. Background asset lists are only built for image mode. The Elements resource browser in Code mounts its contents on disclosure, and search replaces just the result list, retaining the search input. The Design Authored map is metadata-only; DOM discovery is explicit and lazily scanned. Theme project cards are built only in Projects. The matching overrides for a selected target are reused within a render rather than queried twice.

Catalog initialization and ordinary workspace navigation now read public metadata without scanning mounted CSS-module families. Evidence is explicitly refreshed before resolving picked elements, catalog components, group member additions/retargets, saved audit owners, known roles, Composer actions and recipe jumps. Prior evidence for unchanged catalog selectors survives metadata refresh; newly discovered selectors have unresolved identity evidence until selection. Do not treat absent evidence as trusted module identity. No persistent cache of DOM selector matches is introduced.

Run `python scripts/verify-studio-render-browser.py --chromium <chromium-path>` (optionally `--baseline-bundle <previous frontend.js>`). The fixture supplies 204 catalog entries and measures node identity, listener registrations, catalog DOM construction and mounted-evidence queries across identical Guides toggles and workspace switches. It also verifies lazy disclosure, local search, canvas tool switching, packet expansion and a persisted property edit. `verify-history-browser.py` additionally checks one main-inspector render per changed pack transaction. The earlier performance/startup fixture remains relevant. These counts establish work reduction, not a guaranteed startup latency on a live installation.

Remaining: full-workspace rendering still reconstructs the active property body when the authored project or selected target changes; group candidate resolution and target anatomy still do live DOM work. Persistence/snapshot payload sizing is a separate audit. The current pass deliberately leaves those contracts unchanged. Live QA: compare startup User Timing entries, inspect a large theme with the Elements browser open and closed, change tools while editing a property, apply/reset a large pack, switch workspaces, and exercise picker/group selection in dialogs that mount after startup.


## Follow-up: Spindle startup readiness deadlock

In the supplied Lumiverse staging loader, `routeBackendMessage()` queues ordinary backend messages until `loaded.isReady`, including replies to Palette storage and theme RPCs. `deferReady()` arms a 10,000 ms fallback. Palette previously awaited `persistence.load()` and native theme RPCs before calling `ready()`, so the storage reply could not reach the pending request until the host timeout (which also raced Palette's storage timeout).

Register `ProjectPersistence` and `ThemeRuntimeBridge` listeners synchronously, then call `ctx.ready()` exactly once, before the first backend request or await. Both listeners correlate replies by request ID and ignore unsolicited messages. Do not move readiness back behind project hydration, Boost, UI mounting, or asset discovery. The host transport signal is not a claim that Palette's inspector is usable yet; the setup promise and `Palette: Time to ready` retain the completed-initialization boundary. `Palette: Time to transport ready` measures the earlier handshake.

`verify-performance-browser.py` now gates backend replies until transport readiness. It checks that both listeners are installed at the signal, no request precedes it, no reply queues, and the saved project applies before native cleanup completes. The optional `--deadlock-bundle <previous frontend.js>` runs a negative control: the previous bundle queues its storage reply, leaves the saved CSS unapplied, and only proceeds when the mock host releases its queue. This manually models the timeout release, rather than waiting ten seconds. Historical `--baseline-bundle` comparisons bypass the gate for old render-performance measurements only.

Live QA: rebuild/reload Palette with a saved theme and with Boost off/on. Confirm the Spindle `Frontend ready() timeout for theme_studio` warning no longer appears, saved CSS returns without the ten-second stall, and `Time to transport ready` precedes `Load and normalize project` completion. Any remaining latency is independent of this handshake and should be measured separately.
