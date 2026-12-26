// The wheel of jobs turns with the scroll. The card on top is the one being told.
import { $, all, calm } from "./dom";
import { onScroll } from "./scroll";

const wheel = $("[data-wheel]");
const told = all("[data-now] article", wheel);
const cards = all<HTMLButtonElement>("[data-card]", wheel);
const last = cards.length - 1;
let on = -1;
onScroll(wheel, (p) => {
	const at = p * last;
	const near = Math.round(at);
	const pull = at - near;
	// Each card rests on top for a moment before the next one comes.
	wheel.style.setProperty("--turn", String(near + Math.sign(pull) * (Math.abs(pull) * 2) ** 3 / 2));
	if (near === on) return;
	on = near;
	told.forEach((a, i) => a.classList.toggle("on", i === on));
	cards.forEach((c, i) => c.setAttribute("aria-current", String(i === on)));
});
cards.forEach((card, i) => card.addEventListener("click", () => {
	const top = wheel.getBoundingClientRect().top + scrollY;
	scrollTo({ top: top + (i / last) * (wheel.offsetHeight - innerHeight), behavior: calm ? "instant" : "smooth" });
}));
