---
"drab": patch
---

Fix elements that are moved, or removed and added back to the page.

- `Trigger.listener` listeners are removed with the element when used with `Lifecycle`. Before, they were added again each time, so a moved `Editor` inserted twice, `TableSort` sorted twice, `Share` copied twice, and `Fullscreen` and `WakeLock` toggled twice. Add listeners in `mount`, those added in a constructor are not added back.
- `safeListener` works after the element is added back. Before, a moved `ContextMenu` did not close with a click or `Escape`, and `WakeLock` did not restore an `auto-lock`.
- `mount` is not called if the element is removed before it runs, and is called once if the element is moved before it runs.
- `Intersect` and `Prefetch` disconnect their observers when removed.
