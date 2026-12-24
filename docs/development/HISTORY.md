# Theme history and named snapshots

## Using it

- Undo and Redo are always available in the project bar. The tooltip names the next operation.
- Theme → History shows the current theme's committed edit timeline and named snapshots.
- Ctrl/Cmd+Z undoes; Ctrl/Cmd+Shift+Z or Ctrl/Cmd+Y redoes when focus is within Palette. Text fields retain browser-native text undo. The shortcuts do not intercept chat input.
- Save a named snapshot before an experiment. Restore replaces authored appearance, preserves the active theme identity/name and current asset inventory, and is itself undoable. Delete snapshots separately.
- The session undo/redo stack retains up to 40 committed changes per project. Reloading the extension clears it. Named snapshots (up to 12 per project) persist in normal project storage and full Palette backups.

## Implementation contract

`ProjectStore.updateProject` records meaningful authored changes; timestamps, asset inventory changes and snapshot bookkeeping do not produce appearance history. Responsive/interaction-state stacks, packet IDs, selector order, layout groups, Boost, source CSS, custom CSS and the recipe ownership ledger are retained. The store restores existing IDs instead of reapplying styles.

Use `store.transaction(label, synchronousAction)` for multi-packet operations. Nested calls share the outer transaction. Do not await host operations inside it or switch projects. Intermediate states are not emitted; an exception rolls the store back. Pack Apply/Reset, individual recipe Apply/Reset and pack-decoration bindings use this boundary. The existing transient drag system commits only on release; history does not store transient pointer events. CSS textarea typing merges edits to the same field within 800 ms. Other separate commits remain separate undo operations.

On history travel the UI cancels transient styling and invalidates its cached recipe ownership ledger, then follows the existing preview/native Boost subscription path. Project switching does not merge the two projects' histories. Global My Styles and external native-theme install/import/export, asset upload/delete/optimization, and project creation/deletion/duplication are not undo transactions. A duplicate starts with no snapshot history. External asset bytes are never copied by an appearance snapshot. A checkpoint conservatively requires its captured native asset references to still exist in the current inventory. Removing or replacing captured assets invalidates that project's session history and may disable affected checkpoints. Refresh the native asset listing if it changed externally. Optimization does not restore previous image bytes.

The optional `checkpoints` field is additive to schema v47; a previous version that rewrites project data may discard it. Full-theme backups include snapshots and remap their asset IDs/URLs and bundle identity on restore. Native `.lumitheme` exports contain the current appearance, not the Palette history. Snapshot count is bounded, but large imported CSS/SVG data can increase storage size.

## Verification

```powershell
bun run verify
bun test tests/history.test.ts tests/backup.test.ts
python scripts/verify-history-browser.py --chromium <chromium-executable>
```

The Python test requires Playwright and Chromium. It exercises the distributed frontend with a mocked Spindle host; it is not a live Lumiverse integration test. Live QA: apply a pack, undo/redo from the drawer, reset the restored pack, drag a gradient stop, check that one Undo restores the previous stop position, and verify that an active chat/composer input keeps its own text undo. Try switching themes and restoring a snapshot after extension reload. Check that native Boost and assets remain consistent.
