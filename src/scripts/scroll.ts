/** Calls `run` with 0 to 1 while a tall section with a sticky stage passes by. */
export function onScroll(section: HTMLElement, run: (progress: number) => void) {
	const now = () => {
		const { top, height } = section.getBoundingClientRect();
		run(Math.min(1, Math.max(0, -top / (height - innerHeight))));
	};
	addEventListener("scroll", now, { passive: true });
	addEventListener("resize", now);
	now();
}
