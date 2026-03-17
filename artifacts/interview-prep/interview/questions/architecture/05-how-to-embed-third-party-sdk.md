# Question: How would you safely embed a third-party SDK script in a React or Next.js app?

You need to load an analytics or payment SDK (e.g., Segment, Stripe.js) from a CDN.

1. What are the risks of loading a script naively with `document.createElement("script")`?
2. How do you prevent duplicate script injection?
3. How do you handle SSR environments where `window` and `document` are unavailable?
4. How do you signal to consuming components that the SDK is ready to use?
5. How do you handle cleanup if the component unmounts before the script finishes loading?
