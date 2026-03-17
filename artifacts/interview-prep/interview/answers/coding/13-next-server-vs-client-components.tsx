// ANSWER: Correct Server Component vs. Client Component split for a blog page

// ── Rule of thumb ─────────────────────────────────────────────────────────────
// Default to Server Components. Add "use client" only when you need:
//   - useState, useReducer, useEffect (interactive / stateful UI)
//   - Browser APIs: window, document, localStorage, navigator
//   - Event listeners: onClick, onChange, onScroll
//   - Third-party client-only libraries (charting, animations, etc.)
//
// Marking a component "use client" means its entire subtree is shipped to the
// browser as JavaScript. The more you mark, the bigger the client bundle.

// ── Architecture for the blog post page ──────────────────────────────────────
// app/blog/[slug]/page.tsx   ← Server Component (default, no "use client")

// This file shows the correct split:

// ─ Server Component: BlogPostPage ────────────────────────────────────────────
// No "use client" here — this runs entirely on the server

// import { db } from "@workspace/db";
// import LikeButton from "./LikeButton";         // client component
// import CommentList from "./CommentList";         // server component
// import CommentForm from "./CommentForm";         // client component
// import ShareButton from "./ShareButton";         // client component
// import ReadingProgressBar from "./ReadingProgressBar"; // client component

// export default async function BlogPostPage({ params }) {
//   // ✅ Data fetching on the server — never sent to the client JS bundle
//   const post = await db.posts.findOne({ slug: params.slug });
//   const comments = await db.comments.findMany({ postSlug: params.slug });
//
//   return (
//     <article>
//       <h1>{post.title}</h1>           {/* server-rendered HTML, no JS needed */}
//       <div>{post.content}</div>
//
//       <ReadingProgressBar />          {/* client: scroll events */}
//       <LikeButton postId={post.id} initialLikes={post.likes} /> {/* client: state + API */}
//       <CommentList comments={comments} />  {/* server: static list */}
//       <CommentForm postSlug={params.slug} /> {/* client: form state */}
//       <ShareButton />                 {/* client: window.location */}
//     </article>
//   );
// }

// ─ Client Component: LikeButton ──────────────────────────────────────────────
// Needs: useState (like count), onClick, fetch call
"use client";

import { useState } from "react";

export function LikeButton({ postId, initialLikes }: { postId: string; initialLikes: number }) {
  const [likes, setLikes] = useState(initialLikes);

  async function handleLike() {
    setLikes((l) => l + 1);
    await fetch(`/api/posts/${postId}/like`, { method: "POST" });
  }

  return <button onClick={handleLike}>♥ {likes}</button>;
}

// ─ Server Component: CommentList ─────────────────────────────────────────────
// No interactivity — just renders a list. No "use client" needed.
interface Comment { id: string; text: string; author: string; }

export function CommentList({ comments }: { comments: Comment[] }) {
  return (
    <ul>
      {comments.map((c) => (
        <li key={c.id}><strong>{c.author}</strong>: {c.text}</li>
      ))}
    </ul>
  );
}

// ─ Client Component: ShareButton ─────────────────────────────────────────────
// Uses window.location — browser API, must be client-side
"use client";

export function ShareButton() {
  function handleShare() {
    navigator.clipboard.writeText(window.location.href);
    alert("Link copied!");
  }
  return <button onClick={handleShare}>Share</button>;
}

// ─ Client Component: ReadingProgressBar ──────────────────────────────────────
"use client";

import { useEffect, useState as useStateProgress } from "react";

export function ReadingProgressBar() {
  const [progress, setProgress] = useStateProgress(0);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const total = document.body.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 3, background: "#eee" }}>
      <div style={{ width: `${progress}%`, height: "100%", background: "#0070f3" }} />
    </div>
  );
}

// ── Bundle size cost of "use client" ──────────────────────────────────────────
// Every "use client" component is included in the browser JavaScript bundle.
// Server Components render to HTML on the server — zero JS sent to the browser.
//
// The original mistake (marking the entire page "use client") ships:
//   - All data fetching logic to the browser (unnecessary)
//   - The entire React tree as client JS
//
// The correct split ships ONLY the interactive components as JS:
//   LikeButton + CommentForm + ShareButton + ReadingProgressBar
// Everything else (post content, comment list) is pure server-rendered HTML.
