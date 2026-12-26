// "You be the boss": made-up customers. The visitor makes the one decision the agent should not make alone.
export interface Job {
	name: string;
	want: string;
	who: string;
	message: string;
	steps: string[];
	ask: string;
	from?: string;
	choices: { say: string; reply: string; after: string }[];
}

export const jobs: Job[] = [
	{
		name: "Procurement",
		want: "a procurement team",
		who: "Contracts team",
		from: "Your procurement agent",
		message: "Nine bids are in for the pump contract. Which ones can we trust?",
		steps: ["Read all nine bids", "Checked each one against the 42 rules in the tender", "Found it: the cheapest bid has no warranty page"],
		ask: "The cheapest bid breaks one rule. Drop it, or ask them for the page?",
		choices: [
			{ say: "Ask for it", reply: "I’ve asked the bidder for the warranty page and quoted the rule. The other eight are scored and ready for you.", after: "Question logged for the audit." },
			{ say: "Drop it", reply: "Dropped, with the reason and the rule written down. Here are the other eight, ranked. The award is yours to sign.", after: "Reason logged for the audit." },
		],
	},
	{
		name: "HR",
		want: "an HR team",
		who: "Payroll",
		from: "Your HR agent",
		message: "Invoice from the staffing agency came in. Can we pay it?",
		steps: ["Read the invoice and 212 timesheets", "210 of them match", "Two people were on leave and got billed anyway"],
		ask: "Pay the part that’s right, or hold the whole invoice?",
		choices: [
			{ say: "Pay the right part", reply: "210 lines are ready to pay. The agency has a note about the other two, with the leave dates.", after: "Two lines on hold." },
			{ say: "Hold it all", reply: "On hold. The agency knows which two lines are wrong, and I’ll tell you when they send a new invoice.", after: "Nothing paid yet." },
		],
	},
	{
		name: "Online store",
		want: "an online store",
		who: "Zara",
		message: "Where is my order?? It was a gift for tomorrow.",
		steps: ["Found order 1042", "Asked the courier. It’s been stuck since Tuesday", "Checked the shelf. One left"],
		ask: "It won’t arrive in time. Send her the last one by express?",
		choices: [
			{ say: "Yes, send it", reply: "So sorry, Zara. A new one leaves today by express, free. You’ll have it tomorrow by noon.", after: "Parcel booked. Courier claim filed." },
			{ say: "No, refund her", reply: "So sorry, Zara. It won’t make it by tomorrow, so I’ve sent your money back.", after: "Refund sent. Courier claim filed." },
		],
	},
	{
		name: "Clinic",
		want: "a clinic",
		who: "Bilal",
		message: "Any chance tomorrow? My tooth is killing me",
		steps: ["Checked tomorrow. It’s full", "Found 11:30, never confirmed. Two reminders, no answer", "Marked Bilal as urgent"],
		ask: "Someone in pain, and a patient who isn’t answering. Give Bilal the 11:30?",
		choices: [
			{ say: "Yes, give it", reply: "We can see you tomorrow at 11:30, Bilal. If your face swells or you get a fever, don’t wait for us. Go to a hospital.", after: "11:30 booked. The other patient was offered a new time." },
			{ say: "I’ll call him", reply: "We’ve got your message, Bilal. The clinic is calling you in a few minutes.", after: "His number and last visit are on your screen." },
		],
	},
	{
		name: "Restaurant",
		want: "a restaurant",
		who: "Hina",
		message: "Table for 14 this Friday 8pm? Two of us can’t have nuts",
		steps: ["Checked Friday, 8 pm. It fits if three tables join", "Wrote “2 × no nuts” for the kitchen", "Saw that your last two big groups never came"],
		ask: "14 seats on your busiest night. Ask for a deposit?",
		choices: [
			{ say: "Yes, ask", reply: "Friday at 8 works, Hina, and the kitchen knows about the nuts. For big groups we take a small deposit. Here’s the link.", after: "Table held until tonight. It’s hers when she pays." },
			{ say: "No, trust her", reply: "Friday at 8, table for 14, it’s yours. The kitchen knows about the nuts.", after: "Booked. I’ll check with her again on Thursday." },
		],
	},
	{
		name: "Real estate",
		want: "a real estate agency",
		who: "Omar",
		message: "Is the 2-bed still free? Can I see it Saturday",
		steps: ["Checked the flat. Still free", "Checked your Saturday. 3 pm is open", "Saw he hasn’t said his budget"],
		ask: "Book the visit now, or ask about money first?",
		choices: [
			{ say: "Book it", reply: "It’s free, Omar. Saturday at 3 pm, and here’s the address. See you there.", after: "In your calendar. The owner knows." },
			{ say: "Ask first", reply: "It’s still free, Omar. Before we pick a time: what’s your budget, and when would you move?", after: "Saturday 3 pm is on hold until he answers." },
		],
	},
	{
		name: "School",
		want: "a school",
		who: "Ali’s father",
		message: "Did Ali reach school today? He’s not picking up his phone",
		steps: ["Checked the number. It is his father’s", "Checked the register. Marked present at 8:02", "Stopped. This is about a child"],
		ask: "I have the answer. Should this one come from me or from you?",
		choices: [
			{ say: "You tell him", reply: "Yes, Ali has been in school since 8:02. Phones stay in the bags during class. Want his teacher to call you?", after: "Sent. His teacher can see it too." },
			{ say: "I’ll call", reply: "We’ve got your message. Someone from the school is calling you now.", after: "His number and the register are on your screen." },
		],
	},
	{
		name: "Repairs",
		want: "a repair business",
		who: "Sana",
		message: "How much to fix a leak under the sink? Water everywhere",
		steps: ["Sent her a photo of the tap to close first", "Found your price for a leak", "Checked the map. Your van is 10 minutes away"],
		ask: "Your van can go now, but the next customer waits 40 minutes. Go?",
		choices: [
			{ say: "Yes, go", reply: "Close the tap in the photo first, Sana. Someone will be there in about 10 minutes, and here’s the price.", after: "Van on its way. The next customer was told." },
			{ say: "No, after lunch", reply: "Close the tap in the photo, Sana, and the water stops. We’ll be there at 2 pm, and here’s the price.", after: "2 pm booked. Nobody else has to wait." },
		],
	},
];
