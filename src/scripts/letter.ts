import { $, all } from "./dom";

const form = $<HTMLFormElement>("[data-letter]");
const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement;
const sent = $("[data-sent]");

// The boxes are as wide as the words in them, in every browser.
const pen = document.createElement("canvas").getContext("2d")!;
function fit() {
	for (const box of all<HTMLInputElement | HTMLSelectElement>("input, select", form)) {
		const { font, fontSize } = getComputedStyle(box);
		pen.font = font;
		const words = box.value || (box as HTMLInputElement).placeholder;
		box.style.width = `${pen.measureText(words).width + Number.parseFloat(fontSize) * (0.48 - words.length * 0.03)}px`;
	}
}
document.fonts.ready.then(fit);
form.addEventListener("input", fit);
addEventListener("resize", fit);

/** Other parts of the page fill in the letter, so nobody has to say the same thing twice. */
export function fill(values: Record<string, string>) {
	for (const [name, value] of Object.entries(values)) field(name).value = value;
	fit();
}
for (const a of all("[data-fill]")) a.addEventListener("click", () => fill({ want: a.dataset.fill! }));

const want = new URLSearchParams(location.search).get("want");
if (want && [...(field("want") as HTMLSelectElement).options].some((o) => o.value === want)) fill({ want });

const text = () => {
	const say = (name: string, empty: string) => field(name).value.trim() || empty;
	return `Hi Usman, I'm ${say("name", "...")} and I run ${say("business", "...")}. The job that eats my day is ${say("pain", "...")}. I'd like you to ${field("want").value}.`;
};
const ready = () => {
	const empty = ["name", "business", "pain"].find((n) => !field(n).value.trim());
	if (empty) {
		sent.textContent = "One gap is still empty.";
		field(empty).focus();
	}
	return !empty;
};
form.addEventListener("submit", (e) => {
	e.preventDefault();
	if (!ready()) return;
	const subject = `${field("business").value.trim()}: ${field("want").value}`;
	location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text())}`;
	sent.textContent = `If no email window opened, write to ${form.dataset.email}.`;
});
$("[data-copy]", form).addEventListener("click", async () => {
	if (!ready()) return;
	const letter = text();
	const copied = navigator.clipboard?.writeText(letter).then(() => true, () => false);
	open("https://ig.me/m/usmangoesfirst", "_blank", "noopener");
	sent.textContent = (await copied) ? "Copied. Paste it into the chat." : `Your browser didn’t let me copy it. Here it is: ${letter}`;
});

const thread = $("[data-thread]");
for (const b of all("[data-answer]")) b.addEventListener("click", () => {
	const say = (side: string, words: string) => Object.assign(document.createElement("p"), { className: `msg ${side}`, textContent: words });
	thread.replaceChildren(say("in", b.textContent!), say("out", b.dataset.answer!));
});
