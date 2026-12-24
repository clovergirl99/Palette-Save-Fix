# Classic ADV and Overflow

Baseline: cumulative Library UX overlay; host anatomy checked against Lumiverse staging archive revision `8ded2d575c0b1ffa2e5e3cc1c878061677e00e10`. No core, backend, Spindle API or permission changes. Schema v47 is additive; v46 and earlier projects normalize without applying any new recipe.

## Ownership

- Classic ADV uses the existing assistant Bubble semantic roles and adds roles for the native MessageList size-query boundary, the internal long-message viewport and its toggle.
- `OverflowPacket` authors separate X/Y, vertical scroll chaining and scrollbar width declarations. `native` emits nothing. Sparse read-style edits, recipe slots, saved projects, compiler and Code Audit use the same packet. No injected custom CSS.
- Chat % compiles as a percentage of the nearest size-query container height minus native `--lcs-input-safe-zone` and a 24px reserve. The recipe owns the MessageList `container-type:size` declaration. `dvh` and `cqh` are also supported. Do not use Chat % for a height without an appropriate size-contained ancestor.
- Only the assistant normal prose mount owns the independent scroll frame. The native inner Read More viewport is unclipped via Media Flow and Mask, and its native toggle hidden via Visibility. The user and Minimal toggle are not hidden. The early streaming placeholder does not mount MessageContent and remains native until prose appears.
- Header, SwipeControls and BubbleActions remain in ordinary layout flow. MetaWrap is anchored to its local Header, not the viewport. Native edit area, standalone attachments, expanded reasoning and extension mounts can increase the scene height. Minimum usable heights win on very short viewports. Native LazyImage supplies a 100%-sized wrapper; the portrait uses cover (editable focal point) and its original source when supported. Classic ADV now uses a seamless, centered stage, a fading hero and unboxed prose/controls. Reapply the Classic ADV recipe to update previously applied projects; existing saved CSS is not silently migrated.
- Classic ADV and the old cinematic stage/CG lane/Inner Voice/Greetings/HUD are alternative Bubble families. Switching recipes resets conflicting owned layers using existing provenance, preserving detached manual overrides and unrelated recipes. Existing themes are not automatically re-styled.

## Local verification

```powershell
bun install --frozen-lockfile
bun run verify
```

Optional browser fixture (Python with Playwright installed and the staging source extracted):

```powershell
python -m pip install playwright
python -m playwright install chromium
python scripts/verify-classic-adv-browser.py --lumiverse-source "C:\path\to\Lumiverse-staging" --preview classic-adv.png
```

The fixture loads the actual built frontend with mock Spindle and native-shaped DOM, using the staging CSS modules with synthetic class hashes. It checks short vs long scene geometry, final paragraph reachability, stable hero and nameplate, wheel isolation, dynamic prose growth, composer safe-zone changes, user/edit exceptions, full Bubble defaults, variant switching and Code Audit packet identity. This is not a live host or React integration test.

## Live Lumiverse checklist

1. Duplicate an existing theme, choose **Library → Visual Novel → Bubble → Defaults → Apply selection**. Check portrait, metadata, dialogue, native swipe and message actions. Existing long-form projects can select Classic ADV directly or use defaults.
2. Open a short reply and a long one (with native Read More enabled). Scroll to the very last paragraph using the inner dialogue box, then scroll the hero/outside the dialogue to move between historical messages. Check that the composer does not cover the current scene's controls.
3. Generate a long response, scroll its dialogue while streaming, swipe to another generation, edit/save/cancel and regenerate. Check that the view remains on the intended message and the outer chat does not jump, unpin unexpectedly, or re-scroll when the inner dialogue moves. Test both scroll directions and wheel/touch.
4. Enable expanded reasoning, native attachments, greeting art, inline HTML and the keyboard on a phone. The scene may grow to accommodate outer-flow content rather than clipping it. Test closing/opening the keyboard and jumping to latest/older history, including remounts after virtualization.
5. Go to Code, search Assistant dialogue frame, jump to Design and change Size/Overflow. The same saved override and packet must be edited. Switch to the cinematic alternative, then back to Classic ADV; check that the old variant's owned layers do not accumulate and the native Read More clipping restores when Classic is removed.

If anything jumps: capture viewport dimensions, composer mode/height, chat renderer, Read More options, message length, a recording of the sequence, and console logs. Inspect computed `container-type` on MessageList, `--lcs-input-safe-zone`, the dialogue's `height`, `scrollHeight`, `scrollTop`, the inner viewport `max-height`/`mask-image`, and the outer list `scrollTop`. The staging list's React wheel/touch handlers still receive bubbling events from nested scroll containers and can unpin history even though CSS overscroll containment prevents scroll chaining. Live virtualizer/pinning behavior is unverified; report regressions rather than adding global event-cancellation hacks to Palette.
