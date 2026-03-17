# Answer: Server Components vs. Client Components in Next.js

## Default: Server Components

In the App Router, **every component is a Server Component by default**. You must explicitly opt into client-side rendering with `"use client"`.

---

## What only Client Components can do

- Use React hooks: `useState`, `useEffect`, `useReducer`, `useRef`, `useContext`
- Listen to browser events: `onClick`, `onChange`, `onScroll`
- Access browser APIs: `window`, `document`, `localStorage`, `navigator`
- Use third-party client-only libraries (charts, animations, rich text editors)
- Read from React context

---

## What only Server Components can do

- `async/await` data fetching directly in the component (no useEffect needed)
- Access server-only resources: databases, file system, secrets/env vars
- Keep sensitive logic off the client bundle (API keys never sent to browser)
- Reduce client JavaScript — Server Components produce zero JS in the browser

---

## Bundle size impact of `"use client"`

When you mark a component `"use client"`, Next.js includes it and all its imports in the browser JavaScript bundle.

**Example:**
- A Server Component that renders 3,000 words of blog content → 0 JS in the bundle
- Marking that same component `"use client"` unnecessarily → all its dependencies shipped to the browser, even if they're never interactive

**Key rule:** Push `"use client"` as far down the tree as possible. Make only the interactive leaf components client-side.

---

## Can they nest?

**Server Component → Client Component: YES ✓**
```tsx
// Server Component
import LikeButton from "./LikeButton"; // client component — fine

export default async function Post({ id }) {
  const post = await db.posts.find(id);
  return <><div>{post.content}</div><LikeButton postId={id} /></>;
}
```

**Client Component → Server Component: NOT directly**
A Client Component cannot `import` and render a Server Component. However, it CAN receive a Server Component as a `children` prop:

```tsx
// ✅ Passing as children works
<ClientShell>
  <ServerContent /> {/* rendered on server, passed as children */}
</ClientShell>
```

---

## Recommended split for a blog page

| Component          | Type   | Reason                                          |
|-------------------|--------|-------------------------------------------------|
| BlogPostPage       | Server | Fetches post from DB, no interactivity          |
| CommentList        | Server | Static list of comments, no interactivity        |
| LikeButton         | Client | useState for count, onClick, fetch call         |
| CommentForm        | Client | Form state, input handlers, submission          |
| ShareButton        | Client | Uses window.location                            |
| ReadingProgressBar | Client | scroll event listener, useState                 |

---

## The boundary rule

> Add `"use client"` to the smallest subtree that actually needs browser interactivity. Everything above that boundary runs on the server for free.
