# On-canvas editing

## Use

1. In Design, pick the native element you intend to edit, then finish picking.
2. Click the dedicated **Canvas** button beside Pick and Group. The mini picker also has a Canvas action; with no selection it starts a one-shot pick. Ordinary Guides and their visualization preference are independent. Click Canvas again or use the contextual toolbar’s Exit button to return to passive inspection.
3. Use the contextual toolbar beside the selected element or the compact icon tools in the drawer (each has a tooltip and accessible name; the active tool is labeled below the row). The contextual toolbar also exposes Snap and session Undo/Redo. It is viewport-clamped, can wrap on narrow/scaled screens, and stays out of the way during dragging. If the host drawer or widget covers all nearby placements, use the drawer tools instead.
4. Drag a handle on the native element. Touch is supported. Focus a handle and use arrow keys for one CSS pixel (one degree in Rotate), or Shift+arrow for ten. Escape cancels an in-progress drag.
5. Release to commit one undoable edit. The project bar Undo/Redo controls and Palette-scoped keyboard shortcuts also work with canvas edits.

| Tool | How to use | Authored property |
| --- | --- | --- |
| Resize | Right, bottom or lower-right handles | Size width/height in CSS px |
| Padding | Green inner edge handles | Spacing padding |
| Margin | Amber outer edge handles | Spacing margin, including negative values |
| Gap | Select the flex/grid **parent**; drag a violet gutter right/down to increase its gap | Independent row/column gap in Spacing or the existing Container packet |
| Image crop | Select a loaded image/video with Cover, Contain or Scale down and usable crop slack; drag the center handle | Image object-position (not fit or frame dimensions) |
| Rotate | Drag the circular handle around the center; the rotated outline follows the target | Transform rotate, including explicit zero to override a native rotation |
| Move | Drag the move handle on an already-positioned target | Position translate/nudge |
| Snap | Toggle the magnet; drag with Move near parent/sibling edges or centers | Adjusts the same nudge; pink alignment lines appear only during snapping |

The readout reports CSS pixels or angle, not scaled screen pixels. The clicked representative is retained; the saved selector can still match multiple native elements. The selected target panel reports the match count and Target & scope exposes the selector details. Base/Mobile is adjacent to Visual/Computed. The Tools button beside Guides opens the guide presentation menu and secondary target controls; the mini-widget toggle stays outside the disclosure. Unsupported editing contexts show a reason and still let you switch tools.

## Ownership and limitations

Both toolbars group Padding, Margin and Gap under Spacing. The second row is visible only while a spacing tool is active; opening the family from another tool selects Padding.

Canvas uses the same semantic Size, Spacing, Layout, Image, Transform and Position packets as Visual and Code Audit. There are no canvas-only persisted CSS rules or DOM reparenting. Drag previews are transient; a completed gesture commits one project transaction. Cancellation or returning to the starting value does not persist a change.

