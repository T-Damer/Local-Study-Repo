# Interview Question Index

A curated set of React, browser API, and Next.js interview questions for mock interview practice.

---

## Coding Questions (`questions/coding/`)

| # | File | Topic | Type |
|---|------|-------|------|
| 01 | `01-event-loop-order.ts` | Event loop, microtasks, macrotasks, rAF | Theory + Code reading |
| 02 | `02-use-effect-vs-layout-effect.tsx` | useEffect vs useLayoutEffect, flicker bug | Bug fix |
| 03 | `03-nested-state-rerender.tsx` | Immutable state updates, referential equality | Bug fix |
| 04 | `04-context-vs-store.ts` | Context vs Zustand vs Redux vs Jotai | Design/Architecture |
| 05 | `05-script-sdk-loader.tsx` | External script loading, SSR safety, deduplication | Coding |
| 06 | `06-tooltip-anchor-positioning.tsx` | getBoundingClientRect, viewport flip, scroll/resize | Coding |
| 07 | `07-web-worker-heavy-task.tsx` | Web Worker, off-main-thread computation | Coding |
| 08 | `08-offline-cache-strategy.ts` | Cache strategies, Service Worker, IndexedDB | Theory + Sketch |
| 09 | `09-video-preview-loading.tsx` | IntersectionObserver, lazy video, preload | Coding |
| 10 | `10-shadow-dom-vs-virtual-dom.ts` | Shadow DOM vs Virtual DOM comparison | Theory |
| 11 | `11-next-hydration-mismatch.tsx` | Next.js hydration, SSR mismatch, useEffect fix | Bug fix / Next.js |
| 12 | `12-next-routing-and-navigation.tsx` | App Router, Link vs router.push, layouts | Next.js |
| 13 | `13-next-server-vs-client-components.tsx` | Server vs Client components, "use client" | Next.js |

---

## Architecture Questions (`questions/architecture/`)

| # | File | Topic |
|---|------|-------|
| 01 | `01-when-use-context-vs-zustand.md` | State management tool selection |
| 02 | `02-service-worker-vs-web-worker.md` | Worker types and responsibilities |
| 03 | `03-how-react-rerender-works.md` | Re-render triggers and comparison |
| 04 | `04-how-to-optimize-rendering.md` | Performance profiling and fixes |
| 05 | `05-how-to-embed-third-party-sdk.md` | Safe SDK loading in React/Next.js |
| 06 | `06-how-to-store-large-assets-offline.md` | Browser storage for large binaries |
| 07 | `07-nextjs-hydration-pitfalls.md` | Hydration mismatches and fixes |
| 08 | `08-nextjs-routing-mental-model.md` | App Router layout and routing model |
| 09 | `09-nextjs-server-vs-client-components.md` | Server vs Client component decisions |

---

## Tips

- For coding questions: open the question file, attempt the solution, then check the answer file.
- For architecture questions: speak your answer aloud (or write it) before opening the answer file.
- Timing guide: aim for 3–5 min per coding question, 5–10 min per architecture question.
