# Palette Save Fix

## v2.0.6 — available on every device

Removed the mobile-only startup restriction. Palette now starts in desktop and mobile browsers, including when accessing the same Lumiverse server through Tailscale or a LAN address. Existing project data and the extension identifier are preserved.

A separate installation of [kittyafterdark's Palette](https://github.com/kittyafterdark/Palette), based on upstream commit `e89232a`, with a fix for large project collections failing to save. Original code, recipes, artwork notices and licensing remain included.

## Install and recover existing projects

1. Keep a **Full themes backup** JSON export from the original Palette. Keep the original extension installed; disable it while using this version so both editors do not apply competing appearance overrides.
2. In Lumiverse, use **Extensions → Add Extension → Install from Source** with:

   ```text
   https://github.com/clovergirl99/Palette-Save-Fix
   ```

3. Enable **Palette Save Fix** and approve the same UI/theme permissions used by Palette.
4. Open **Palette Fix → Code → Full themes backup** and restore the existing Palette backup JSON. This is Palette's own backup format, not Lumiverse's full-account `.lvbak` format.
5. Select the restored project you want to edit and wait for **Projects saved** at the top.

The extension identifier is `palette_save_fix`. Its projects are separate from the original extension's `theme_studio` storage. It does not automatically read, alter or delete the original installation's private files. The backup import creates independent project and asset copies using Palette's existing restore workflow.

## Why the collection appeared to disappear

The Lumiverse build bundled in Android `android-v0.3.5-nightly.20261224.89` drops client-to-backend extension messages over **4 MiB**. Upstream Palette sends the entire project collection in one save message, clears its pending snapshot before acknowledgement, and logs a timeout if the message never reaches the backend. The editor can keep showing the unsaved collection in memory. After reopening, only the older on-disk collection returns.

This limit predates that particular APK update. A collection growing past the limit can make the symptoms appear around the same time as an update.

References:

- [APK backend WebSocket limit](https://github.com/prolix-oc/Lumiverse/blob/d410162d1a0e2860f12a9a9b11f61d6cc86d6bd4/src/ws/handler.ts#L19)
- [Original Palette persistence](https://github.com/kittyafterdark/Palette/blob/e89232a/src/project/persistence.ts)

## Changes

- Large snapshots transfer in sequential **64 Ki-character chunks**, each acknowledged before the next, instead of one oversized WebSocket message. Even heavily escaped chunks remain below 1 MiB. Small collections retain the original direct save route.
- Incomplete, expired, out-of-order and cross-user transfers cannot commit. Transfers are bounded in size and expire after inactivity.
- New data is written to a pending file and read back before it replaces the current save by rename. A verified previous collection is retained as `projects.previous.json`.
- Startup can recover a damaged primary file from the previous copy. If no readable collection exists but storage files are present, the editor shows an error instead of silently replacing them with an empty collection.
- Failed saves retain the pending snapshot for retry. A visible status shows **Saving projects…**, **Projects saved**, or **Projects NOT saved** with a Retry button.
- No project schema or theme recipe changes. No network service, telemetry or additional permission beyond upstream Palette.

Force-closing an app can still interrupt edits that have not finished saving. Wait for **Projects saved** before closing. This protects the previously committed collection; it cannot make an unfinished save complete after Android terminates the process.

## Validation

- TypeScript type checking and production frontend/backend builds.
- Full upstream regression suite plus new save tests: **348 passed** on the final run.
- Generated collections above 4 MiB, including Unicode spanning chunk boundaries.
- Failed-save retries, transfer ordering, expiry and user isolation.
- Interrupted pending writes and replacement, previous-copy recovery, and storage permission failures.
- A private local eight-project backup round-tripped exactly through the real backup parser and chunk protocol. Its largest outgoing frame was below 76 KB. Private backup data is not included in this repository.

The tests use a simulated size-limited host and storage adapter, not the user's physical APK. The original editor documentation is in [UPSTREAM_README.md](UPSTREAM_README.md).
