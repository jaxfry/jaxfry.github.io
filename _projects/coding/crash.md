---
layout: project
category: "Coding"
title: "Crash — Browser Chaos & Stress Lab"
description: "An opt-in browser tab OOM stress test and 5-stage Nyan Cat browser-API chaos experience built to test modern browser sandboxes."
image: "/assets/images/crash.webp"
alt: "Crash browser stress test and Nyan Cat chaos lab banner"
year: "2023 · Revived 2026"
tools: "JavaScript, Web Audio API, Canvas, Document PiP, BroadcastChannel"
status: "Live"
demo_url: "/pages/crash/"
demo_label: "Open Crash & Nyan Chaos Lab"
---

Started in 2023 as a cheeky JavaScript experiment to see how old browser quirks (`location.reload()` loops, popup storms, and massive URL hashes) could lock up a tab. Modern browsers now isolate each tab in its own process and aggressively throttle those legacy tricks—so in 2026 I rebuilt it from the ground up as a two-part browser sandbox showcase.

### What's Inside
- **5-Stage Nyan Cat Chaos Experience (`SPACE` to escalate, `ESC` to abort):**
  - **Desktop-Spanning Pop-ups:** Synchronized over `BroadcastChannel`, giant Nyan Cats fly *through* real OS popup windows with continuous rainbow trails, popup-to-popup pinball collisions, cursor-fleeing windows, fireball knockback, and a slithering OS-window snake train.
  - **Popup-Blocker Fallbacks:** Adapts automatically if popups are limited (1/click harvesting) or blocked (Always-on-Top **Document Picture-in-Picture** / Video Canvas PiP remote + draggable **Hydra Virtual OS** windows with Windows XP drag trails).
  - **Browser Chrome & API Takeover:** Web Audio FFT spectrum & spatial stereo panning, Nightcore overdrive, animated canvas favicon, scrolling tab title, rate-limited URL bar animation, OS Now Playing hijack, Pointer Lock 18-cursor swarm, SVG liquid acid melt, hardware-roast terminal, and opt-in Webcam Nyan-ify.
- **Opt-In Tab OOM Stress Test:** Uses incompressible `xorshift32`-filled `Uint32Array` chunks (defeating OS RAM compression) alongside JS GC heap pressure to intentionally push a single disposable tab to its memory limit without touching the rest of your browser.

Everything is opt-in and locally contained—hit `ESC` at any time to cleanly shut it down.
