// The facts and words on the home page. Change them here.
export const EMAIL = "usmansafderktk@gmail.com";

export const links = [
	{ name: "Instagram", url: "https://www.instagram.com/usmangoesfirst" },
	{ name: "Facebook", url: "https://www.facebook.com/usmangoesfirst" },
	{ name: "LinkedIn", url: "https://www.linkedin.com/in/muhammad-usman-safder-348248249/" },
	{ name: "GitHub", url: "https://github.com/usmansafdarktk" },
	{ name: "Hugging Face", url: "https://huggingface.co/Usmansafder" },
];

export const sections = [
	{ id: "boss", name: "Try it" },
	{ id: "tests", name: "Experiments" },
	{ id: "hire", name: "What I do" },
	{ id: "papers", name: "Papers" },
	{ id: "story", name: "Me" },
];

export const places = [
	{ name: "LibrAI", logo: "librai.png", role: "I test AI for safety", height: 26 },
	{ name: "ADCB, Abu Dhabi Commercial Bank", logo: "adcb.svg", role: "AI consultant", height: 54 },
	{ name: "MBZUAI", logo: "mbzuai.svg", role: "AI research", height: 50 },
	{ name: "Choices Flooring", logo: "choices.svg", role: "AI consultant", height: 44 },
	{ name: "Diyar United Company", logo: "diyar.svg", role: "I build their AI agents", height: 44 },
	{ name: "Xgrid", logo: "xgrid.png", role: "Cloud engineer, 2025", height: 36 },
];

export const services = [
	{
		verb: "Build it",
		want: "build it",
		text: "AI agents that finish a whole job: read the message, look it up, do the work, and ask you when it matters.",
		proof: [
			["Diyar", "Seven agents that handle buying, HR invoices and legal questions."],
			["Autoscale AI", "A phone agent that took call conversion from 15% to 78%."],
		],
	},
	{
		verb: "Break it",
		want: "try to break it",
		text: "Already have a chatbot? I attack it before somebody else does. I look for leaks, bad advice and confident lies.",
		proof: [
			["LibrAI", "I run these attacks on AI systems that companies are about to use."],
			["Research", "I help write the exams that AI models have to pass."],
		],
	},
	{
		verb: "Explain it",
		want: "explain where to start",
		text: "Show me your week. I’ll point at the work AI should do, and at the work it should never touch.",
		proof: [
			["ADCB", "Advice on using AI in financial reporting and compliance."],
			["Choices Flooring", "Customer records and new leads, moved over to AI agents."],
		],
	},
];

export const papers = [
	{
		question: "Can AI do an engineer’s homework?",
		answer: "The answer is often right. The working isn’t always. We built a test that checks both.",
		title: "EngTrace: A Symbolic Benchmark for Verifiable Process Evaluation of Engineering Reasoning",
		venue: "arXiv, 2025",
		url: "https://arxiv.org/abs/2511.01650",
	},
	{
		question: "You told your AI trader to be careful. Does it remember?",
		answer: "Slowly, it forgets. We tested 18 models and watched careful ones drift.",
		title: "FinPersona-Bench: A Benchmark for Longitudinal Psychometric Stability of Autonomous Financial Agents",
		venue: "arXiv, 2026",
		first: true,
		url: "https://arxiv.org/abs/2606.31522",
	},
	{
		question: "How do you teach AI something that almost never happens?",
		answer: "Card fraud is rare, so there is little to learn from. We used evolution to make more examples.",
		title: "Optimizing imbalanced learning with genetic algorithm",
		venue: "Scientific Reports, 2025",
		first: true,
		url: "https://www.nature.com/articles/s41598-025-09424-x",
	},
	{
		question: "Is there one best AI for finance work?",
		answer: "No. Being good at one job in finance says little about the next one.",
		title: "Herculean: An Agentic Benchmark for Financial Intelligence",
		venue: "arXiv, 2026",
		url: "https://arxiv.org/abs/2605.14355",
	},
	{
		question: "Every country writes its accounts differently. Can AI read them all?",
		answer: "Yes, if every step can be checked. So that’s how we built it.",
		title: "FinReporting: An Agentic Workflow for Localized Reporting of Cross-Jurisdiction Financial Disclosures",
		venue: "ACL 2026, demo track",
		url: "https://arxiv.org/abs/2604.05966",
	},
	{
		question: "Can a computer follow your hand in 3D?",
		answer: "Better, once it looks at how the hand moves and not at one picture at a time.",
		title: "Scene flow based deep network for hand reconstruction using depth images",
		venue: "Scientific Reports, 2025",
		url: "https://www.nature.com/articles/s41598-025-16821-9",
	},
];

export const story = [
	["2021", "Computer science at Namal University, in Mianwali, Pakistan."],
	["2022", "My first AI job, before I finished my degree: insurance checks and delivery routes at Autoscale AI."],
	["2024", "A research lab. Second place at the AI Nexus hackathon at LUMS."],
	["2025", "Graduated. Started a mentoring company, !Nash. Ran servers at Xgrid. Published two papers."],
	["2026", "LibrAI, a bank, a flooring company, and a phone in front of my face, recording all of it."],
];

export const answers = [
	["Are you a real AI?", "No. Usman typed these answers in advance. I have never made anything up, which puts me ahead of most chatbots."],
	["Is my business too small?", "If the same message lands on your phone every day, you’re big enough."],
	["Will AI replace my team?", "It should take the copying, the chasing and the “where is my order?”. The decisions stay with people. That’s why the agent up there asks you first."],
	["What does it cost?", "I’m a drawing. They don’t let me near money. Tell the human what the job is and ask for a price."],
	["Where is Usman?", "Islamabad, Pakistan. The work is remote, for teams in the UAE, Kuwait and Australia."],
	["What if it goes wrong?", "It will, somewhere. The trick is to break it on a quiet Tuesday with fake customers, and not on your busiest day with real ones."],
];
