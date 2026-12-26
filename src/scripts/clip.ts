import { $ } from "./dom";

// The clip plays only while it is on the screen.
const clip = $("[data-clip]");
const video = $<HTMLVideoElement>("video", clip);
let stopped = false;
new IntersectionObserver(([e]) => (e?.isIntersecting && !stopped ? video.play().catch(() => {}) : video.pause()), { threshold: 0.3 }).observe(clip);
clip.addEventListener("click", () => {
	stopped = !video.paused;
	if (stopped) video.pause();
	else video.play().catch(() => {});
});
