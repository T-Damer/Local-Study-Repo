// ANSWER: Event Loop Execution Order

// ─── How the Event Loop Works ──────────────────────────────────────────────────
// The JavaScript runtime processes tasks in this priority order each "tick":
//
//  1. Call stack — current synchronous code runs to completion
//  2. Microtask queue — ALL pending microtasks are drained before moving on
//     (Promise callbacks, .then(), queueMicrotask())
//  3. Macrotask queue — ONE macrotask is picked up (setTimeout, setInterval, I/O)
//  4. Rendering (browser only) — layout, paint, requestAnimationFrame
//  5. Back to step 2 if new microtasks were queued
//
// Key rule: microtasks always run before the next macrotask.

// ─── Example 1 Answer ──────────────────────────────────────────────────────────
// console.log("A");               ← sync, runs immediately
// setTimeout(() => log("B"), 0);  ← macrotask, queued for later
// Promise.resolve().then(() => log("C")); ← microtask
// console.log("D");               ← sync, runs immediately
//
// Output: A → D → C → B
//
// Why: "A" and "D" run synchronously. Then the microtask queue is drained → "C".
// Only then does the event loop pick up the macrotask → "B".

// ─── Example 2 Answer ──────────────────────────────────────────────────────────
// setTimeout(() => {
//   console.log("timeout 1");
//   Promise.resolve().then(() => console.log("promise inside timeout"));
// }, 0);
// setTimeout(() => {
//   console.log("timeout 2");
// }, 0);
//
// Output: timeout 1 → promise inside timeout → timeout 2
//
// Why: Both setTimeouts are queued as two separate macrotasks.
// After "timeout 1" runs, the engine drains the microtask queue immediately —
// so "promise inside timeout" fires before the next macrotask ("timeout 2").

// ─── Example 3 Answer ──────────────────────────────────────────────────────────
// console.log("start");                  → sync
// queueMicrotask(() => log("microtask 1")); → microtask queue
// setTimeout(() => log("macrotask 1"), 0);  → macrotask queue
// Promise.resolve()
//   .then(() => {
//     console.log("promise 1");
//     queueMicrotask(() => log("microtask 2")); // queued mid-drain
//   })
//   .then(() => log("promise 2"));       → chained microtask
// console.log("end");                    → sync
//
// Output: start → end → microtask 1 → promise 1 → microtask 2 → promise 2 → macrotask 1
//
// Why: After "start" and "end" (sync), microtask queue drains:
//   - "microtask 1" (from queueMicrotask)
//   - "promise 1" (first .then)
//   - "microtask 2" queued during the drain — runs before we exit microtask processing
//   - "promise 2" (second .then in the chain)
// Finally, the macrotask runs: "macrotask 1"

// ─── Example 4 Answer — requestAnimationFrame ──────────────────────────────────
// requestAnimationFrame(() => log("rAF"));
// setTimeout(() => log("timeout"), 0);
// Promise.resolve().then(() => log("microtask"));
//
// Output: microtask → timeout → rAF   (in most browsers)
//
// Why:
// - "microtask" runs first (microtask queue, before any macrotask)
// - "timeout" runs next (macrotask)
// - "rAF" runs in the rendering phase, which is AFTER macrotasks,
//   immediately before the browser paints the next frame.
//
// rAF is NOT a macrotask and NOT a microtask. It is tied to the browser's
// repaint cycle (~16ms for 60fps). It may not fire in the same tick as a
// zero-delay setTimeout.
//
// Practical consequence:
//   - Use setTimeout(fn, 0) when you need to defer logic to the next event loop tick
//   - Use rAF when you need to synchronize with the browser's paint cycle
//     (animations, measuring layout before paint)
//   - Use microtasks (Promise, queueMicrotask) when you need to run ASAP,
//     still synchronously relative to the current task but after the call stack clears

export {};
