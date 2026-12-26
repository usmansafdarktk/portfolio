import { $, all } from "./dom";

const bar = $("[data-bar]");
const menu = $("[data-menu]");
const open = (yes: boolean) => {
	bar.classList.toggle("open", yes);
	menu.setAttribute("aria-expanded", String(yes));
	menu.textContent = yes ? "Close" : "Menu";
};
menu.addEventListener("click", () => open(!bar.classList.contains("open")));
bar.addEventListener("click", (e) => (e.target as Element).closest("a") && open(false));
addEventListener("keydown", (e) => e.key === "Escape" && open(false));

// The bar hides while you read down and comes back when you scroll up.
let last = scrollY;
addEventListener("scroll", () => {
	if (Math.abs(scrollY - last) < 8) return;
	bar.classList.toggle("away", scrollY > last && scrollY > 200 && !bar.classList.contains("open"));
	last = scrollY;
}, { passive: true });
bar.addEventListener("focusin", () => bar.classList.remove("away"));

const items = all<HTMLAnchorElement>("nav a:not(.button)", bar);
const watch = new IntersectionObserver((entries) => {
	for (const { target, isIntersecting } of entries) {
		const item = items.find((a) => a.hash === `#${target.id}`);
		if (isIntersecting) item?.setAttribute("aria-current", "true");
		else item?.removeAttribute("aria-current");
	}
}, { rootMargin: "-45% 0px -54%" });
for (const { hash } of items) watch.observe($(hash));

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
