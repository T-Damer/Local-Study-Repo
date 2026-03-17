// QUESTION: The following component loads an external analytics SDK by injecting a <script> tag.
//
// Problems to identify and fix:
// 1. How do you prevent the script from being injected multiple times
//    if this component mounts/unmounts or appears in multiple places?
// 2. What should happen if the component unmounts BEFORE the script finishes loading?
// 3. How do you prevent `window is not defined` crashes during SSR
//    (e.g., in Next.js server-side rendering)?
// 4. How would callers know the SDK is ready to use?

import React, { useEffect } from "react";

// Broken / naive implementation — identify the issues:
function AnalyticsBanner() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.example.com/analytics-sdk.js";
    script.async = true;
    document.body.appendChild(script);

    // No cleanup, no duplicate check, no SSR guard, no readiness signal
  }, []);

  return <div>Analytics active</div>;
}

export default AnalyticsBanner;
