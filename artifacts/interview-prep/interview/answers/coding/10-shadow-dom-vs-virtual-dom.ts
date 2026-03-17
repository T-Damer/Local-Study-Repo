// ANSWER: Shadow DOM vs. Virtual DOM

// ─── Virtual DOM ──────────────────────────────────────────────────────────────
// What it is:
// A lightweight JavaScript object tree that mirrors the real DOM.
// Libraries like React maintain a virtual representation of the UI.
// On each render, they diff the new virtual tree against the previous one
// ("reconciliation") and apply only the minimal set of real DOM mutations needed.
//
// Who uses it: React, Vue 2, Preact, Inferno
//
// Problem it solves:
// Direct DOM manipulation is slow if done naively (many individual mutations).
// Batching changes and diffing in memory first reduces expensive layout/paint work.
//
// Limitations:
// - Memory overhead for the virtual tree
// - Reconciliation takes time for very large trees
// - Modern alternatives (Svelte, Solid.js) compile away the virtual DOM entirely
//   and generate direct DOM mutations — often faster for the same result

// ─── Shadow DOM ───────────────────────────────────────────────────────────────
// What it is:
// A NATIVE BROWSER FEATURE (part of the Web Components spec).
// It allows an element to have its own isolated subtree of DOM nodes
// that is scoped away from the main document.
//
// Key properties:
// - Style encapsulation: CSS from the outer page cannot pierce the shadow boundary
//   (and vice versa — shadow styles don't leak out)
// - DOM isolation: querySelector() from the main document cannot reach into a shadow root
// - Event retargeting: some events appear to come from the host element, not from
//   internal shadow nodes
//
// How to use:
// const shadow = element.attachShadow({ mode: "open" });
// shadow.innerHTML = `<style>p { color: red; }</style><p>Isolated!</p>`;

// ─── The key difference ───────────────────────────────────────────────────────
// They are COMPLETELY DIFFERENT abstractions at DIFFERENT layers:
//
// | Concept        | Layer                       | Purpose                              |
// |---------------|---------------------------- |--------------------------------------|
// | Virtual DOM   | JavaScript library concept   | Efficient UI diffing & updates        |
// | Shadow DOM    | Native browser API           | Style & DOM isolation for web components |
//
// The Virtual DOM is a performance optimization pattern.
// The Shadow DOM is a browser encapsulation boundary.
// One can use both simultaneously (e.g., a React component that renders into a shadow root).

// ─── Practical scenario: embeddable chat widget ───────────────────────────────
// Problem: Host site uses Bootstrap which styles all buttons, inputs, and fonts globally.
// Your widget would look broken because host CSS bleeds in.
//
// Why Shadow DOM helps:
// - Host-page CSS cannot reach inside the shadow root
// - Widget styles are fully scoped — no specificity battles
// - The host site cannot accidentally break the widget's internals
//
// What Shadow DOM does NOT protect against:
// - CSS custom properties (variables) DO pierce the shadow boundary by design
//   (useful for theming, but requires intentional design)
// - JavaScript: scripts with a reference to the shadow root can still read/modify it
//   if mode is "open"; use mode: "closed" to prevent external JS access
// - Font inheritance: some inherited properties (font-family, font-size) still cascade in
//
// Can you use React inside Shadow DOM?
// Yes. React renders to real DOM nodes, so you can call:
// const shadow = host.attachShadow({ mode: "open" });
// const container = document.createElement("div");
// shadow.appendChild(container);
// ReactDOM.createRoot(container).render(<ChatWidget />);
//
// The Virtual DOM (React's diffing) operates inside the shadow boundary,
// while the Shadow DOM provides style/DOM isolation to the outside world.

export {};
