// QUESTION: This component renders a grid of video cards.
// Each card eagerly loads a full video element, even if the card is far
// off-screen. With 50+ cards, this causes:
//   - Dozens of concurrent network requests on page load
//   - High bandwidth usage before the user scrolls
//   - Browser memory pressure from many video elements
//
// 1. How would you lazy-load videos so they only start loading
//    when they enter (or are about to enter) the viewport?
// 2. What HTML attributes help defer video loading?
// 3. How can you show a meaningful preview without loading the full video?
// 4. What are the performance tradeoffs between `preload="none"`,
//    `preload="metadata"`, and `preload="auto"`?

import React from "react";

const videos = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  src: `https://example.com/videos/demo-${i + 1}.mp4`,
  poster: `https://example.com/posters/demo-${i + 1}.jpg`,
  title: `Demo Video ${i + 1}`,
}));

// ❌ Current implementation — loads everything eagerly
export default function VideoGrid() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
      {videos.map((video) => (
        <div key={video.id} style={{ border: "1px solid #ccc", borderRadius: 8, overflow: "hidden" }}>
          {/* Problem: no lazy loading, no poster, no preload control */}
          <video src={video.src} controls style={{ width: "100%" }} />
          <p style={{ padding: 8 }}>{video.title}</p>
        </div>
      ))}
    </div>
  );
}
