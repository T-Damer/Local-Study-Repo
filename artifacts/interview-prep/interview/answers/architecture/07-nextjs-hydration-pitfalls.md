# Answer: Hydration pitfalls in Next.js

## What is hydration?

Next.js renders HTML on the server and sends it to the browser. React then "hydrates" — it walks the server-rendered DOM and attaches event listeners, making it interactive.

**Hydration requires that React's first client-side render output is byte-for-byte identical to the server HTML.**

If they differ, React throws a hydration mismatch error and has to discard and re-render the DOM from scratch — wasting the SSR work and potentially causing a visible content flash.

---

## Most common causes

### 1. Time-dependent values

```tsx
// ❌ Different on server and client (milliseconds apart)
const timestamp = Date.now();
const label = new Date().toLocaleTimeString();
```

### 2. Randomness

```tsx
// ❌ New value on every call
const id = Math.random().toString(36);
```

### 3. Browser-only APIs used during render

```tsx
// ❌ window is undefined on the server
const width = window.innerWidth;
```

### 4. User-agent / cookie-dependent content

Rendering different HTML based on `User-Agent` or a cookie value — the server sees the real value, but the client hydration does not re-read these in the same way.

### 5. Date/time formatting with locale

`toLocaleString()` can produce different output on server (Node.js) vs. client (browser) if locales differ.

---

## What React does on a mismatch

- In **development**: throws a visible error overlay, logs a detailed warning
- In **production**: silently replaces the server HTML with the client render (flashes, layout shift)
- Either way: the SSR performance benefit is lost

---

## Mitigation strategies

### Move unstable values into useEffect

```tsx
const [timestamp, setTimestamp] = useState<number | null>(null);
useEffect(() => setTimestamp(Date.now()), []); // only runs on client
```

Server renders `null` (or a placeholder). Client updates after mount. No mismatch.

### Mounted guard

```tsx
const [mounted, setMounted] = useState(false);
useEffect(() => setMounted(true), []);
if (!mounted) return <Skeleton />; // server renders skeleton, client replaces after mount
```

### suppressHydrationWarning (use sparingly)

```tsx
<time suppressHydrationWarning>{new Date().toLocaleTimeString()}</time>
```

React skips the hydration diff for that single element. Acceptable for timestamps where a 1-render stale value is intentional.

### Dynamic import with ssr: false (Pages Router)

```tsx
const ClientOnlyComponent = dynamic(() => import("./ClientOnly"), { ssr: false });
```

The component is not rendered on the server at all — no HTML to mismatch.

---

## Key principle

> Anything that produces a different value on the server vs. the client must be deferred to `useEffect` or excluded from the server render entirely.
