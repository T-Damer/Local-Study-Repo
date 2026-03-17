# Answer: Safely embedding a third-party SDK script

## Risks of naive script injection

Calling `document.createElement("script")` inside `useEffect` without guards causes:

1. **Duplicate injection** — if the component mounts multiple times (StrictMode, routing), multiple `<script>` tags are appended. Most SDKs then initialize twice, causing state corruption or double-counted analytics.
2. **SSR crash** — `document` is `undefined` on the server (Next.js RSC/SSR). Accessing it throws.
3. **Race conditions** — the component may unmount before the script loads. Without cleanup, callbacks fire after unmount and call `setState` on an unmounted component.
4. **No readiness signal** — consuming code calls `window.Analytics.track()` before the SDK has finished loading, causing "undefined is not a function" errors.

---

## Solutions

### 1. Duplicate injection guard

Before injecting, check if the script is already in the DOM:

```ts
const existing = document.querySelector(`script[src="${src}"]`);
if (!existing) {
  const script = document.createElement("script");
  script.src = src;
  document.body.appendChild(script);
}
```

Store state on the element itself (`script.dataset.status = "loading"`) so any number of components can observe the shared loading state.

### 2. SSR guard

```ts
if (typeof window === "undefined" || typeof document === "undefined") return;
```

Check at the top of `useEffect` and in the initial state calculation.

### 3. Cleanup on unmount before load

```ts
let isMounted = true;
script.addEventListener("load", () => {
  if (isMounted) setStatus("ready");
});
return () => { isMounted = false; /* remove listeners */ };
```

Do NOT remove the `<script>` tag on cleanup — another component might need it. Only remove event listeners.

### 4. Readiness signal

Return a status from the hook: `"idle" | "loading" | "ready" | "error"`.
Consumers gate SDK calls behind `status === "ready"`:

```tsx
const status = useExternalScript("https://cdn.example.com/sdk.js");
if (status !== "ready") return <Spinner />;
// safe to use window.SDK here
```

### 5. In Next.js specifically

Next.js provides `<Script>` from `next/script` which handles all of this:

```tsx
import Script from "next/script";
<Script src="https://cdn.example.com/sdk.js" strategy="afterInteractive" onLoad={() => setReady(true)} />
```

Strategies: `beforeInteractive`, `afterInteractive` (default), `lazyOnload`, `worker`.
`<Script>` handles deduplication, SSR, and load events natively.

---

## Summary checklist

- [ ] SSR guard (`typeof window !== "undefined"`)
- [ ] Deduplication (check for existing `<script>` before injecting)
- [ ] Cleanup (remove listeners on unmount, use `isMounted` flag)
- [ ] Readiness signal (status hook or callback)
- [ ] In Next.js: prefer `<Script>` over manual injection
