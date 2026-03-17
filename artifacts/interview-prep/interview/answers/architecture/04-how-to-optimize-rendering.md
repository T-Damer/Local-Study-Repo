# Answer: Optimizing a React app with laggy interactions

## 1. Diagnose first — never guess

Before optimizing, **measure**. Most performance fixes applied without profiling are either wrong or irrelevant.

**Tools:**
- **React DevTools Profiler** — record interactions, see which components re-rendered and why
- **Chrome Performance tab** — identify long tasks (>50ms), layout/paint costs, main thread blocking
- **React DevTools "Highlight updates"** — visually see which components re-render on each interaction

---

## 2. Common React-level causes

| Problem | Fix |
|--------|-----|
| Parent re-renders cascade to all children | `React.memo` on expensive children |
| Unstable prop references (new object/array on every render) | `useMemo` / `useCallback` to stabilize references |
| Context triggers re-render in many consumers | Split context by update frequency, or move to a store |
| Expensive computation on every render | `useMemo` with correct dependency array |
| Too much state in one component | Lift down or split into smaller components |

---

## 3. Memoization tools

- `React.memo(Component)` — skip re-render if props are shallowly equal
- `useMemo(fn, deps)` — memoize computed values
- `useCallback(fn, deps)` — memoize function references (often used with `React.memo` children)

**Rule:** memoize at the right granularity. Wrapping everything is noise. Wrap only what the profiler shows is expensive.

---

## 4. Virtualization

For long lists (hundreds or thousands of items), rendering all DOM nodes at once is expensive even if each is cheap.

**Use:** `react-window` or `@tanstack/react-virtual` to render only the items in the visible viewport.

**Rule of thumb:** If a scrollable list has more than ~100 items and scrolling is janky, virtualize.

---

## 5. Debouncing and throttling

- **Debounce** input handlers — avoid re-rendering on every keystroke
- **Throttle** scroll/resize handlers — avoid firing 60+ times/sec
- Use `useDeferredValue` or `startTransition` to mark updates as non-urgent — React can yield to user input mid-render

---

## 6. Browser-level causes (not React's fault)

- **Layout thrashing:** Reading a layout property (e.g., `element.offsetHeight`) then writing a style in a loop forces the browser to recalculate layout on each iteration. Batch all reads, then all writes.
- **Long paint/compositing:** Heavy CSS (box-shadow, blur, opacity on large elements). Profile in the Layers/Paint panel.
- **Heavy main thread work:** Large JSON parsing, synchronous localStorage reads. Move to a Web Worker or break into smaller chunks.
- **Too many DOM nodes:** Even an idle DOM with 10,000+ nodes slows layout. Virtualize or paginate.

---

## Summary approach

1. Profile with React DevTools to find unnecessary re-renders
2. Apply `React.memo` + stable prop references where the profiler confirms benefit
3. Virtualize long lists
4. Defer non-urgent state with `startTransition`
5. Move truly heavy computation to a Web Worker
6. Check the Chrome Performance tab for main thread blocking and layout thrashing
