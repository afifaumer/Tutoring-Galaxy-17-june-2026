---
name: Recharts duplicate key warning
description: Recharts v3 emits false React duplicate-key console warnings internally
---

When using Recharts `RadarChart` and `PieChart` together in the same component, the browser console shows warnings like "Encountered two children with the same key, `1`". These come from Recharts' internal rendering (it generates ordinal numeric keys for its own child components).

**Why:** Not a real application bug — keys are unique within our code. Recharts generates its own internal element keys that sometimes collide in React's reconciler warnings.

**How to apply:** Do not chase these warnings in Recharts-heavy pages. They do not affect rendering or functionality. If they need to be suppressed, isolate charts into separate child components with their own reconciler scope.
