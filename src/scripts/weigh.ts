import { $, calm, make, wait, whenSeen } from "./dom";
import { type Weights, pieces } from "./scale";

const pit = $("[data-pit]");
const form = $<HTMLFormElement>("[data-weigh]");
const box = $<HTMLTextAreaElement>("textarea", form);
const says = $("[data-scale]");
const examples: string[] = JSON.parse(pit.dataset.examples!);
const base = document.body.dataset.base!;

// biome-ignore lint/suspicious/noExplicitAny: matter.js is a plain script without types
let ready: Promise<[Weights, any]> | undefined;
const load = () => (ready ??= Promise.all([
	fetch(`${base}site/data/scale.json`).then((r) => (r.ok ? r.json() : Promise.reject(Error(String(r.status))))),
	new Promise((ok, no) => {
		const s = Object.assign(document.createElement("script"), { src: `${base}site/matter.min.js`, onerror: no });
		s.onload = () => ok((window as never as { Matter: unknown }).Matter);
		document.head.append(s);
	}),
]));

let run = 0;
let stop = () => {};

async function drop(text: string) {
	const mine = ++run;
	const [weights, { Engine, Bodies, Body, Composite }] = await load();
	if (mine !== run) return;
	stop();
	for (const old of pit.querySelectorAll(".rock, .feather")) old.remove();
	says.textContent = "";
	const { clientWidth: w, clientHeight: h } = pit;
	const engine = Engine.create({ positionIterations: 10 });
	engine.gravity.y = 1.9;
	const wall = (x: number, y: number, ww: number, hh: number) => Bodies.rectangle(x, y, ww, hh, { isStatic: true, friction: 0.7 });
	Composite.add(engine.world, [wall(w / 2, h + 50, w * 3, 100), wall(-50, 0, 100, h * 6), wall(w + 50, 0, 100, h * 6)]);
	const rocks: { el: HTMLElement; body: { position: { x: number; y: number }; angle: number }; w: number; h: number }[] = [];
	const paint = () => {
		for (const r of rocks) r.el.style.transform = `translate(${r.body.position.x - r.w / 2}px, ${r.body.position.y - r.h / 2}px) rotate(${r.body.angle}rad)`;
	};
	let frame = 0;
	let before = performance.now();
	let owed = 0;
	const tick = (now: number) => {
		owed = Math.min(owed + now - before, 100);
		before = now;
		for (; owed >= 1000 / 60; owed -= 1000 / 60) Engine.update(engine, 1000 / 60);
		paint();
		frame = requestAnimationFrame(tick);
	};
	if (!calm) frame = requestAnimationFrame(tick);
	stop = () => cancelAnimationFrame(frame);

	const found = pieces(text, weights);
	const clean = found.every((p) => !p.weight); // a good sentence stays in the air, so you can read it
	const line = { x: 28, y: Math.max(150, h * 0.36) };
	let turn = 0;
	for (const { text: word, weight } of found) {
		if (mine !== run) return;
		const el = make("span", weight ? `rock w${weight}` : "feather", word);
		const size = weight ? [17, 21, 29][weight - 1]! * Math.min(1, w / 460) + 3 : 17;
		el.style.fontSize = `${size}px`;
		if (weight) el.style.padding = `${size * 0.75}px ${size * 0.95}px`;
		pit.append(el);
		const x = w * [0.5, 0.3, 0.7, 0.42, 0.6][turn++ % 5]!;
		if (weight) {
			const [rw, rh] = [el.offsetWidth, el.offsetHeight];
			const body = Bodies.rectangle(Math.min(Math.max(x, rw / 2 + 4), w - rw / 2 - 4), -rh, rw * 0.97, rh * 0.95, {
				chamfer: { radius: rh * 0.16 }, friction: 0.5, restitution: 0.12, density: 0.001 * (1 + weight), angle: ((turn % 3) - 1) * 0.22,
			});
			Body.setInertia(body, body.inertia * 3); // turns slowly, so the words stay readable
			Body.setVelocity(body, { x: 0, y: 6 });
			Composite.add(engine.world, body);
			rocks.push({ el, body, w: rw, h: rh });
			paint();
		} else {
			const left = Math.min(Math.max(x - el.offsetWidth / 2, 4), w - el.offsetWidth - 4);
			el.style.setProperty("--x", `${left + ((turn % 3) - 1) * 60}px`);
			el.style.setProperty("--r", `${((turn % 5) - 2) * 6}deg`);
			el.style.transform = `translate(${left}px, ${h * 0.72}px)`;
			if (clean) {
				if (line.x + el.offsetWidth > w - 20) {
					line.x = 28;
					line.y += 54;
				}
				el.style.setProperty("--x", `${line.x}px`);
				el.style.setProperty("--y", `${line.y + ((turn % 3) - 1) * 6}px`);
				el.style.setProperty("--stay", "1");
				line.x += el.offsetWidth + 8;
			}
		}
		await wait(weight ? 260 : 110);
	}
	if (mine !== run) return;
	if (calm) {
		for (let i = 0; i < 400; i++) Engine.update(engine, 1000 / 60);
		paint();
	}
	const heavy = rocks.length;
	const share = found.filter((p) => p.weight).reduce((n, p) => n + p.text.split(" ").length, 0) / Math.max(1, text.trim().split(/\s+/).length);
	says.textContent =
		heavy === 0 ? "No rocks. Only you could say this. Don’t let anybody “improve” it."
		: share < 0.3 ? `${heavy} ${heavy === 1 ? "rock" : "rocks"}. Lift ${heavy === 1 ? "it" : "them"} out and the rest can stay.`
		: `${heavy} ${heavy === 1 ? "rock" : "rocks"}. Your competitor could paste this on their site tonight.`;
	await wait(6000);
	if (mine === run) stop(); // everything has settled: let the computer rest
}

const show = (text: string) => drop(text).catch(() => {
	ready = undefined;
	says.textContent = "The scale didn’t load. Check your connection and drop it again.";
});
form.addEventListener("submit", (e) => {
	e.preventDefault();
	const text = box.value.trim();
	if (text.split(/\s+/).length < 3) {
		says.textContent = "Give me at least three words.";
		return;
	}
	show(text);
});
box.addEventListener("keydown", (e) => {
	if (e.key !== "Enter" || e.shiftKey) return;
	e.preventDefault();
	form.requestSubmit();
});
let turn = 0;
$("[data-example]", form).addEventListener("click", (e) => {
	box.value = examples[++turn % examples.length]!;
	(e.currentTarget as HTMLElement).textContent = turn % 2 ? "Show me a bad one" : "Show me a good one";
	show(box.value);
});
whenSeen(pit, () => {
	box.value ||= examples[0]!;
	show(box.value);
}, "0px 0px -30%");
