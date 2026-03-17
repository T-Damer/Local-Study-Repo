// QUESTION: Implement a Tooltip component that positions itself correctly relative to an anchor element.
//
// Requirements:
// 1. The tooltip should appear below the anchor by default.
// 2. If there is not enough space below, it should flip above.
// 3. The tooltip must stay within the visible viewport (no overflow off screen edges).
// 4. Recompute position on scroll and window resize.
// 5. Use getBoundingClientRect() for measurements.
//
// The stub below renders but does NOT position correctly.
// Implement the missing positioning logic.

import React, { useState, useRef, useEffect } from "react";

interface TooltipProps {
  content: string;
  children: React.ReactNode;
}

export function Tooltip({ content, children }: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0, placement: "bottom" });
  const anchorRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  // TODO: implement positioning
  // - measure anchorRef.current.getBoundingClientRect()
  // - measure tooltipRef.current dimensions
  // - decide placement: "bottom" or "top" based on available space
  // - clamp left/right so tooltip stays within viewport
  // - attach scroll/resize event listeners, remove them on cleanup

  return (
    <span ref={anchorRef} style={{ position: "relative", display: "inline-block" }}>
      <span
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
      >
        {children}
      </span>

      {visible && (
        <div
          ref={tooltipRef}
          style={{
            position: "fixed",
            top: pos.top,
            left: pos.left,
            background: "#222",
            color: "#fff",
            padding: "4px 8px",
            borderRadius: 4,
            whiteSpace: "nowrap",
            pointerEvents: "none",
          }}
        >
          {content}
        </div>
      )}
    </span>
  );
}

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <Tooltip content="This is a tooltip">
        <button>Hover me</button>
      </Tooltip>
    </div>
  );
}
