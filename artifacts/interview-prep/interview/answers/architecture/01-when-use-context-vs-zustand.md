# Answer: Context vs. Zustand vs. Redux vs. Jotai

## The core heuristic

**Context** is for low-frequency, broadly-consumed state.
**Stores** are for frequently-updating or structurally complex shared state.

---

## React Context

**Use when:** State changes infrequently and is consumed across many components — auth user, theme, locale, feature flags.

**Why it works:** Context re-renders all consumers on every value change. If changes are rare, the cost is negligible.

**When to avoid:** Any state that updates often (form values, animation state, selected items). Every consumer re-renders on every update — no way to subscribe selectively.

```tsx
// Good use of Context
const AuthContext = createContext<User | null>(null);
```

---

## Zustand

**Use when:** State changes frequently, multiple components subscribe to different slices, or you want fine-grained re-renders without a Redux-size setup.

**Why it works:** Components subscribe to slices via selectors — only re-render when their slice changes.

**Strengths:** No Provider needed, minimal boilerplate, great devtools support.

```tsx
const useEditorStore = create((set) => ({
  selectedStep: null,
  selectStep: (id) => set({ selectedStep: id }),
}));

// Only re-renders when selectedStep changes
const step = useEditorStore((s) => s.selectedStep);
```

---

## Redux Toolkit

**Use when:** Large team, complex state logic, need time-travel debugging, strong convention requirements, or existing Redux codebase.

**Overhead is worth it for:** Fine-grained middleware (logging, analytics, API middleware), serializable state (useful for undo/redo), robust devtools.

**When NOT needed:** Small-to-mid apps where Zustand is sufficient without the ceremony.

---

## Jotai

**Use when:** You want atom-level reactivity — components subscribe to individual atoms and compose them. Inspired by Recoil.

**Strengths:** Natural for derived state, works well with React Suspense, no single global store.

```tsx
const countAtom = atom(0);
const doubleAtom = atom((get) => get(countAtom) * 2); // derived
```

---

## Mixing solutions

Yes — this is common and correct:

- **Context** for `AuthContext`, `ThemeContext`
- **Zustand** for editor state, playback, complex UI state
- They don't conflict. Context wraps the app at the top level; stores are imported directly where needed.

---

## Quick reference

| Solution       | Re-render control | Boilerplate | Best for                         |
|---------------|-------------------|-------------|----------------------------------|
| Context        | All consumers     | None        | Auth, theme, locale              |
| Zustand        | Selector-based    | Minimal     | App state, frequent updates      |
| Redux Toolkit  | Selector-based    | Moderate    | Large teams, complex logic       |
| Jotai          | Atom-level        | Minimal     | Granular subscriptions, Suspense |
