// QUESTION: The component below runs a heavy computation on the main thread.
// While the computation runs, the UI freezes — the button cannot be clicked,
// animations stutter, and the browser appears unresponsive.
//
// 1. Why does running this on the main thread freeze the UI?
// 2. How would you move this computation into a Web Worker?
// 3. What is the communication model between the main thread and a Worker?
// 4. Is this a case for a Service Worker? Why or why not?

import React, { useState } from "react";

// A deliberately slow CPU-bound task
function heavyCompute(n: number): number {
  let result = 0;
  for (let i = 0; i < n; i++) {
    result += Math.sqrt(i) * Math.sin(i);
  }
  return result;
}

export default function HeavyTask() {
  const [result, setResult] = useState<number | null>(null);
  const [running, setRunning] = useState(false);

  function handleRun() {
    setRunning(true);
    // This blocks the main thread for several seconds
    const value = heavyCompute(100_000_000);
    setResult(value);
    setRunning(false);
  }

  return (
    <div style={{ padding: 20 }}>
      <button onClick={handleRun} disabled={running}>
        {running ? "Running..." : "Run Heavy Task"}
      </button>
      {result !== null && <p>Result: {result.toFixed(4)}</p>}
      <p style={{ color: "gray" }}>
        (While task runs, try clicking this text — it won&apos;t respond)
      </p>
    </div>
  );
}
