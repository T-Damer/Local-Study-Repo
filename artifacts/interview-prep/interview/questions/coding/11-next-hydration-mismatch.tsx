// QUESTION: The following Next.js component has a hydration mismatch problem.
//
// 1. Why does this cause a hydration mismatch?
// 2. How would you fix it?
// 3. Which parts of this component should render on the server vs. the client?
// 4. What happens in the browser when the server HTML does not match
//    the client's first render?

// This is a Next.js Server Component (no "use client") — but it uses
// values that differ between server and client:

export default function WelcomeBanner() {
  // Problem 1: Date.now() will differ between server render and client hydration
  const timestamp = Date.now();

  // Problem 2: Math.random() returns a different value each time
  const sessionId = Math.random().toString(36).slice(2);

  // Problem 3: window is not defined on the server
  const screenWidth = typeof window !== "undefined" ? window.innerWidth : 0;

  return (
    <div>
      <h1>Welcome!</h1>
      <p>Page loaded at: {new Date(timestamp).toLocaleTimeString()}</p>
      <p>Your session: {sessionId}</p>
      <p>Your screen: {screenWidth}px wide</p>
    </div>
  );
}
