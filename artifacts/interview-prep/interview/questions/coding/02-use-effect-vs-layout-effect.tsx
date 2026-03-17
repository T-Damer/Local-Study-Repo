// QUESTION: This component shows a tooltip positioned below a trigger button.
// It uses useEffect to measure the trigger's position and position the tooltip.
//
// Problem: Users occasionally see the tooltip flash at (0, 0) or the wrong position
// for a brief moment before it snaps to the correct position.
//
// 1. Why does this flicker happen?
// 2. How would you fix it?
// 3. Are there cases where useLayoutEffect should NOT be used?

import React, { useState, useRef, useEffect } from "react";

function FlickeringTooltip() {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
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
        Toggle Tooltip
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
          I might flicker!
        </div>
      )}
    </div>
  );
}

export default FlickeringTooltip;
