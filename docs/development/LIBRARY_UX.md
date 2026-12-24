# Library workspace

Library is a first-class Design/Theme/Library/Code workspace in the main drawer and floating editor. Theme now contains Appearance and Projects. Quick looks, Favorites, Recent, Applied and My Styles browse inline. Saving a reusable style returns to inline My Styles. Full Library and opening a pack deliberately open the existing modal/native dock workbench. Closing the modal leaves the inline workspace intact.

The inline and expanded library use the same recipe catalog, filtering helpers, favorites, recent history, saved-style operations and project recipe slots. The recipe palette uses shared bindings; preview color changes are not project edits. The compiler and project schema are unchanged.

`src/ui/library-art.ts` contains original SVG covers for the four built-in pack families. Covers identify packs, not simulated application results; individual recipe previews remain separate. Layout and appearance rules live in `src/ui/styles/library.ts`.

## Verification

Regression coverage in `tests/browser-lifecycle.test.ts` checks inline navigation, favorite collections, empty saved styles, and explicit full-library opening. Chromium smoke tests with a mocked Spindle host exercised the inline collections, recipe apply/revert, palette sync, pack selection and reset, saved-style create/apply/delete, gallery search, narrow viewports and the existing Code Audit identity-preserving jump. Live native dock behavior and the standard Bun verification suite still require local validation.

The larger pack workbench and individual recipe previews retain their existing functional structure. This is a navigation and gallery foundation, not a complete replacement of those editors.
