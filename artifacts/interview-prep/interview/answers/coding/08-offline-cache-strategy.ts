// ANSWER: Offline caching strategies for a demo video list

// ─── 1. The three main caching strategies ─────────────────────────────────────

// CACHE-FIRST (also: cache-falling-back-to-network)
// - Check cache first. If hit, return immediately. If miss, fetch from network and cache.
// - Use for: static assets (JS, CSS, fonts, images) that rarely change.
//   Also good for video thumbnails and metadata once downloaded.
// - Risk: users may see stale content if cache is not invalidated properly.

// NETWORK-FIRST (also: network-falling-back-to-cache)
// - Always try the network. On failure (offline), fall back to cache.
// - Use for: API responses where freshness matters (/api/demos list).
//   Ensures users see the latest data when online.
// - Risk: slower for repeated visits; fails gracefully offline.

// STALE-WHILE-REVALIDATE
// - Serve from cache immediately, then revalidate in the background.
// - Use for: content that changes occasionally but where instant loads matter
//   (e.g., user profile data, non-critical metadata).
// - Best of both: fast response + eventual freshness.

// ─── 2. Where to store each asset type ───────────────────────────────────────

// Video metadata (title, description, duration):
// → Cache Storage (Service Worker cache) or IndexedDB
//   Cache Storage is simplest for HTTP responses (JSON).
//   IndexedDB is better if you need querying / offline CRUD.

// Actual video binary files (50MB+):
// → Cache Storage via Service Worker (best for HTTP responses)
// → IndexedDB is possible but cumbersome for binary blobs at this size.
//   Cache Storage handles streaming and Range requests natively.
//   Note: browser storage quotas apply (~10% of disk, varies by browser).

// User preferences / small config objects:
// → localStorage (fine for small, synchronous, string-serializable data)
//   OR IndexedDB for slightly more complex structures.

// ─── 3. Why localStorage is bad for large binary assets ──────────────────────

// - Synchronous API — reading/writing blocks the main thread
// - Stores only strings — binary data must be base64-encoded, inflating size by ~33%
// - Quota is typically 5–10MB per origin — not enough for video files
// - No streaming support
// - Cache Storage and IndexedDB are asynchronous, handle binary natively, and
//   have much larger quotas

// ─── 4. Invalidating the cache when server publishes a new video ──────────────

// Option A: Versioned URLs
//   Serve videos with a cache-busting hash in the URL:
//   /videos/demo-v3-abc123.mp4 → changing the hash means a new cache entry.

// Option B: Cache-Control + ETag / Last-Modified
//   Let the network-first strategy detect stale responses via HTTP headers.
//   The SW revalidates and updates the cache entry on the next network request.

// Option C: Custom version manifest
//   Store a manifest ({id, version}) on the server.
//   On app start, fetch the manifest and invalidate cached entries whose
//   version differs from the stored manifest.

// ─── 5. Service Worker: Cache-First with network fallback ─────────────────────

// In a real Service Worker file (service-worker.ts):
//
// const CACHE_NAME = "demos-v1";
//
// self.addEventListener("fetch", (event: FetchEvent) => {
//   if (!event.request.url.includes("/api/demos")) return; // only handle this route
//
//   event.respondWith(
//     caches.open(CACHE_NAME).then(async (cache) => {
//       // 1. Check cache
//       const cached = await cache.match(event.request);
//       if (cached) return cached; // Cache hit — return immediately
//
//       // 2. Cache miss — fetch from network
//       const networkResponse = await fetch(event.request);
//       // 3. Store in cache for next time
//       cache.put(event.request, networkResponse.clone());
//       return networkResponse;
//     })
//   );
// });

export {};
