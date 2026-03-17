# Frontend Interview Prep

A self-contained mock interview practice repository covering React, browser APIs, and Next.js.

## What's inside

```
artifacts/interview-prep/
  interview/
    INDEX.md                      ← master question list
    answers/INDEX.md              ← master answer list
    questions/
      coding/                     ← 13 coding questions (.ts / .tsx)
      architecture/               ← 9 architecture questions (.md)
    answers/
      coding/                     ← 13 complete answers
      architecture/               ← 9 architecture answers
  src/
    App.tsx
    pages/Home.tsx                ← browser-based question index
    shared/
      types.ts
      questions-data.ts
```

## Running the app

```bash
pnpm --filter @workspace/interview-prep run dev
```

The browser app provides a searchable, filterable index of all 22 questions.

## Topics covered

| Category | Topics |
|----------|--------|
| JS fundamentals | Event loop, microtasks, macrotasks, rAF |
| React hooks | useEffect, useLayoutEffect, useState, useMemo, useCallback |
| React rendering | Re-render triggers, referential equality, memoization |
| State management | Context, Zustand, Redux, Jotai — when to use each |
| Browser APIs | IntersectionObserver, getBoundingClientRect, Web Workers |
| Performance | Profiling, virtualization, debouncing, layout thrashing |
| Offline/PWA | Service Workers, Cache Storage, IndexedDB, caching strategies |
| Next.js | Hydration, App Router, layouts, Server vs Client Components |
| Media | Lazy video loading, preload strategies, poster images |
| Web Components | Shadow DOM vs Virtual DOM |

## How to use

### Coding questions
1. Open `interview/questions/coding/XX-question-name.ts(x)` in your editor
2. Read the comments and attempt a solution
3. Compare with `interview/answers/coding/XX-question-name.ts(x)`

### Architecture questions
1. Open `interview/questions/architecture/XX-question.md`
2. Speak or write your answer (aim for 5–10 minutes)
3. Compare with `interview/answers/architecture/XX-question.md`
