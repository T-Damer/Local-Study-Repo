// ANSWER: useLayoutEffect for DOM measurement to prevent flicker

// Why the original code flickers:
// useEffect fires AFTER the browser has painted the component.
// So the sequence is:
//   1. Component renders with position {top:0, left:0}
//   2. Browser paints — tooltip appears at (0, 0)  ← user sees the flicker
//   3. useEffect runs, measures the trigger, setPosition() called
//   4. Re-render with correct position
//   5. Browser paints again — tooltip jumps to the right place
//
// The fix: useLayoutEffect fires synchronously AFTER DOM mutations
// but BEFORE the browser paints. The browser never paints the wrong position.

import React, { useState, useRef, useLayoutEffect } from "react";

function FixedTooltip() {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLButtonElement>(null);

  // ✅ useLayoutEffect — runs before paint, so user never sees position (0,0)
  useLayoutEffect(() => {
    if (visible && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + window.scrollY + 8,
        left: rect.left + window.scrollX,
      });
    }
  }, [visible]);

  return (
    <div style={{ padding: 40 }}>
      <button
        ref={triggerRef}
        onClick={() => setVisible((v) => !v)}
        style={{ padding: "8px 16px" }}
      >
        Toggle Tooltip (no flicker)
      </button>

      {visible && (
        <div
          style={{
            position: "absolute",
            top: position.top,
            left: position.left,
            background: "#333",
            color: "#fff",
            padding: "6px 12px",
            borderRadius: 4,
          }}
        >
          No flicker!
        </div>
      )}
    </div>
  );
}

// When NOT to use useLayoutEffect:
// 1. SSR environments (Next.js server components) — it does not run on the server.
//    Use useEffect with a "mounted" guard for SSR-safe code.
// 2. When the measurement is not needed before paint (e.g., fetching data,
//    setting up event listeners) — useEffect is sufficient and less risky.
// 3. Avoid heavy work inside useLayoutEffect — it blocks paint, so long
//    computations will make the UI feel sluggish.

// SSR-safe pattern if needed:
// const [mounted, setMounted] = useState(false);
// useEffect(() => setMounted(true), []);
// if (!mounted) return null;

export default FixedTooltip;
