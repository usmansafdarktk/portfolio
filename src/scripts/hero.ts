// A line moves up the screen as you scroll. Above it is the photo, below it the drawing.
import { $ } from "./dom";
import { onScroll } from "./scroll";

const hero = $("[data-hero]");
const START = 88; // where the line waits, in % of the screen
const [photo, toon] = [$(".photo", hero), $(".toon", hero)];
onScroll(hero, (p) => {
	const line = START - Math.min(1, p / 0.82) * (START + 1);
	hero.style.setProperty("--line", `${line}%`);
	// Only the side you can see takes clicks and the Tab key.
	photo.inert = line < 25;
	toon.inert = line >= 25;
});
