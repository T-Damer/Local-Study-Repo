// QUESTION: You are building a blog post page in Next.js App Router.
// The page fetches the post content from a database and also has:
//   - A "Like" button that updates a like counter via an API call
//   - A comment section that fetches comments on load
//   - A comment form where users can submit new comments
//   - A share button that reads the current URL (window.location)
//   - A reading progress bar that updates as the user scrolls
//
// For each piece, answer:
// 1. Where is `use client` needed?
// 2. What can run entirely on the server?
// 3. What must stay client-side and why?
// 4. What is the cost of marking a component as `use client`
//    unnecessarily? (hint: think about bundle size)

// Here is an initial (incorrect) approach — everything is a client component:

// "use client"  ← Is this correct for the entire page?
// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";

// export default async function BlogPostPage({ params }: { params: { slug: string } }) {
//   const post = await db.posts.findOne({ slug: params.slug }); // ← server concern or client?
//   const comments = await db.comments.findMany({ postSlug: params.slug }); // ← ?
//
//   return (
//     <article>
//       <h1>{post.title}</h1>
//       <div>{post.content}</div>
//
//       <LikeButton postId={post.id} initialLikes={post.likes} />   {/* needs state + API call */}
//       <CommentList comments={comments} />                         {/* static list */}
//       <CommentForm postSlug={params.slug} />                      {/* needs form state + submit */}
//       <ShareButton />                                             {/* uses window.location */}
//       <ReadingProgressBar />                                      {/* uses scroll events */}
//     </article>
//   );
// }

// Identify what is wrong and describe the correct architecture.

export {};
