export const $ = <T extends Element = HTMLElement>(q: string, from: ParentNode = document) => from.querySelector<T>(q)!;
export const all = <T extends Element = HTMLElement>(q: string, from: ParentNode = document) => [...from.querySelectorAll<T>(q)];
export const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const wait = (ms: number) => new Promise((done) => setTimeout(done, calm ? 0 : ms));
export const make = (tag: string, className: string, text = "") => Object.assign(document.createElement(tag), { className, textContent: text });

/** Runs once, when the element comes near the screen. */
export function whenSeen(element: Element, run: () => void, rootMargin = "0px") {
	const watch = new IntersectionObserver(([entry]) => {
		if (!entry?.isIntersecting) return;
		watch.disconnect();
		run();
	}, { rootMargin });
	watch.observe(element);
}

/** Marks one button of a group as chosen. */
export const choose = (buttons: HTMLElement[], chosen: HTMLElement) => {
	for (const b of buttons) b.setAttribute("aria-pressed", String(b === chosen));
};
