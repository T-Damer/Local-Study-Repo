# Answer: Service Worker vs. Web Worker

## Short version

**Web Worker** = off-main-thread computation.
**Service Worker** = network proxy + cache + offline + background sync.

They are both Web Workers under the hood (they run off the main thread), but they have completely different responsibilities and APIs.

---

## Web Worker

**Purpose:** Run CPU-intensive JavaScript without blocking the main thread (the UI thread).

**Thread:** Dedicated background thread, spawned and controlled by a page.

**Capabilities:**
- Run arbitrary JS (sort large arrays, parse huge files, run WASM, image processing)
- Communicate with the main thread via `postMessage()` / `onmessage`
- Access `fetch`, `indexedDB`, `crypto`

**Cannot:**
- Access the DOM (`document`, `window`, `querySelector`)
- Read CSS or modify UI directly

**Lifecycle:** Lives as long as the page holds a reference. Terminated with `worker.terminate()`.

**Example use case:** A video editor computing FFT audio analysis on a 10MB audio buffer without dropping frame rate.

---

## Service Worker

**Purpose:** Act as a programmable network proxy between the browser and the server.

**Thread:** Separate thread, but registered to an origin (not a page). Persists even when the page is closed.

**Capabilities:**
- Intercept `fetch` requests and serve from cache (`event.respondWith(...)`)
- Implement caching strategies (cache-first, network-first, stale-while-revalidate)
- Enable offline support
- Handle push notifications
- Background sync (retry failed requests when back online)

**Cannot:**
- Access the DOM
- Run during page load (they activate after registration and first activation)
- Be relied upon to run synchronously

**Lifecycle:** Scoped to an origin. Installed, activated, then intercepts fetches. Survives page close.

**Example use case:** Caching API responses and static assets so the app loads offline.

---

## Can they communicate?

Yes. A Service Worker can communicate with all open pages via `clients.matchAll()` and `postMessage()`. A Web Worker talks only with the page that spawned it.

---

## Summary table

| Feature           | Web Worker              | Service Worker                   |
|------------------|-------------------------|----------------------------------|
| Purpose           | Computation             | Network proxy / offline / cache  |
| Lives on          | Page thread (separate)  | Origin (survives page close)     |
| DOM access        | No                      | No                               |
| Intercepts fetch  | No                      | Yes                              |
| Push notifications| No                      | Yes                              |
| Use for           | Heavy JS tasks          | Caching, offline, background sync|
