// ANSWER: Fixing hydration mismatches in Next.js

// What is hydration?
// Next.js renders HTML on the server (SSR / RSC) and sends it to the browser.
// React then "hydrates" — it attaches event listeners and takes over the DOM.
// Hydration requires that the client's first render output exactly matches
// the server's HTML. If they differ, React throws a hydration error and
// replaces the DOM, causing a visible flash or a broken UI.

// Why the original code breaks:
// 1. Date.now() — returns a different number on server vs. client (milliseconds differ)
// 2. Math.random() — produces a different value each call
// 3. window.innerWidth — window is undefined on the server; the fallback "0"
//    differs from the real value on the client

// ── Fix 1: Move client-only values into useEffect ─────────────────────────────
// useEffect only runs on the client, after hydration is complete.
// Server renders a stable placeholder; client updates after mount.

"use client"; // needed because we use hooks

import { useState, useEffect } from "react";

export default function WelcomeBanner() {
  const [timestamp, setTimestamp] = useState<number | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [screenWidth, setScreenWidth] = useState<number | null>(null);

  useEffect(() => {
    // Runs only on the client, after hydration — safe from mismatches
    setTimestamp(Date.now());
    setSessionId(Math.random().toString(36).slice(2));
    setScreenWidth(window.innerWidth);
  }, []);

  return (
    <div>
      <h1>Welcome!</h1>
      {/* Server renders "Loading...", client updates after mount */}
      <p>Page loaded at: {timestamp ? new Date(timestamp).toLocaleTimeString() : "..."}</p>
      <p>Your session: {sessionId ?? "..."}</p>
      <p>Your screen: {screenWidth !== null ? `${screenWidth}px wide` : "..."}</p>
    </div>
  );
}

// ── Fix 2: suppressHydrationWarning (use sparingly) ───────────────────────────
// For a single element where a mismatch is acceptable and intentional:
//
// <time suppressHydrationWarning>{new Date().toLocaleTimeString()}</time>
//
// React will skip the hydration diff for that element only.
// Appropriate for timestamps or similar values where a 1-render stale value is fine.

// ── Fix 3: Render the component only on the client ────────────────────────────
// Use dynamic import with ssr: false (Next.js Pages Router)
// or a mounted guard to skip server rendering entirely:
//
// const [mounted, setMounted] = useState(false);
// useEffect(() => setMounted(true), []);
// if (!mounted) return null; // server renders nothing; client renders after mount
//
// Use this when the entire component depends on browser APIs.

// ── Why mismatches are a problem ─────────────────────────────────────────────
// 1. React throws a console warning (and in dev, an overlay error)
// 2. React has to discard the server HTML and re-render from scratch — wasting
//    the SSR work and causing a visible content flash (layout shift)
// 3. Event handlers may not attach correctly if React bails out of hydration
// 4. SEO suffers if the server HTML is replaced by client-only content
