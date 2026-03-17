# Answer: How React decides when to re-render

## What triggers a re-render

1. **`setState` / `dispatch`** called — React schedules a re-render of that component
2. **Context value changes** — all consumers of that context re-render
3. **Parent re-renders** — by default, ALL children re-render too, even if their props didn't change
4. **Custom hook state changes** — if a hook's internal state changes, the component using it re-renders

---

## How React compares state

React uses **`Object.is()`** to compare the new state value with the old one.

- Primitives: `Object.is(1, 1)` → true → no re-render
- Objects/arrays: `Object.is({a:1}, {a:1})` → **false** → always a different reference → re-render

**This is why you must never mutate state directly.** If you do `obj.key = newValue` and pass the same reference back to `setState`, `Object.is` returns `true` and React skips the re-render.

---

## Parent → child re-renders

By default: **parent re-renders → all children re-render**, regardless of whether their props changed.

React does a shallow comparison of props only when you use `React.memo`.

---

## React.memo

Wraps a component. React skips re-rendering it if all props pass a shallow equality check.

```tsx
const ExpensiveList = React.memo(({ items }: { items: Item[] }) => {
  return <ul>{items.map(i => <li key={i.id}>{i.title}</li>)}</ul>;
});
```

**When to use:** A child that renders often but receives stable props.
**When NOT to use:** Components that always receive new prop values (memoization overhead with no benefit).

---

## Common mistakes with nested state

```tsx
// ❌ Mutates state — React sees same reference, skips re-render
state.items.push(newItem);
setState(state);

// ✅ New reference — React detects change
setState({ ...state, items: [...state.items, newItem] });

// ✅ Nested object update
setState({ ...state, user: { ...state.user, name: "Alice" } });
```

Every level of nesting that changes needs a new reference.

---

## useMemo / useCallback

- `useMemo(() => computedValue, [deps])` — memoizes a computed value
- `useCallback(() => fn, [deps])` — memoizes a function reference

**When they help:** When a stable reference is passed as a prop to a `React.memo` child — prevents the child from re-rendering because the prop reference changed.

**When they don't help:** When the child is not memoized, or when deps change on every render anyway. Overusing these adds complexity without benefit — profile first.

---

## Key mental model

> Re-renders are not the enemy. Unnecessary or unexpectedly expensive re-renders are. Profile before optimizing.
