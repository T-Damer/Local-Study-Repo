// ANSWER: Context vs. Store for an interactive video editor

// ─── Decision for each piece of state ──────────────────────────────────────────

// selectedStep → STORE (Zustand / Jotai)
// Reason: Changes on every user click. If stored in Context, every consumer
// (timeline, properties panel, toolbar) re-renders on each selection change.
// A store with fine-grained subscriptions avoids this.

// timeline → STORE
// Reason: Mutations are frequent (drag-and-drop, trim, delete). Stored in a
// Context, any update re-renders the entire subtree. A store lets components
// subscribe only to the clips they care about.

// playback → STORE, or a dedicated playback engine / ref
// Reason: Updates up to 60 times/sec during playback. Context would cause
// catastrophic re-renders. Use a Zustand store with selector subscriptions,
// or keep currentTime in a ref and broadcast via a custom event / external store.

// filters → STORE or Context (borderline)
// Reason: Changes occasionally. If only the preview component consumes it,
// Context is acceptable. If many components subscribe, prefer a store.

// currentUser → CONTEXT ✓
// Reason: Set once on login, rarely changes, and conceptually "global app config."
// Context is perfect for low-frequency, broadly-consumed state.

// theme → CONTEXT ✓
// Reason: Changes at most once per session, consumed everywhere.
// Low update frequency = low re-render cost. Context is fine.

// ─── The core heuristic ─────────────────────────────────────────────────────────
// Use Context for:   infrequent updates, broad consumption (theme, auth, locale)
// Use a Store for:   frequent updates, many independent consumers, fine subscriptions

// ─── Comparison table ──────────────────────────────────────────────────────────

// | Solution         | Best for                              | Re-render control  |
// |-----------------|---------------------------------------|--------------------|
// | React Context   | Low-frequency global state            | All consumers      |
// | Zustand         | Complex app state, frequent updates   | Selector-based     |
// | Redux Toolkit   | Large apps, time-travel debug, teams  | Selector-based     |
// | Jotai           | Atomic state, fine-grained reactivity | Atom-level         |

// Zustand: minimal boilerplate, no provider needed, great for mid-size apps
// Redux Toolkit: more ceremony, but excellent for large teams / complex logic / devtools
// Jotai: atom model (like Recoil), great for granular subscriptions
// Context: built-in, zero deps, fine for auth/theme/locale

// ─── Can you use both? ──────────────────────────────────────────────────────────
// Yes. A common pattern:
//   - Context for: AuthContext (user), ThemeContext
//   - Zustand for: editor state, playback, timeline
// They complement each other. Context wraps the app once;
// Zustand is imported directly where needed.

export {};
