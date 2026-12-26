import { jobs } from "@/data/desk";
import { $, all, choose, make, wait, whenSeen } from "./dom";
import { fill } from "./letter";

const desk = $("[data-desk]");
const [chat, steps, ask, after] = ["chat", "steps", "ask", "after"].map((n) => $(`[data-${n}]`, desk)) as [HTMLElement, HTMLElement, HTMLElement, HTMLElement];
const buttons = all<HTMLButtonElement>("[data-job]");
let run = 0;
let now = jobs[0]!;

function message(text: string, side: "in" | "out", who = "") {
	const p = make("p", `msg ${side}`);
	if (who) p.append(make("b", "", who));
	p.append(text);
	chat.append(p);
	return p;
}

async function play(job: (typeof jobs)[number]) {
	const mine = ++run;
	const old = () => mine !== run;
	now = job;
	chat.replaceChildren();
	steps.replaceChildren();
	ask.hidden = true;
	after.textContent = "Made-up examples. The way of working is real.";
	message(job.message, "in", job.who);
	await wait(900);
	for (const step of job.steps) {
		if (old()) return;
		const li = make("li", "", step);
		steps.append(li);
		await wait(850);
		li.className = "done";
	}
	if (old()) return;
	const options = make("div", "");
	for (const choice of job.choices) {
		const b = make("button", "", choice.say) as HTMLButtonElement;
		b.type = "button";
		b.onclick = async () => {
			ask.replaceChildren(make("p", "", `You said: ${choice.say.toLowerCase().replace(/^i/, "I")}.`));
			const typing = message("…", "out");
			await wait(800);
			if (old()) return;
			typing.remove();
			message(choice.reply, "out", job.from ?? "Your business");
			after.textContent = `${choice.after} You tapped once.`;
		};
		options.append(b);
	}
	ask.replaceChildren(make("p", "", job.ask), options);
	ask.hidden = false;
}

for (const b of buttons) b.addEventListener("click", () => {
	choose(buttons, b);
	play(jobs[Number(b.dataset.job)]!);
});
$("[data-want]", desk).addEventListener("click", () => fill({ business: now.want, pain: "work like that one", want: "build an AI agent" }));
whenSeen(desk, () => play(now), "0px 0px -25%");
