---
"drab": patch
---

Fix elements with a `trigger` not working in browsers without `AbortSignal.any`: Safari before 17.4, Chrome before 116, and Firefox before 124. This was introduced in 8.0.1. It is now only used if you pass your own `signal` to `Trigger.listener` in an element that also uses `Lifecycle`.

`WakeLock` no longer causes an unhandled rejection if the page is hidden or left during a request.
