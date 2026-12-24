# Picker overlay geometry

The picker translates its hover and selected outlines and labels from the fixed coordinate probe's origin. These four nodes must use explicit `top: 0; left: 0` (the equivalent inset shorthand is used in guides.ts). Auto insets resolve against the static position after Lumiverse's full-height root, pushing guides offscreen. The probe and geometry guide children already have explicit origins. Do not remove those anchors in a CSS cleanup.

## Browser regression

Build the normal frontend with `bun run build`, install Python Playwright and Chromium, then run:

```
python scripts/verify-guides-browser.py
```

Pass `--chromium PATH` to use an existing Chromium executable. The test runs the actual frontend with a mocked Spindle host and a native-shaped full-height app root. It checks hover and selection bounding boxes, both Guides toggles, CSS zoom at 80/100/125%, transformed-body scaling, size guides, scroll tracking and teardown. A pre-fix bundle fails the initial hover alignment by a full viewport height. No live Lumiverse instance is required for this regression; live testing remains separate.

## Persistent selection across repeated messages

Assistant/User scope expansion must retain the representative element when it matches the resulting selector. Selecting a reusable message scope must not substitute the first historical instance in document order for the clicked instance. This preserves the editing selector and its match count while keeping the guide on the intended node. The browser regression includes repeated assistant and user messages with an earlier offscreen match, exercises both picker modes, and checks the selected outline after hover ends. The prior bundle fails the repeated assistant check.
