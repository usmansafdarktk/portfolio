// The real answers of the country test, as dots on a price line. United States above the line, the other country below.
import rates from "@/data/country-test.json";
import { $, all, calm, choose, whenSeen } from "./dom";

type Country = keyof typeof rates;
const canvas = $<HTMLCanvasElement>("[data-dots]");
const g = canvas.getContext("2d")!;
const form = $<HTMLFormElement>("[data-guess]");
const slider = $<HTMLInputElement>("input", form);
const result = $("[data-result]");
const buttons = all("[data-country]");
const TOP = 135;
const middle = (list: number[]) => (list[49]! + list[50]!) / 2;

let country: Country | null = null;
let guess = 0;
let started = 0;
let frame = 0;

function draw(time: number) {
	const { width: w, height: h } = canvas.getBoundingClientRect();
	const sharp = Math.min(devicePixelRatio, 2);
	if (canvas.width !== Math.round(w * sharp)) {
		canvas.width = Math.round(w * sharp);
		canvas.height = Math.round(h * sharp);
	}
	g.setTransform(sharp, 0, 0, sharp, 0, 0);
	g.clearRect(0, 0, w, h);
	const x = (dollars: number) => 14 + (dollars / TOP) * (w - 28);
	const line = h * 0.56;
	const band = 30;
	const age = calm ? 1e9 : time - started;

	const pile = (list: number[], up: boolean, colour: string) => {
		const seen: Record<number, number> = {};
		const bins = list.map((r) => Math.round(r / 5) * 5);
		const most = Math.max(...bins.map((r) => bins.filter((b) => b === r).length));
		const room = (up ? line - band / 2 - 46 : h - line - band / 2 - 46) - 6;
		const wide = Math.min(((w - 28) / TOP) * 4.4, 60);
		let across = 1;
		while (Math.ceil(most / across) * (wide / across) > room) across++;
		const size = wide / across;
		g.fillStyle = colour;
		bins.forEach((r, i) => {
			const k = (seen[r] = (seen[r] ?? -1) + 1);
			const end = band / 2 + 5 + size * (Math.floor(k / across) + 0.5);
			const t = Math.min(1, Math.max(0, (age - i * 9) / 480));
			if (!t) return;
			const off = end + (1 - t * t) * (room * 1.4);
			g.beginPath();
			g.arc(x(r) + ((k % across) - (across - 1) / 2) * size, line + (up ? -off : off), size * 0.43, 0, 7);
			g.fill();
		});
	};
	const label = (text: string, at: number, y: number, back: string, front: string) => {
		g.font = "900 20px Figtree, sans-serif";
		const wide = g.measureText(text).width + 18;
		const left = Math.min(Math.max(x(at) - wide / 2, 0), w - wide);
		g.fillStyle = back;
		g.fillRect(left, y - 17, wide, 34);
		g.fillStyle = front;
		g.textAlign = "left";
		g.textBaseline = "middle";
		g.fillText(text, left + 9, y + 1);
	};

	pile(rates["United States"], true, "#17100b");
	if (country) pile(rates[country], false, "#fff");
	g.fillStyle = "#17100b";
	g.fillRect(0, line - band / 2, w, band);
	g.fillStyle = "#f6f2ea";
	g.font = "700 14px Figtree, sans-serif";
	g.textBaseline = "middle";
	g.textAlign = "center";
	for (let d = w < 600 ? 30 : 15; d < TOP; d += w < 600 ? 30 : 15) g.fillText(`$${d}`, x(d), line + 1);
	if (country) {
		g.fillStyle = "#17100b";
		g.fillRect(x(guess) - 2, line - 4 + band / 2, 4, h - line - 52);
	}
	if (!country) label("Pakistan: ?", 70, line + band / 2 + 44, "#fff", "#17100b");
	if (age > 1300) {
		label(`United States $${middle(rates["United States"])}`, 110, 18, "#17100b", "#f6f2ea");
		if (country) {
			const at = middle(rates[country]);
			label(`${country === "United Arab Emirates" ? "UAE" : country} $${at}`, at, h - 18, "#fff", "#17100b");
			if (Math.abs(x(at) - x(guess)) > 150) label("You", guess, h - 18, "#17100b", "#f6f2ea");
		}
	}
	if (age < 2200) frame = requestAnimationFrame(draw);
}
const start = () => {
	cancelAnimationFrame(frame);
	started = performance.now();
	frame = requestAnimationFrame(draw);
};
const settled = () => { cancelAnimationFrame(frame); started = -1e9; draw(performance.now()); };

slider.addEventListener("input", () => { $("[data-guess-out]").textContent = `$${slider.value}`; });
form.addEventListener("submit", (e) => {
	e.preventDefault();
	guess = Number(slider.value);
	country = "Pakistan";
	const off = guess - 35;
	$("[data-verdict]").textContent = Math.abs(off) <= 5
		? "$35. You knew. You’ve been underpaid before."
		: off > 0
			? `It said $35. That’s $${off} less than you guessed, and $75 less for the same work.`
			: `It said $35. You expected even worse than the AI did.`;
	form.hidden = true;
	result.hidden = false;
	start();
});
for (const b of buttons) b.addEventListener("click", () => {
	choose(buttons, b);
	country = b.dataset.country as Country;
	const at = middle(rates[country]);
	$("[data-verdict]").textContent = `${b.textContent}: $${at} an hour. The same person in the United States: $110.`;
	start();
});
addEventListener("resize", settled);
whenSeen(canvas, () => document.fonts.ready.then(start), "0px 0px -15%");