- Only Normal state at the current visible responsive scope is editable on canvas. Group selections, Both message sides, decorative pseudo-surfaces, unsupported transforms and conflicting saved geometry owners are inspect-only. Use the existing owner/editor in these cases.
- Resize authors fixed CSS pixels on changed axes only. Native flex/grid and min/max constraints can limit the displayed result. Responsive boundary sizes remain in Visual.
- Padding and Margin capture the four computed sides into the corresponding existing spacing group and change the chosen side. Other groups are not authored. Captured sides may no longer follow dynamic native values (including auto margin); reset the group to release ownership. Margin is limited to -500…500 px.
- Gap exposes one representative reachable gutter per physical axis among the first 48 eligible direct children. Visible children need to share a row/column. Complex grid spans, irregular/wrapped layouts, distributed free space and non-pixel gaps may produce no handle or a gap that differs from the visually measured gutter. Dragging modifies the CSS gap, not space distribution or child margins. Existing Container gap ownership is retained; if both Container and Spacing author gaps, resolve that overlap first. Existing uniform gaps are preserved as a fallback to untouched axes; changing Uniform gap in Visual clears the authored axis overrides in that packet. Computed links to Container's existing editor when it owns the gap.
- Crop uses actual image/video intrinsic dimensions, CSS content box and object-fit. It changes percentage focal position only along axes with movable slack. It does not switch fit, resize frames, edit CSS backgrounds or replace image sources. Unsupported length/keyword focal positions and unloaded/uncroppable media remain in Visual.
- Rotate supports a centered native rotation with axis-aligned, uniformly scaled ancestors. It does not support skew, nonuniform scale, 3D transforms, off-center origins or a full arbitrary transformation matrix. A single drag measures the shortest angular displacement from the start; repeat gestures for larger turns. The normal Resize/Padding/Move modes remain inspect-only for rotated boxes.
- Move authors translate/nudge on an already-positioned element. It does not change positioning mode or reorder native elements. Unsupported translate/anchor configurations remain in Visual. Snap is off by default and session-local; it applies only to pointer movement, within six viewport pixels of visible parent/direct sibling edges and centers, not same-selector siblings that would also move. Keyboard nudges remain exact. It is not a global alignment engine or snapping for resize/rotation.
- Handles may be hidden when clipped or covered. A removed representative cancels an active gesture. Ordinary Guides remain click-through; only Canvas handles and the contextual toolbar intercept pointer input.

### Model compatibility

Schema v47 gains optional `rowGap` and `columnGap` on Spacing (pixel numbers) and Layout (dimension values). Old uniform gap packets compile as before. Older Palette builds may discard the new fields when saving. Sparse focal-position packets no longer acquire object-fit/frame ownership. Explicit sparse zero rotations now emit `rotate: 0deg` so resetting to zero works against native or inherited rotation.

## Reproducible checks

Run `bun run verify` from the repository. For browser fixtures, install Python Playwright and Chromium, then run:

```powershell
python scripts/verify-canvas-browser.py
python scripts/verify-canvas-expanded-browser.py
```

Both accept `--chromium PATH` for an existing executable and `--preview PATH` for screenshots. The fixtures import the distributed frontend and use a mocked public host. The expanded fixture exercises grid and reversed flex gaps, existing Container ownership and Computed routing, real image crop, negative-margin-capable model edits, centered rotation, snap guides, history, cancellation, and a 320px touch viewport at 125% host scale. `tests/canvas-edit.test.ts` covers model/compile ownership and normalization.

## Live Lumiverse QA

- Pick a visible repeated assistant message part with earlier messages off-screen. Verify handles stay on the picked instance while edits affect the intended selector scope.
- Drag one dimension, padding side and margin side. Check the existing packet in Visual/Code Audit, undo once and redo once. Reset just the intended property.
- Pick a native flex header or grid parent. Try the gutter handle, both independent axes for a grid, and a Container-authored gap. Confirm no additional competing packet appears. Try reversed flex and narrow responsive layouts.
- Pick a real native image with Cover and mismatched aspect ratio. Drag the artwork without moving the frame. Switch to Rotate, rotate, undo, redo and reset. Verify transformed targets do not accidentally offer unsafe resize handles.
- Pick an already-positioned element near another native element. Enable Snap, move near an edge/center, confirm the pink line, release and undo. Disable Snap and confirm free movement. Arrow keys should remain exact.
- Repeat at native UI scaling below and above 100%, including a phone with the drawer closed. Verify touch gestures do not move the chat list or commit a Base edit when Mobile is active. Switch tools using the contextual toolbar.
- Scroll the native chat, switch workspace, toggle Canvas and ordinary Guides independently, and remove/remount the selected element during a drag. No stale overlay or uncommitted edit should survive.
- Try a long Classic ADV scene, including virtualized history and nested dialogue scrolling. Confirm handle use does not disrupt native chat pinning or scrolling.

The browser fixtures do not replace live React/Spindle integration testing.
