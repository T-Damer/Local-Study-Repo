// QUESTION (Theory + Practical):
//
// Your app shows a list of user-curated "demo videos" that must remain
// accessible when the user is offline.
//
// Answer the following:
//
// 1. Describe the three most common caching strategies:
//    - Cache-First
//    - Network-First
//    - Stale-While-Revalidate
//    When would you use each for this feature?
//
// 2. Where would you store the following?
//    - Video metadata (title, description, duration): ___
//    - Actual video binary files (potentially 50MB+ each): ___
//    - User preferences / small config objects: ___
//    Justify each choice.
//
// 3. Why is localStorage a poor choice for storing large binary assets?
//
// 4. How would you update (invalidate and refresh) the cache when the server
//    publishes a new version of a video?
//
// 5. Sketch a minimal Service Worker fetch handler that implements
//    Cache-First with a network fallback for a /api/demos endpoint:

// Your sketch here:
// self.addEventListener("fetch", (event) => {
//   ...
// });

export {};
