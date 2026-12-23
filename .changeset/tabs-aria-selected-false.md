---
"drab": patch
---

Fix `Tabs` treating `aria-selected="false"` as selected. Only a tab with `aria-selected="true"` is selected initially, otherwise the first tab is.

Moving the element in the document now keeps the current tab, and the arrow keys no longer skip tabs afterwards.
