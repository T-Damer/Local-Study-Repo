// ANSWER: A robust external script loader hook

// Problems in the original:
// 1. No duplicate detection — each mount appends a new <script> tag
// 2. No cleanup — if unmounted before load, event listeners leak
// 3. No SSR guard — document is undefined on the server (Next.js SSR)
// 4. No readiness signal — callers can't know when the SDK is available

import { useState, useEffect } from "react";

type ScriptStatus = "idle" | "loading" | "ready" | "error";

// ✅ Reusable hook with all edge cases handled
export function useExternalScript(src: string): ScriptStatus {
  const [status, setStatus] = useState<ScriptStatus>(() => {
    // SSR guard — window/document are not available on the server
    if (typeof document === "undefined") return "idle";

    // If the script is already in the DOM (previous mount loaded it), reuse it
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${src}"]`
    );
    if (existing) {
      return existing.dataset.status === "ready" ? "ready" : "loading";
    }
    return "idle";
  });

  useEffect(() => {
    // SSR guard inside effect too (important for Next.js)
    if (typeof document === "undefined") return;
    if (!src) return;

    // Check for an existing script element injected by a previous mount
    let script = document.querySelector<HTMLScriptElement>(
      `script[src="${src}"]`
    );

    if (!script) {
      // First time: create and inject the script
      script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.dataset.status = "loading";
      document.body.appendChild(script);
    }

    // If it's already done, sync the local state and bail out
    if (script.dataset.status === "ready") {
      setStatus("ready");
      return;
    }
    if (script.dataset.status === "error") {
      setStatus("error");
      return;
    }

    let isMounted = true;

    const onLoad = () => {
      script!.dataset.status = "ready";
      if (isMounted) setStatus("ready");
    };

    const onError = () => {
      script!.dataset.status = "error";
      if (isMounted) setStatus("error");
    };

    script.addEventListener("load", onLoad);
    script.addEventListener("error", onError);

    setStatus("loading");

    // Cleanup: remove listeners. We do NOT remove the script tag itself
    // because another mounted component might still depend on it.
    return () => {
      isMounted = false;
      script!.removeEventListener("load", onLoad);
      script!.removeEventListener("error", onError);
    };
  }, [src]);

  return status;
}

// ✅ Safe usage example
import React from "react";

export default function AnalyticsBanner() {
  const status = useExternalScript("https://cdn.example.com/analytics-sdk.js");

  if (status === "idle" || status === "loading") {
    return <div>Loading analytics...</div>;
  }

  if (status === "error") {
    return <div>Analytics failed to load.</div>;
  }

  // SDK is ready — safe to call window.Analytics etc.
  return <div>Analytics active (SDK ready)</div>;
}

// Key protections:
// - SSR guard: typeof document === "undefined" check prevents crash in Next.js
// - Duplicate script: reuse the existing <script> element if found in DOM
// - Unmount before load: isMounted flag prevents setState after unmount
// - Readiness signal: status === "ready" tells callers when SDK is usable
