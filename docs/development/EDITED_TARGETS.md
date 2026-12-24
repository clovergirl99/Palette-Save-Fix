# Edited surface navigation

Design's persistent chrome has a labeled **Read page & edited surfaces** disclosure. It defaults to **Authored**, with a searchable list of saved owners. Select a target or its Base/Mobile interaction-state chip to reopen the existing Visual editor. Layout groups have separate scope links. Hidden and unmounted targets remain available. Selecting a target or pressing Escape closes the disclosure; the summary stays visible when scrolling the inspector. Toolbar reconstruction closes the map to avoid stale project data.

The **DOM** tab retains the existing discovery scan of up to 160 mounted, nonzero-sized targets. It scans only when first opened during a disclosure session, or when Refresh is requested. Search filters the existing list without replacing its input or property editor. Switching back to Authored does not scan. Closing the disclosure releases DOM references. Selecting a discovered element resolves the current target and reads its native source without creating saved edits. A mounted element can appear in DOM even if a saved reusable selector covers it.

`src/ui/code-audit.ts` exports `savedAuditOwners`, a metadata-only index of nonempty override stacks and layout groups. Authored navigation uses `openAuditOwner`, retaining selector, responsive scope, interaction state and decorative surface. Global appearance and arbitrary CSS remain in Theme and Code. The native Elements catalog is now a lazy disclosure in Code; selecting a catalog component returns to Design.

## QA

Run `bun run verify` after overlaying. For browser regression against the compiled frontend:

```sh
python scripts/verify-edited-targets-browser.py --chromium /path/to/chromium
python scripts/verify-property-inspector-browser.py --chromium /path/to/chromium
python scripts/verify-studio-render-browser.py --chromium /path/to/chromium
```

Live checks: create edits in Normal and Mobile/Hover, hide a component or close its dialog, then open Read page & edited surfaces and switch between saved owners without repicking. Verify the Authored and DOM tabs, DOM refresh, search, Escape, group navigation, independent list scrolling, and switching projects. Test Code → Elements, Save style popover alignment, and Canvas/Guides while the map is closed. This map is not a general CSS linter or a mounted-state detector.
