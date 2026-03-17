// ANSWER: App Router navigation — Link vs. router.push(), layouts, and state

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

// ── <Link> vs. router.push() ───────────────────────────────────────────────────
// <Link href="/dashboard">Dashboard</Link>
// - Declarative navigation — renders an <a> tag
// - Prefetching: Next.js prefetches linked routes in the background (on hover)
// - Right-click to open in new tab works (it's a real anchor)
// - Accessible by default (keyboard navigation, screen readers)
// - Use for: navigation that is always available to the user as a visible link
//
// router.push("/dashboard")
// - Imperative navigation — triggered programmatically from JS code
// - No prefetching, no <a> tag rendered
// - Use for: navigation that happens after an action (form submit, API call, condition)

// ── Example A: Conditional navigation after login ─────────────────────────────
function LoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const success = await fakeLogin();
    if (success) {
      router.push("/dashboard"); // ✅ correct — navigation depends on async result
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <button type="submit" disabled={loading}>
        {loading ? "Logging in..." : "Log In"}
      </button>
    </form>
  );
}

// ── Simple link — always available ───────────────────────────────────────────
function NavBar() {
  return (
    <nav>
      {/* ✅ Use Link for always-visible navigation */}
      <Link href="/dashboard">Dashboard</Link>
      <Link href="/profile">Profile</Link>
    </nav>
  );
}

// ── Route segments, layouts, and pages ───────────────────────────────────────
// A "route segment" = a folder inside app/
//   app/editor/[projectId]/settings → three segments: editor, [projectId], settings
//
// layout.tsx = wraps all child routes under that segment
//   - Does NOT re-mount when navigating between siblings (state is preserved!)
//   - Good for: sidebars, headers, toolbars that should stay across navigation
//
// page.tsx = the actual route content
//   - Re-renders when navigating to that URL
//   - Each page is independent

// ── Layout state preservation ─────────────────────────────────────────────────
// app/
//   layout.tsx          ← root layout — NEVER unmounts during navigation
//   editor/
//     layout.tsx        ← editor layout — stays mounted for all /editor/** routes
//     [projectId]/
//       page.tsx        ← unmounts when navigating away from this project
//       settings/
//         page.tsx      ← unmounts when navigating to a different route

// Navigating from /editor/123 to /editor/123/settings:
// - Root layout: stays mounted ✓
// - Editor layout: stays mounted ✓ (sidebar, toolbar persist)
// - /editor/[projectId]/page.tsx: unmounts
// - /editor/[projectId]/settings/page.tsx: mounts
//
// State in the editor layout (useState, useRef, etc.) is PRESERVED between
// these navigations. This is one of the key benefits of nested layouts.
//
// To preserve state across navigating to /editor/456 (different project),
// lift that state into a Context or global store — the editor layout remounts
// because the [projectId] segment changes.

async function fakeLogin(): Promise<boolean> {
  return new Promise((res) => setTimeout(() => res(true), 500));
}

export { LoginForm, NavBar };
