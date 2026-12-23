---
"drab": patch
---

Fix bugs in elements.

- `Editor`: inserting `wrap` content no longer adds `undefined` if the element is rendered on the client, and keyboard shortcuts no longer also run the browser's own.
- `Tabs`: keys pressed within a panel, such as in an `input`, no longer change the tab, and browser shortcuts such as `Alt+ArrowLeft` are not prevented.
- `WakeLock`: the lock is released if the element is removed while it is being requested, and requesting twice no longer leaves an extra lock.
- `Announcer`: fix an invalid `clip-path`.
- Remove the `drab/dialog` and `drab/breakpoint` exports, their files no longer exist.
