# Answer: Storing large media assets offline

## Browser storage options

| Storage          | Type      | Async | Binary support | Quota            | Best for                        |
|-----------------|-----------|-------|----------------|------------------|---------------------------------|
| localStorage     | Key-value | No    | No (strings)   | ~5–10 MB         | Small config, preferences       |
| sessionStorage   | Key-value | No    | No             | ~5–10 MB         | Temporary session data          |
| IndexedDB        | Object DB | Yes   | Yes (Blob)     | ~10–60%+ of disk | Structured data, metadata, blobs|
| Cache Storage    | HTTP cache| Yes   | Yes (Response) | ~10–60%+ of disk | HTTP responses, audio, video    |
| File System API  | File I/O  | Yes   | Yes            | Origin-private   | Large binary files (newer API)  |

---

## Why localStorage is inappropriate for large binary assets

1. **Synchronous** — reading or writing blocks the main thread. A 50MB video would freeze the UI entirely.
2. **Strings only** — binary data must be base64-encoded, which inflates size by ~33% and makes the sync block even worse.
3. **Tiny quota** — 5–10MB max. A single video file exceeds this.
4. **No streaming** — the entire value must be read at once.

---

## Cache Storage vs. IndexedDB for video files

**Cache Storage (via Service Worker):**
- Designed for HTTP responses — stores `Request`/`Response` pairs
- Handles streaming and HTTP Range requests natively (important for seeking in videos)
- Simple API: `cache.put(request, response)`, `cache.match(request)`
- Best for: video/audio files fetched from a URL, static assets

**IndexedDB:**
- Structured object database — supports queries, indexes, transactions
- Can store Blobs, but no streaming support
- Best for: video metadata (title, duration, thumbnails), user download state, structured records
- Less ideal for raw binary video data at scale

**Recommendation:** Use Cache Storage for the video binary files, IndexedDB for metadata and download state.

---

## Quota and eviction

- Combined quota is roughly 10–60% of available disk space (varies by browser and mode)
- Chrome uses a heuristic; Firefox uses 10% of disk per origin
- Browsers may evict storage under disk pressure (starting with least-recently-used origins)
- Request persistent storage with `navigator.storage.persist()` to opt out of automatic eviction
- Query usage: `navigator.storage.estimate()` returns `{ usage, quota }`

---

## Tracking download progress and state

```ts
// Track in IndexedDB
{
  videoId: "demo-1",
  status: "downloaded" | "downloading" | "not-downloaded",
  downloadedAt: Date,
  sizeBytes: 52_000_000
}
```

- Show progress via `fetch` + `ReadableStream` piped while saving to Cache Storage
- On app start, read IndexedDB to reconstruct which videos are available offline

---

## Cache invalidation

- Store a server-published version hash or ETag per asset in IndexedDB
- On sync, compare stored hash with server's current hash
- If different: delete old cache entry, re-download, update IndexedDB record
