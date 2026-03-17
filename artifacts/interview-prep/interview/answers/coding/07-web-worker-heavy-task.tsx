// ANSWER: Moving heavy computation to a Web Worker

// Why the main thread freezes:
// JavaScript is single-threaded. When heavyCompute() runs, it occupies the
// call stack entirely. No other code — event handlers, animations, React
// reconciliation — can run until the loop finishes. The browser cannot even
// respond to user input.

// Web Workers run in a separate OS thread. They communicate with the main
// thread via postMessage() / onmessage, passing serializable data.
// They have NO access to the DOM, window, or document.

// This is NOT a Service Worker use case because:
// - Service Workers intercept network requests and manage caches
// - They do not do arbitrary computation for UI purposes
// - Web Workers are specifically for off-main-thread computation

import React, { useState, useRef } from "react";

// ── Worker source (normally in a separate file: heavy-worker.ts) ────────────
// When using Vite, you can import workers with ?worker:
//   import HeavyWorker from "./heavy-worker?worker";
//
// Worker file contents:
// self.onmessage = (e: MessageEvent<{ n: number }>) => {
//   const { n } = e.data;
//   let result = 0;
//   for (let i = 0; i < n; i++) {
//     result += Math.sqrt(i) * Math.sin(i);
//   }
//   self.postMessage({ result });
// };

// ── Inline worker via Blob (works without build tool support) ────────────────
function createHeavyWorker(): Worker {
  const code = `
    self.onmessage = function(e) {
      var n = e.data.n;
      var result = 0;
      for (var i = 0; i < n; i++) {
        result += Math.sqrt(i) * Math.sin(i);
      }
      self.postMessage({ result: result });
    };
  `;
  const blob = new Blob([code], { type: "application/javascript" });
  const url = URL.createObjectURL(blob);
  const worker = new Worker(url);
  // Clean up the blob URL after creation
  URL.revokeObjectURL(url);
  return worker;
}

export default function HeavyTaskWithWorker() {
  const [result, setResult] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const workerRef = useRef<Worker | null>(null);

  function handleRun() {
    setRunning(true);
    setResult(null);

    const worker = createHeavyWorker();
    workerRef.current = worker;

    worker.onmessage = (e: MessageEvent<{ result: number }>) => {
      setResult(e.data.result);
      setRunning(false);
      worker.terminate();
    };

    worker.onerror = (err) => {
      console.error("Worker error:", err);
      setRunning(false);
      worker.terminate();
    };

    // Send data to the worker — it runs in a background thread
    worker.postMessage({ n: 100_000_000 });
  }

  function handleCancel() {
    workerRef.current?.terminate();
    setRunning(false);
  }

  return (
    <div style={{ padding: 20 }}>
      <button onClick={handleRun} disabled={running}>
        {running ? "Computing in worker..." : "Run Heavy Task (non-blocking)"}
      </button>

      {running && (
        <button onClick={handleCancel} style={{ marginLeft: 8 }}>
          Cancel
        </button>
      )}

      {result !== null && <p>Result: {result.toFixed(4)}</p>}

      {/* This input stays responsive even during computation */}
      <p>
        <input placeholder="Type here while task runs — UI stays responsive!" />
      </p>
    </div>
  );
}

// Communication model summary:
// Main thread → Worker:  worker.postMessage(data)
// Worker → Main thread:  self.postMessage(result) / worker.onmessage
// Only serializable data can be passed (JSON-compatible or Transferable objects)
// Terminate a worker when done to free OS thread resources
