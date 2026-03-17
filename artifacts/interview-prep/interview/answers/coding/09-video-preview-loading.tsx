// ANSWER: Lazy-loading videos with IntersectionObserver

// Key techniques:
// 1. preload="none" — browser does not download any video data until explicitly told
// 2. poster attribute — shows a thumbnail image before the video loads
// 3. IntersectionObserver — triggers video source load only when entering viewport
// 4. preload="metadata" — downloads just duration/dimensions, not video data

import React, { useRef, useEffect, useState } from "react";

const videos = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  src: `https://example.com/videos/demo-${i + 1}.mp4`,
  poster: `https://example.com/posters/demo-${i + 1}.jpg`,
  title: `Demo Video ${i + 1}`,
}));

// ── Single lazy video card ──────────────────────────────────────────────────────
function LazyVideoCard({
  src,
  poster,
  title,
}: {
  src: string;
  poster: string;
  title: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // stop observing once loaded
        }
      },
      {
        rootMargin: "200px", // start loading 200px before entering viewport
        threshold: 0,
      }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ border: "1px solid #ccc", borderRadius: 8, overflow: "hidden" }}>
      <video
        ref={videoRef}
        // Only set src when visible — browser won't request the video otherwise
        src={isVisible ? src : undefined}
        poster={poster}           // thumbnail shown before video loads
        preload="none"            // don't preload anything
        controls
        style={{ width: "100%", display: "block" }}
      />
      <p style={{ padding: "4px 8px", margin: 0, fontSize: 14 }}>{title}</p>
    </div>
  );
}

// ── Grid of lazy video cards ───────────────────────────────────────────────────
export default function VideoGrid() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 16,
        padding: 16,
      }}
    >
      {videos.map((video) => (
        <LazyVideoCard
          key={video.id}
          src={video.src}
          poster={video.poster}
          title={video.title}
        />
      ))}
    </div>
  );
}

// ── preload attribute tradeoffs ────────────────────────────────────────────────
// preload="none"
//   - No data downloaded until user or code explicitly starts playback
//   - Best for performance on video grids (saves bandwidth)
//   - Downside: first play has a delay while video buffers

// preload="metadata"
//   - Downloads only the first few KB: duration, dimensions, first frame
//   - Good balance: enables progress bar and seek without loading full video
//   - Poster still shows the thumbnail image separately

// preload="auto"
//   - Browser aggressively downloads the full video in the background
//   - Wastes bandwidth if user never watches it
//   - Only use for a primary/featured video that users are very likely to play

// ── Alternative: loading="lazy" for images/iframes ────────────────────────────
// <img loading="lazy" src="poster.jpg" />
// Native lazy loading — browser handles it, no JS needed.
// Works for images and iframes, NOT for <video> (use IntersectionObserver instead).
