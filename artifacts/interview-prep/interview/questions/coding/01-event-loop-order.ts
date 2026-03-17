// QUESTION: What will be logged and in what order? Explain why for each example.
// Topics: Event loop, microtasks (Promise, queueMicrotask), macrotasks (setTimeout, setInterval), requestAnimationFrame

// ─── Example 1 ─────────────────────────────────────────────────────────────────
console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

console.log("D");

// What is the output order? Why?

// ─── Example 2 ─────────────────────────────────────────────────────────────────
setTimeout(() => {
  console.log("timeout 1");
  Promise.resolve().then(() => console.log("promise inside timeout"));
}, 0);

setTimeout(() => {
  console.log("timeout 2");
}, 0);

// What is the output order? Why?

// ─── Example 3 ─────────────────────────────────────────────────────────────────
console.log("start");

queueMicrotask(() => console.log("microtask 1"));

setTimeout(() => console.log("macrotask 1"), 0);

Promise.resolve()
  .then(() => {
    console.log("promise 1");
    queueMicrotask(() => console.log("microtask 2"));
  })
  .then(() => console.log("promise 2"));

console.log("end");

// What is the output order? Why?

// ─── Example 4 — requestAnimationFrame ─────────────────────────────────────────
// (Assume this runs in a browser context)

requestAnimationFrame(() => console.log("rAF"));
setTimeout(() => console.log("timeout"), 0);
Promise.resolve().then(() => console.log("microtask"));

// Where does requestAnimationFrame fit in the event loop?
// How does it compare to setTimeout(fn, 0)?
// Does rAF fire before or after the microtask queue is drained?
