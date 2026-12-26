// The facts and words on the home page. Change them here.
export const EMAIL = "usmansafderktk@gmail.com";

export const VELOQ = "https://veloq.tech";
export const UPWORK = "https://www.upwork.com/agencies/veloq/";

export const links = [
	{ name: "LinkedIn", url: "https://www.linkedin.com/in/usmansafderktk/" },
	{ name: "Upwork", url: "https://www.upwork.com/freelancers/muhammadusmansafder" },
	{ name: "Veloq", url: VELOQ },
	{ name: "Instagram", url: "https://www.instagram.com/usmangoesfirst" },
	{ name: "Facebook", url: "https://www.facebook.com/usmangoesfirst" },
	{ name: "TikTok", url: "https://www.tiktok.com/@usmangoesfirst" },
	{ name: "GitHub", url: "https://github.com/usmansafdarktk" },
	{ name: "Hugging Face", url: "https://huggingface.co/Usmansafder" },
];

export const sections = [
	{ to: "/#done", name: "Results" },
	{ to: "/#work", name: "Work" },
	{ to: "/#boss", name: "Try it" },
	{ to: "/#hire", name: "Services" },
	{ to: "/#story", name: "Story" },
	{ to: "/lab/", name: "The lab" },
];

export const places = [
	{ name: "Veloq", logo: "veloq.png", role: "Co-founder, AI lead", height: 46 },
	{ name: "Diyar United Company", logo: "diyar.svg", role: "AI agents for KOC", height: 40 },
	{ name: "ADCB, Abu Dhabi Commercial Bank", logo: "adcb.svg", role: "AI consultant", height: 54 },
	{ name: "LibrAI", logo: "librai.png", role: "AI safety testing", height: 27 },
	{ name: "MBZUAI", logo: "mbzuai.svg", role: "AI research", height: 50 },
	{ name: "MyZone AI", logo: "myzone.png", role: "Agents on Amazon", height: 40 },
	{ name: "Connect Centric", logo: "connect-centric.svg", role: "AI consultant", height: 17 },
	{ name: "Choices Flooring", logo: "choices.svg", role: "AI consultant", height: 44 },
	{ name: "AutoScale Agents", logo: "autoscale.svg", role: "Voice agents", height: 40 },
	{ name: "Xgrid", logo: "xgrid.png", role: "Cloud engineer", height: 36 },
];

// Every number says where it comes from.
export const results = [
	{ big: "$150K", text: "a year. That’s where we took Veloq in one year, $15K a month of it recurring.", from: "Veloq, the AI company I co-founded" },
	{ big: "$2.3M", text: "saved at Diyar United in Kuwait, by the agents our team built with them.", from: "Diyar United, published by Veloq" },
	{ big: "3 min", text: "to match payments that used to take a flooring store more than two hours.", from: "Choices Flooring, Mackay" },
	{ big: "340%", text: "increase in conversions, with AI agents on the job.", from: "AutoScale Agents, published by Veloq" },
	{ big: "100%", text: "Job Success on Upwork, with Top Rated Plus engineers on the team.", from: "Veloq on Upwork", url: UPWORK },
];

// The wheel. One picture in public/site/work/ for each job.
export const work = [
	{ picture: "contracts", who: "Kuwait Oil Company, through Diyar United", what: "Procurement and contracts", text: "Agents that read the contracts and the bids, check them against the rules, and answer the team’s questions." },
	{ picture: "hr", who: "Diyar United", what: "HR", text: "Invoices get read, matched and sorted. People look at the few that don’t add up." },
	{ picture: "legal", who: "Diyar United", what: "Legal", text: "An agent reads the very long document. The lawyer reads the part that matters." },
	{ picture: "flooring", who: "Choices Flooring", what: "Payments and leads", text: "Matching payments took over two hours. Now it takes three minutes." },
	{ picture: "bank", who: "ADCB", what: "Advice for a bank", text: "Where AI helps in financial reporting and compliance, and which button it must never press alone." },
	{ picture: "attack", who: "LibrAI", what: "Breaking AI on purpose", text: "I attack AI systems before they go live, and write down everything that breaks." },
	{ picture: "studio", who: "Creative Studio Agent", what: "Slides from a sentence", text: "Say what the deck is about. The agent designs it, and you change any word with a click." },
	{ picture: "factory", who: "MyZone AI", what: "Automating the automation", text: "Agents built on Amazon, for a platform where AI helps build the next automation." },
	{ picture: "chief", who: "Connect Centric", what: "An AI chief of staff", text: "Consulting on Microsoft Copilot: wired into the daily work, so it prepares the day before you ask." },
];

