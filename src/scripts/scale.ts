// A small copy of the "My Words Have Weight" scale. It weighs every word together with its neighbours.
// 0 is light, 1 is padding, 2 anyone can say it, 3 means nothing.
const HEAVY = 0.5;
const SURE = 0.75;
export const tokens = (text: string) => text.toLowerCase().replaceAll("’", "'").match(/[a-z0-9$%]+(?:'[a-z]+)*/g) ?? [];
const SMALL = new Set(tokens("i i'm i've i'll we we're you you're he she it it's they my your our their the a an to of in on at for with and or but because so if is are was that this"));
export type Weights = Record<string, number[]>;

function features(all: string[], i: number) {
	const row = all.map((w) => w.replaceAll("'", ""));
	const word = row[i]!;
	const [b2, b1] = ["<", "<", ...row.slice(0, i)].slice(-2);
	const [a1, a2] = [...row.slice(i + 1, i + 3), ">", ">"];
	return [
		"bias", `w ${word}`, `b ${b1} ${word}`, `a ${word} ${a1}`, `bb ${b2} ${b1} ${word}`, `aa ${word} ${a1} ${a2}`, `ba ${b1} ${word} ${a1}`,
		`b1 ${b1}`, `a1 ${a1}`, `start ${word.slice(0, 5)}`, `end ${word.slice(-3)}`, /\d/.test(word) ? "number" : `long ${Math.min(word.length, 10)}`,
	];
}

function weigh(row: string[], weights: Weights) {
	const sizes: number[] = [];
	row.forEach((word, i) => {
		const score = [0, 0, 0, 0];
		for (const f of features(row, i)) weights[f]?.forEach((w, size) => { score[size]! += w; });
		const parts = score.map((s) => Math.exp(s - Math.max(...score)));
		const sum = parts.reduce((a, b) => a + b);
		const [light, ...heavy] = parts.map((p) => p / sum);
		let bar = `w ${word.replaceAll("'", "")}` in weights ? HEAVY : SURE; // a new word is innocent: "Lahore"
		if (i && sizes[i - 1]! > 1 && !SMALL.has(word)) bar *= 0.6; // finish the phrase: "results" "driven"
		sizes.push(1 - light! > bar ? 1 + heavy.indexOf(Math.max(...heavy)) : 0);
	});
	return sizes;
}

export interface Piece { text: string; weight: number }

/** Splits a text into rocks (up to two real words each) and light words, in reading order. */
export function pieces(text: string, weights: Weights): Piece[] {
	const found: (Piece & { words: string[] })[] = [];
	for (const sentence of text.split(/[.!?\n]+/)) {
		const row = tokens(sentence);
		const sizes = weigh(row, weights);
		row.forEach((word, i) => {
			const size = sizes[i]!;
			const last = found.at(-1);
			const joins = i > 0 && size > 0 && sizes[i - 1]! > 0 && (sizes[i - 1] === 1) === (size === 1);
			if (last && joins && (SMALL.has(word) || last.words.filter((w) => !SMALL.has(w)).length < 2)) {
				last.words.push(word);
				last.weight = Math.max(last.weight, size);
			} else found.push({ text: "", words: [word], weight: size });
		});
	}
	return found.map(({ words, weight }) => ({ text: words.join(" "), weight: words.every((w) => SMALL.has(w)) ? 0 : weight }));
}
