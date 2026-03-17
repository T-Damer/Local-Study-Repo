# Frontend Interview Practice Repository

A self-contained study repository for React, browser API, and Next.js interview preparation.

## Structure

```
interview/
  INDEX.md                    ← master list of all questions
  README.md                   ← this file
  questions/
    coding/                   ← 13 coding questions (.ts / .tsx)
    architecture/             ← 9 architecture questions (.md)
  answers/
    INDEX.md                  ← master list of all answers
    coding/                   ← 13 complete coding answers
    architecture/             ← 9 architecture answers
```

## How to practice

### Coding questions

1. Open a file in `questions/coding/`
2. Read the question comments carefully
3. Write your solution (in a scratch file, or directly below the question)
4. Compare with `answers/coding/` — same filename, same folder name

### Architecture questions

1. Open a file in `questions/architecture/`
2. Speak your answer out loud (or write it) — aim for 5–10 minutes
3. Open the matching file in `answers/architecture/` to compare

---

## Topics covered

| Category | Topics |
|----------|--------|
| JavaScript fundamentals | Event loop, microtasks, macrotasks, requestAnimationFrame |
| React hooks | useEffect, useLayoutEffect, useState, useMemo, useCallback |
| React rendering | Re-render triggers, referential equality, memoization |
| State management | Context, Zustand, Redux, Jotai — when to use each |
| Browser APIs | IntersectionObserver, getBoundingClientRect, Web Workers |
| Performance | Profiling, virtualization, debouncing, layout thrashing |
| Offline/PWA | Service Workers, Cache Storage, IndexedDB, caching strategies |
| Next.js | Hydration, App Router, layouts, Server vs Client Components |
| Media | Lazy video loading, preload strategies, poster images |
| Web Components | Shadow DOM vs Virtual DOM |

---

## Running the app

```bash
# From project root
pnpm --filter @workspace/interview-prep run dev
```

The browser app at `/` provides a visual index for navigating and reading all questions and answers.
