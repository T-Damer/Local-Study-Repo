// QUESTION (Theory + Design):
//
// You are building an interactive video editor with the following state:
//
//   - selectedStep: the currently selected step/clip on the timeline (changes frequently via user clicks)
//   - timeline: array of all steps/clips, can be reordered, trimmed, deleted (mutations happen often)
//   - playback: isPlaying, currentTime, playbackRate (updates up to 60 times per second during playback)
//   - filters: user-selected filter settings (color grading, crop, etc.) — changes occasionally
//   - currentUser: the authenticated user object (set once on login, rarely changes)
//   - theme: "light" | "dark" (set once per session)
//
// Questions:
//
// 1. Which of these would you keep in React Context, and which would you move into a store like Zustand?
//    Justify your decision for each.
//
// 2. What are the main risks of putting frequently-updating state into Context?
//
// 3. Compare Context, Zustand, Redux Toolkit, and Jotai at a high level.
//    When would you reach for each?
//
// 4. Is it ever correct to use both Context and a store in the same app? Give an example.

export {};
