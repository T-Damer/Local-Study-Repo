# Answer Index

Mirrors the structure of `questions/`. Each file contains a complete, interview-ready answer.

---

## Coding Answers (`answers/coding/`)

| # | File | Key concepts covered |
|---|------|---------------------|
| 01 | `01-event-loop-order.ts` | Call stack → microtask queue → macrotask → paint; 4 worked examples |
| 02 | `02-use-effect-vs-layout-effect.tsx` | useLayoutEffect, paint timing, SSR caveats |
| 03 | `03-nested-state-rerender.tsx` | Spread syntax, Object.is, immutable arrays/objects |
| 04 | `04-context-vs-store.ts` | Editor state design, Context/Zustand/Redux/Jotai comparison |
| 05 | `05-script-sdk-loader.tsx` | useExternalScript hook, SSR guard, deduplication, isMounted pattern |
| 06 | `06-tooltip-anchor-positioning.tsx` | getBoundingClientRect, fixed positioning, flip logic, scroll/resize |
| 07 | `07-web-worker-heavy-task.tsx` | Blob worker, postMessage, terminate, vs Service Worker |
| 08 | `08-offline-cache-strategy.ts` | Cache-first/Network-first/SWR, Cache Storage vs IndexedDB, localStorage limits |
| 09 | `09-video-preview-loading.tsx` | IntersectionObserver, preload="none", poster, rootMargin |
| 10 | `10-shadow-dom-vs-virtual-dom.ts` | Virtual DOM (JS abstraction), Shadow DOM (browser API), when to use each |
| 11 | `11-next-hydration-mismatch.tsx` | useEffect deferral, suppressHydrationWarning, mounted guard |
| 12 | `12-next-routing-and-navigation.tsx` | Link vs router.push, layout persistence, nested layouts |
| 13 | `13-next-server-vs-client-components.tsx` | "use client" boundary, bundle cost, correct component split |

---

## Architecture Answers (`answers/architecture/`)

| # | File | Answer style |
|---|------|-------------|
| 01 | `01-when-use-context-vs-zustand.md` | Decision table, practical examples per tool |
| 02 | `02-service-worker-vs-web-worker.md` | Side-by-side comparison, responsibilities, lifecycle |
| 03 | `03-how-react-rerender-works.md` | Object.is, parent propagation, memo, useMemo |
| 04 | `04-how-to-optimize-rendering.md` | Profiling workflow, memoization, virtualization, layout thrashing |
| 05 | `05-how-to-embed-third-party-sdk.md` | Checklist format, next/script recommendation |
| 06 | `06-how-to-store-large-assets-offline.md` | Storage comparison table, quota, eviction, progress tracking |
| 07 | `07-nextjs-hydration-pitfalls.md` | Causes, React behavior on mismatch, mitigation patterns |
| 08 | `08-nextjs-routing-mental-model.md` | Segments, layouts, persistence, route groups, loading/error |
| 09 | `09-nextjs-server-vs-client-components.md` | Default, capabilities, bundle cost, boundary placement |
