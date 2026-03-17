// ANSWER: Tooltip with viewport-aware positioning

import React, { useState, useRef, useEffect, useCallback } from "react";

interface TooltipProps {
  content: string;
  children: React.ReactNode;
}

interface Position {
  top: number;
  left: number;
  placement: "top" | "bottom";
}

const TOOLTIP_GAP = 8; // px between anchor and tooltip

export function Tooltip({ content, children }: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState<Position>({ top: 0, left: 0, placement: "bottom" });
  const anchorRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const computePosition = useCallback(() => {
    if (!anchorRef.current || !tooltipRef.current) return;

    const anchor = anchorRef.current.getBoundingClientRect();
    const tooltip = tooltipRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Decide vertical placement: prefer bottom, flip to top if not enough space
    const spaceBelow = vh - anchor.bottom;
    const spaceAbove = anchor.top;
    const placement: "top" | "bottom" =
      spaceBelow >= tooltip.height + TOOLTIP_GAP || spaceBelow >= spaceAbove
        ? "bottom"
        : "top";

    let top =
      placement === "bottom"
        ? anchor.bottom + TOOLTIP_GAP
        : anchor.top - tooltip.height - TOOLTIP_GAP;

    // Align horizontally with anchor, clamp to viewport
    let left = anchor.left + anchor.width / 2 - tooltip.width / 2;
    left = Math.max(8, Math.min(left, vw - tooltip.width - 8));

    setPos({ top, left, placement });
  }, []);

  // Recompute whenever visibility changes or after first render
  useEffect(() => {
    if (!visible) return;

    // Use rAF to ensure the tooltip is in the DOM before measuring
    const id = requestAnimationFrame(computePosition);

    // Recompute on scroll and resize
    window.addEventListener("scroll", computePosition, { capture: true, passive: true });
    window.addEventListener("resize", computePosition, { passive: true });

    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", computePosition, { capture: true });
      window.removeEventListener("resize", computePosition);
    };
  }, [visible, computePosition]);

  return (
    <span ref={anchorRef} style={{ display: "inline-block" }}>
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
            padding: "4px 10px",
            borderRadius: 4,
            fontSize: 13,
            whiteSpace: "nowrap",
            pointerEvents: "none",
            zIndex: 9999,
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
    <div style={{ padding: 40 }}>
      <Tooltip content="Positioned below by default">
        <button>Hover (center of screen)</button>
      </Tooltip>

      <div style={{ marginTop: "90vh" }}>
        <Tooltip content="Flips above when near bottom">
          <button>Hover near bottom of page</button>
        </Tooltip>
      </div>
    </div>
  );
}

// Key techniques:
// - getBoundingClientRect() returns viewport-relative coordinates
// - position: fixed uses viewport coordinates directly (no scroll offset needed)
// - Flip logic: compare space below vs. above to pick placement
// - Clamp left: Math.max/min to keep tooltip inside viewport horizontally
// - capture: true on scroll listener catches scroll from any scrollable container
// - rAF ensures tooltip element is in DOM and has dimensions before we measure it
