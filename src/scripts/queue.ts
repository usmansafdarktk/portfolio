// The people who wait: their eyes follow you, and now and then one of them finds a reason not to go first.
import { $, all, calm } from "./dom";

const LINES = ["After you.", "No, no. After you.", "Is it safe?", "What does it cost?", "Let’s form a committee.", "My cousin tried it once.", "Maybe next quarter.", "You go first."];
const hero = $(".hero");
const queue = $(".queue");
const people = all<HTMLButtonElement>(".waiting");
const says = $("[data-says]");
let line = 0;
let quiet = 0;

function speak(person: HTMLElement) {
	for (const p of people) p.classList.toggle("up", p === person);
	says.textContent = LINES[line++ % LINES.length]!;
	says.hidden = true;
	says.hidden = false; // shown again, so it pops again
	// On a phone the words go above the head, on a wide screen next to it.
	const phone = innerWidth <= 820;
	const head = queue.offsetTop + queue.offsetHeight - person.offsetWidth * 1.35 * 0.94; // where the head is once they stand up
	says.style.left = `${phone ? Math.max(8, person.offsetLeft + 8) : person.offsetLeft + person.offsetWidth * 0.8}px`;
	says.style.top = `${phone ? head - says.offsetHeight - 10 : head + person.offsetWidth * 0.22}px`;
	quiet = Date.now() + 2600;
}
const free = () => people.filter((p) => {
	const { left, right } = p.getBoundingClientRect();
	return left > 0 && right < innerWidth * (innerWidth > 820 ? 0.42 : 0.36);
});
for (const p of people) p.addEventListener("click", () => speak(p));

let seen = true;
new IntersectionObserver(([e]) => { seen = !!e?.isIntersecting; }).observe(queue);
let turn = 0;
const next = () => {
	const crowd = free();
	if (seen && !document.hidden && Date.now() > quiet && crowd.length) speak(crowd[(turn += 2) % crowd.length]!);
};
setTimeout(next, 900);
if (!calm) setInterval(next, 3000);

const pupils = all<SVGGElement>(".pupils");
let asked = false;
if (!calm) addEventListener("pointermove", ({ clientX, clientY }) => {
	if (asked) return;
	asked = true;
	requestAnimationFrame(() => {
		asked = false;
		for (const p of pupils) {
			const box = p.parentElement!.getBoundingClientRect();
			if (box.bottom < 0 || box.top > innerHeight) continue;
			const angle = Math.atan2(clientY - box.top - box.height / 2, clientX - box.left - box.width / 2);
			p.setAttribute("transform", `translate(${Math.cos(angle) * 5} ${Math.sin(angle) * 5})`);
		}
	});
}, { passive: true });

// Photo or drawing. The drawing is honest about being second.
const swap = $("[data-swap]");
const words = { tag: $("[data-tag]"), lead: $("[data-lead]"), main: $<HTMLAnchorElement>("[data-main]") };
const human = { tag: words.tag.textContent!, lead: words.lead.textContent!, main: words.main.textContent!, href: "#boss" };
const drawing = { tag: "second.", lead: "I’m the drawing. I answer easy questions and never sleep. The human does the work and takes the blame.", main: "Ask AI Usman", href: "#easy" };
swap.addEventListener("click", () => {
	const ai = hero.classList.toggle("ai");
	const now = ai ? drawing : human;
	swap.setAttribute("aria-pressed", String(ai));
	swap.textContent = ai ? "Bring the human back" : "Meet AI Usman";
	words.tag.textContent = now.tag;
	words.lead.textContent = now.lead;
	words.main.textContent = now.main;
	words.main.setAttribute("href", now.href);
});
