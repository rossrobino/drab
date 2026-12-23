---
"drab": patch
---

Build with TypeScript 7. The `drab/base` mixins now have explicit return types, so the declarations no longer include a copy of the DOM types from the version of TypeScript they were built with. This makes them smaller, and fixes errors with TypeScript 5.9 when `skipLibCheck` is `false`.
