# Answer: App Router mental model in Next.js

## Route segments

Every **folder** inside `app/` is a route segment. The folder name maps directly to a URL segment.

```
app/
  dashboard/
    settings/
      page.tsx    → /dashboard/settings
  blog/
    [slug]/
      page.tsx    → /blog/anything
```

Dynamic segments use brackets: `[slug]`, `[id]`.
Catch-all segments: `[...slug]` matches `/a/b/c`.

---

## layout.tsx vs. page.tsx

**`page.tsx`** = the actual content for that URL. Required for a route to be publicly accessible.

**`layout.tsx`** = wraps the `page.tsx` and all nested routes. It persists across navigation between sibling routes — it does **not** unmount.

```
app/
  layout.tsx        ← root layout: wraps EVERYTHING, never unmounts
  dashboard/
    layout.tsx      ← wraps all /dashboard/** routes
    page.tsx        ← renders at /dashboard
    settings/
      page.tsx      ← renders at /dashboard/settings
```

---

## Nested layouts

When you navigate from `/dashboard` to `/dashboard/settings`:

- Root layout → **stays mounted** (nav, theme, global providers)
- `dashboard/layout.tsx` → **stays mounted** (sidebar, breadcrumb)
- `dashboard/page.tsx` → **unmounts**
- `dashboard/settings/page.tsx` → **mounts**

**State stored in a layout component persists** across these navigations. This is the primary mechanism for preserving UI state (open sidebars, active tabs, scroll position) without a global store.

---

## loading.tsx and error.tsx

**`loading.tsx`** — automatic Suspense boundary. Next.js shows this while the page is streaming/loading. Instantly shown, replaced when data arrives.

**`error.tsx`** — automatic error boundary. Catches runtime errors in the route segment and renders a fallback. Must be a Client Component.

```
app/
  dashboard/
    loading.tsx     ← shown while /dashboard content loads
    error.tsx       ← shown if /dashboard throws during render
    page.tsx
```

---

## Route groups

Folders wrapped in parentheses, e.g. `(auth)/`, create a group **without adding a URL segment**.

```
app/
  (auth)/
    login/page.tsx   → /login (not /auth/login)
    signup/page.tsx  → /signup
  (app)/
    dashboard/page.tsx → /dashboard
```

Use cases:
- Apply a different layout to a group of routes without affecting the URL
- Separate authentication flows from the main app

---

## Key mental model

> Each layout is a persistent shell. Pages are the content that swaps out inside those shells. Place state and UI that should survive navigation in the highest appropriate layout.