export const quotes = [
	{ text: "I never imagined our daily tasks could be done this quickly without taking up my team’s time.", name: "Mitchell Pollack", role: "Choices Flooring, Mackay" },
	{ text: "Veloq doesn’t just build software — they engineer velocity.", name: "Stephen Chen", role: "Former interim CEO, Phunware" },
	{ text: "When dealing with enterprise-grade deployments, trust is everything.", name: "Khalil Shawareb", role: "Executive, Diyar Middle East" },
	{ text: "The ability to scale our core operations globally without adding a single staff member has fundamentally altered our unit economics.", name: "Tanzim Siddiqui", role: "Founder, AutoScale Agents" },
];

export const services = [
	{
		verb: "Build",
		want: "build an AI agent",
		text: "AI agents that finish a whole job: read the document, look it up, do the work, and ask you when it matters. I bring a team when the job needs one.",
		proof: [
			["Diyar United", "Agents for procurement, HR and legal, built with a team."],
			["MyZone AI", "Agents and automations on Amazon."],
		],
	},
	{
		verb: "Test",
		want: "test the AI we already have",
		text: "Already have a chatbot or an agent? I attack it before somebody else does. I look for leaks, bad advice and confident lies.",
		proof: [
			["LibrAI", "I run these attacks on AI systems before companies use them."],
			["Research", "I help write the exams that AI models have to pass."],
		],
	},
	{
		verb: "Advise",
		want: "tell us where to start with AI",
		text: "Show me your week. I’ll point at the work AI should do, at the work it should never touch, and at what it should cost.",
		proof: [
			["ADCB", "AI in financial reporting and compliance."],
			["Connect Centric", "Microsoft Copilot in the daily work."],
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
	["2021", "Computer science at Namal University in Mianwali, Pakistan."],
	["2022", "First AI job before finishing the degree, at AutoScale Agents."],
	["2024", "A research lab. Second place at the AI Nexus hackathon at LUMS."],
	["2025", "Graduated. Cloud engineer at Xgrid. First agents for Diyar United in Kuwait. Two papers in Scientific Reports. Co-founded Veloq."],
	["2026", "Procurement and contracts for KOC. AI safety at LibrAI, a bank, and clients from Australia to the US. And I started filming it."],
];

export const answers = [
	["Are you a real AI?", "No. Usman typed these answers in advance. I have never made anything up, which puts me ahead of most chatbots."],
	["Do you work with big companies?", "Yes. The agents at Diyar United serve procurement, HR and legal teams, and that kind of work comes with security checks, approvals and a lot of paper."],
	["Is my business too small?", "If the same job lands on your desk every day, you’re big enough."],
	["Is it one person or a team?", "Both. You talk to Usman. When the job is big, the Veloq team builds it with him."],
	["What does it cost?", "I’m a drawing. They don’t let me near money. Tell the human what the job is and ask for a price."],
	["Where is Usman?", "Islamabad, Pakistan. The work is remote, for teams in Kuwait, the UAE, Australia and the US."],
];

export const lab = [
	{ to: "/lab/#price", title: "Same person, same job. I only changed the country.", text: "AI said $110 an hour for the US. Guess what it said for Pakistan." },
	{ to: "/lab/#client", title: "I built the worst client in the world.", text: "A sales game with a live AI voice. It hangs up on you." },
	{ to: "/lab/#weigh", title: "Your words have weight.", text: "Empty sentences turn into rocks." },
];
