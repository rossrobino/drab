---
"drab": patch
---

Fix `WakeLock` when the browser refuses or can't grant a request.

- A refused request, for example in low power mode, is no longer an unhandled rejection. Calling `request` directly still rejects, so you can handle it.
- With `locked` and `auto-lock`, a refused lock is requested again when the user clicks, taps, or presses a key. Safari refuses until the user has interacted with the page.
- With `locked` and `auto-lock`, the screen is locked once the page is visible if it was loaded in a background tab or prerendered.
- The `locked` attribute is removed if the screen could not be locked.
- Requests made at the same time share one lock, and `release` cancels a request in progress.
- If the browser releases the lock while the page is visible, the `trigger` locks again with one click instead of two.
- Moving a locked element no longer announces that the lock was deactivated and activated.
