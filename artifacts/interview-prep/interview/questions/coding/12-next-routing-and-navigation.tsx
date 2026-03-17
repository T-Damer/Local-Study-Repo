// QUESTION: Review the navigation patterns below.
//
// 1. When should you use <Link> vs. router.push()?
//    What is the difference in behavior and use case?
//
// 2. In the App Router, what is the difference between:
//    - A route segment (a folder in app/)
//    - A layout (layout.tsx)
//    - A page (page.tsx)
//
// 3. How would you preserve UI state (e.g., scroll position, an open modal,
//    or an active tab) when navigating between routes?
//    Where should that state live?

// ── Example A: Which approach is correct here and why? ────────────────────────

// "use client"
// import Link from "next/link";
// import { useRouter } from "next/navigation";

// // Scenario: A "Go to Dashboard" button that always navigates unconditionally
// function GoToDashboard() {
//   const router = useRouter();
//   return (
//     <>
//       {/* Option 1 */}
//       <Link href="/dashboard">Dashboard</Link>
//
//       {/* Option 2 */}
//       <button onClick={() => router.push("/dashboard")}>Dashboard</button>
//     </>
//   );
// }

// ── Example B: When is router.push() clearly the right choice? ─────────────────

// function LoginForm() {
//   const router = useRouter();
//
//   async function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();
//     const success = await loginUser(formData);
//     if (success) {
//       router.push("/dashboard"); // ← Is this the right tool? Why?
//     }
//   }
//   ...
// }

// ── Example C: Layout state persistence ───────────────────────────────────────
// app/
//   layout.tsx          ← root layout (nav, theme)
//   editor/
//     layout.tsx        ← editor layout (sidebar, toolbar)
//     [projectId]/
//       page.tsx        ← project page
//       settings/
//         page.tsx      ← settings page
//
// Question: If a user navigates from /editor/123 to /editor/123/settings,
// which layouts re-render and which are preserved?

export {};
