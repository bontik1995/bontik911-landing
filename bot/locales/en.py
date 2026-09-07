"""English bot copy. Mirrors the structure of ru.py exactly."""

SERVICES = {
    "site": {
        "emoji": "🌐",
        "title": "Websites and landing pages",
        "price": (590, 650),
        "term": "5–7 days",
        "lead": "A site you're not embarrassed to send a client to.\n"
                "Not a builder, not a template. Built by hand — so it loads in a second "
                "and looks like nothing else out there.",
        "points": [
            "Opens instantly — one page, no heavy engines",
            "Phone = desktop: tested on real devices",
            "Up to four languages with a switcher — UA · RU · EN · DE",
            "Enquiries land in your Telegram + a copy in a Google Sheet",
            "Booking right on the site — the client picks a time themselves",
            "Analytics and Pixel from day one — start ads tomorrow if you like",
        ],
        "limits": "What I don't do: shops with 500 products, user dashboards, "
                  "SEO campaigns, patching someone else's builder site.",
    },
    "bot": {
        "emoji": "🤖",
        "title": "Telegram bots",
        "price": (450, 495),
        "term": "5–7 days",
        "lead": "The bot books clients while you work.\n"
                "Not an auto-reply with three buttons. An assistant with a client base, "
                "booking, reminders and an admin panel.",
        "points": [
            "Runs the conversation step by step — one question at a time, straight to a booking",
            "Books the service: free slots, confirmation, a notification to you",
            "Reminds about the visit a day and an hour before — no-shows drop on their own",
            "Keeps a client base: when they got in touch, what they ordered, what they're booked for",
            "Takes a payment screenshot and ties it to the enquiry",
            "Broadcasts and an admin panel — you change the texts yourself, no developer",
        ],
        "limits": "Honestly: the bot follows a scenario and hands difficult cases to a human. "
                  "The first weeks need tweaks — real clients write things you can't predict. "
                  "That's included in the price.",
    },
    "auto": {
        "emoji": "⚙️",
        "title": "AI agents and automation",
        "price": (790, 870),
        "term": "7–10 days",
        "lead": "The routine that runs itself.\n"
                "An enquiry comes in — and everything moves without you: into a sheet, "
                "an answer sent, a reminder set, the client brought back a week later.",
        "points": [
            "Enquiry → card: from the form, DMs and the bot into one place",
            "Answer in a second — the first message goes out even while you sleep",
            "Reminders and win-backs: \"it's been a month since your visit\" sends itself",
            "Documents and reports — quotes, invoices and sheets assemble automatically",
            "An AI agent on your own texts: answers from your price list instead of inventing",
            "A weekly report: how many enquiries, where from, how many turned into payment",
        ],
        "limits": "Free to start: I'll show you 3–5 points where you're losing time right now. "
                  "No strings attached.",
    },
    "video": {
        "emoji": "🎬",
        "title": "AI advertising: video and photo",
        "price": (240, 265),
        "term": "3 videos, one-off",
        "lead": "Advertising that needs no film crew and no studio.\n"
                "I build the video and the photos with neural networks. No actors, no rentals, "
                "no postponing until \"the weather is right\" — all you do is approve the script.",
        "points": [
            "A launch-ready ad: 15–30 seconds, a hook in the first three seconds, offer, call to action",
            "Ad photos without a shoot — product shots, backgrounds, covers",
            "Videos people finish: 2M views on one reel, 400K in 5 days from a standing start",
            "The right model for the job — Kling, Veo, Seedance, Higgsfield",
            "Drone footage — the part no neural network can do",
            "A content plan for the month: formats in rotation, not \"what do we shoot Wednesday\"",
        ],
        "limits": "Honest about the limits: a specific person's exact face and text inside the frame "
                  "are still beyond neural networks. Captions go on in the edit; faces and the real "
                  "product get filmed.",
    },
}

PACKAGES = [
    {
        "id": "start",
        "title": "START",
        "badge": "",
        "price": (590, 650),
        "term": "5–7 days · 14-day warranty",
        "lead": "A landing page for one service or one direction",
        "yes": [
            "A landing page of up to six blocks in one language",
            "Mobile layout, enquiry form, notification to Telegram",
            "Analytics with a successful-submission event",
            "I edit and structure your own texts and facts",
            "Two rounds of edits within the agreed brief",
            "Domain setup, source files and instructions",
        ],
        "no": ["Extra languages, a shop, user dashboards", "A bot, automation and video"],
    },
    {
        "id": "business",
        "title": "BOOKING",
        "badge": "most popular",
        "price": (990, 1090),
        "term": "10–14 days · 30-day warranty",
        "lead": "The site brings them in, the bot books them — the pair that clears your evening DMs",
        "yes": [
            "Everything in START",
            "A Telegram booking bot: pick a service, a free slot, confirmation",
            "One reminder to the client before the visit",
            "Enquiries to Telegram and to a Google Sheet",
            "You change services, prices and the schedule yourself",
            "Up to four languages from your own translations",
            "Two rounds of edits, a video walkthrough and a handover call",
        ],
        "no": ["In-bot payment, several specialists, broadcasts"],
    },
    {
        "id": "system",
        "title": "SMART INTAKE",
        "badge": "",
        "price": (1690, 1860),
        "term": "from 3 weeks · 60-day warranty",
        "lead": "A site, a booking bot and an AI consultant in the same Telegram bot",
        "yes": [
            "Everything in BOOKING",
            "The AI consultant answers from your materials instead of inventing",
            "A knowledge base: price list, service descriptions and up to 30 questions with answers",
            "Hands difficult questions to a human",
            "Collects the contact right in the conversation",
            "Tested on an agreed set of typical questions",
        ],
        "no": ["An AI agent that acts — a separate service", "Video, drone and maintenance"],
    },
]

VIDEO_PACKAGES = [
    {
        "id": "try",
        "title": "TRIAL · 3 videos",
        "badge": "",
        "price": (240, 265),
        "term": "€80 per video · one-off · 5 days",
        "lead": "See how it looks on your product without committing to a month",
        "yes": [
            "A short brief and three agreed scripts",
            "Three vertical videos, 15–30 sec, for Reels, TikTok and Shorts",
            "Script, visuals, editing, subtitles and sound",
            "We agree on the text before production",
            "One round of edits per video within the script",
        ],
        "no": ["A monthly content plan and stats review", "Drone and language versions"],
    },
    {
        "id": "work",
        "title": "REGULAR · 8 videos",
        "badge": "the volume that works",
        "price": (560, 620),
        "term": "€70 per video · per month",
        "lead": "Two posts a week — the working rhythm that keeps an account alive",
        "yes": [
            "Everything in TRIAL",
            "A plan for eight posts: topics and running order",
            "Eight videos, delivered in batches on an agreed schedule",
            "Up to two rounds of edits per video within the script",
            "A static cover for each video from an agreed template",
            "A short monthly review based on your own stats",
        ],
        "no": ["Running the account, posting and replying to comments"],
    },
    {
        "id": "flow",
        "title": "FLOW · 15 videos",
        "badge": "",
        "price": (990, 1090),
        "term": "€66 per video · per month",
        "lead": "A dense stream of content when you need to build reach",
        "yes": [
            "Everything in REGULAR",
            "Fifteen videos and a plan for fifteen posts",
            "Up to two rounds of edits per video within the script",
            "Template covers and a short stats review",
            "A call of up to 30 minutes once a month",
            "Delivered in batches on an agreed calendar",
        ],
        "no": ["Drone, language versions, avatars and rush production"],
    },
]

CASES = [
    {
        "title": "Recovery Studio",
        "geo": "Warsaw · massage and recovery",
        "task": "Clients wrote in DMs, bookings were kept by hand, there was no website.",
        "done": "A landing page with online booking, enquiries to Telegram, multiple languages for Polish clients.",
        "result": "The client picks a time themselves — the \"when suits you?\" thread is gone entirely.",
    },
    {
        "title": "Velvet Rosé",
        "geo": "beauty industry",
        "task": "They needed a page worth sending paid traffic to.",
        "done": "A landing page with scroll animation, analytics and Pixel from day one.",
        "result": "There's a landing page for ads and a clear path to an enquiry.",
    },
    {
        "title": "VOLT Fitness",
        "geo": "fitness industry",
        "task": "Scattered enquiries, no idea where clients were coming from.",
        "done": "A site + all enquiries into one sheet + tracking.",
        "result": "Enquiries in one place, the source of each one visible.",
    },
    {
        "title": "A booking bot for a trainer",
        "geo": "personal training",
        "task": "Booking took six messages in DMs, and clients forgot to show up.",
        "done": "A Telegram bot: pick a service, free slots, confirmation, reminders.",
        "result": "Booking takes 30 seconds and happens without the trainer.",
    },
]

FAQ = [
    ("How long does the work take?",
     "A landing page — 5–7 days. A booking bot — 5–7 days. An AI consultant — 7–10 days. An AI agent that acts — 10–15 days. Trial videos — about five days. The clock starts after the deposit, the materials and the agreed brief — and I don't move it afterwards."),
    ("How does payment work?",
     "50% deposit, the rest before I hand over access and source files. Video can be paid for in agreed batches. I take cards, Wise, Revolut, crypto, USDT. In euros, dollars or hryvnia, whichever suits you."),
    ("Who owns the result?",
     "You do, entirely. On delivery I hand over all the code, access and files. If you want to "
     "pass it to another developer or extend it yourself, nothing stops you.\n\n"
     "I don't hold projects hostage."),
    ("What if I don't like it?",
     "I show the first draft within 2 days. Wrong direction — I return the deposit in full, "
     "no persuading and no \"let's try once more\".\n\n"
     "We only carry on if you're happy with the direction."),
    ("How many rounds of edits are included?",
     "Two rounds in every package. A round is one collected list of notes, not an endless back-and-forth over a single point. An edit changes something we already agreed; a new feature or section is separate work — I'll say so straight away and give you the price. Fixing my own mistakes in the agreed functionality falls under the warranty and doesn't use up your rounds."),
    ("Do you work with my industry?",
     "I've done projects for a massage studio, fitness, a sports brand, a personal trainer "
     "and the beauty industry.\n\nBut the industry matters less than the task — write to me "
     "and we'll figure it out in 20 minutes."),
    ("What if the site or the bot breaks?",
     "The warranty runs 14 days on START, 30 on BOOKING, 60 on SMART INTAKE. A mistake in what we agreed I fix free. After that you can take maintenance: website €49 a month, bot or AI from €99, the whole system from €179. Or come back as needed."),
    ("Do I need to buy anything separately?",
     "A domain — around €12 a year, registered in your name. Website hosting is free. The bot needs a small server, and the AI is billed per request to the model. These are best kept on your own accounts, and I list them as separate lines in the quote before work starts."),
    ("I'm not technical. Will I manage?",
     "Yes. You get more than the result: instructions with a video walkthrough on changing "
     "texts, viewing enquiries and running a broadcast.\n\nIf anything is unclear, a 30-minute "
     "call is included in the project."),
    ("Are you solo or a team?",
     "Solo. So you talk to the person doing the work, not an account manager.\n\n"
     "And that's why I take on a limited number of projects at a time — so each one gets "
     "finished properly."),
    ("Where are you based?",
     "I live in Bulgaria and work remotely with clients in Ukraine, Poland and the EU. "
     "The time difference with most of them is an hour or less."),
]

TEXTS = {
    "greeting": (
        "<b>Bogdan</b> — I build websites, bots and videos that bring in clients.\n\n"
        "You can look through the prices and cases here without waiting for a reply, "
        "and send an enquiry in a minute.\n\n"
        "I reply the same day."
    ),
    "guarantees": (
        "<b>Three promises I keep</b>\n\n<b>1. Don't like the concept — I return the deposit.</b>\nI show the first draft within 2 days. Wrong direction — I return the money in full.\n\n<b>2. I name the deadline once.</b>\nI don't move the date and I don't disappear.\n\n<b>3. Everything is handed to you.</b>\nCode, access, source files, instructions. You're not tied to me.\n\n<i>14 days on START, 30 on BOOKING, 60 on SMART INTAKE. A mistake in what we agreed I fix free, and it doesn't use up your rounds of edits.</i>"
    ),
    "prices_intro": (
        "The \"from\" price covers the base scope. The exact quote and brief are agreed before work starts. 50% deposit."
    ),
    "lead_start": (
        "Four short questions — under a minute.\n"
        "At the end I'll show you what gets sent and ask you to confirm."
    ),
    "lead_done": (
        "Got your enquiry ✅\n\n"
        "I'll reply the same day — usually within a couple of hours. "
        "If it's urgent, message me directly and I'll move it up."
    ),
}

UI = {
    "lang_name": "English",
    "menu_lead": "✍️ Send an enquiry",
    "menu_services": "💼 Services",
    "menu_prices": "💰 Pricing",
    "menu_cases": "📁 Cases",
    "menu_faq": "❓ FAQ",
    "menu_guarantees": "🔒 Guarantees",
    "menu_write": "💬 Message me directly",
    "menu_site": "🌐 Website",
    "menu_lang": "🌐 Language",
    "back_menu": "‹ Menu",
    "back": "‹ Back",
    "cancel": "✕ Cancel",
    "skip": "Skip",

    "hello": "Hi",
    "lang_pick": "Choose your language 👇",
    "lang_set": "Done — we're speaking English",

    "services_title": "💼 <b>Four directions</b>",
    "services_sub": "Pick the one closest to your task — I'll show what's included and what it costs.",
    "srv_lead": "✍️ I want this — send an enquiry",
    "srv_prices": "💰 Packages and pricing",
    "srv_back": "‹ Services",
    "from": "from",

    "prices_title": "💰 <b>Prices you don't have to ask twice for</b>",
    "prices_currency": "Currency",
    "prices_show_in": "Show in",
    "prices_group_main": "🧩 Turnkey projects",
    "prices_group_video": "🎬 AI video, monthly",
    "prices_by_service": "💼 Prices by service",
    "prices_back": "‹ Pricing",
    "pkg_take": "✍️ Take this package",
    "group_main_title": "🧩 <b>Turnkey projects</b>",
    "group_main_sub": "One-off work, end to end. You get the code, the access and the instructions.",
    "group_video_title": "🎬 <b>AI video, monthly</b>",
    "group_video_sub": "Content that runs itself: all you do is approve the scripts.",

    "cases_title": "<b>What's already working for clients</b>",
    "cases_sub": "Four projects in four countries. Task → what I did → what changed.",
    "case_task": "Task",
    "case_done": "Solution",
    "case_result": "Result",
    "cases_cta": "✍️ I want the same",

    "faq_title": "❓ <b>The questions I get most</b>",
    "faq_sub": "Pick yours:",
    "faq_back": "‹ Back to questions",

    "step": "Step",
    "of": "of",
    "q_service": "What do you need built?",
    "q_budget": "What budget do you have in mind?",
    "q_budget_note": "I'll be straight with you if the task doesn't fit it — and say what we can drop.",
    "q_deadline": "When do you need it?",
    "q_comment": "Tell me about the task in a couple of lines",
    "q_comment_note": "What the business is, where clients are getting lost, whether you have a site or an account.",
    "q_contact": "Contact",
    "contact_where": "Where should I reply?",
    "contact_nouser": "You don't have an @username set, so I need a contact.",
    "contact_how": "Send a phone number, @handle or email — or tap the button below.",
    "contact_tg": "✅ Message me here, on Telegram",
    "confirm_title": "<b>Check what's about to be sent:</b>",
    "f_task": "Task",
    "f_budget": "Budget",
    "f_deadline": "Timing",
    "f_contact": "Contact",
    "f_comment": "Comment",
    "send": "📨 Send",
    "refill": "✏️ Start over",
    "sending": "Sending…",
    "cancelled": "Cancelled",
    "cooldown": "I already have an enquiry from you — I can see it. Message me directly if it's urgent.",
    "text_please": "Please send it as text — that way nothing gets lost.",
    "fallback": "I work through buttons — that way nothing gets lost.\n\n"
                "If it's easier to just write, tap \"Send an enquiry\": "
                "there's a step where you can describe the task in your own words.",
    "only_text": "For now I only understand text and buttons 🙂",

    "lead_services": [
        ("site", "🌐 Website / landing page"),
        ("bot", "🤖 Telegram bot"),
        ("auto", "⚙️ Automation and an AI agent"),
        ("video", "🎬 AI video and advertising"),
        ("all", "🧩 Everything together / a package"),
        ("unknown", "🤔 Not sure yet — I need advice"),
    ],
    "lead_budgets": [
        ("<400", "under €400"),
        ("400-900", "€400 – 900"),
        ("900-1800", "€900 – 1800"),
        ("1800+", "over €1800"),
        ("ask", "You tell me what it costs"),
    ],
    "lead_deadlines": [
        ("asap", "🔥 Urgent, this week"),
        ("2-4w", "📅 Two to four weeks"),
        ("later", "🗓 A month from now or later"),
        ("looking", "👀 Just looking for now"),
    ],
    "presets": {
        "site": "🌐 Website / landing page",
        "bot": "🤖 Telegram bot",
        "auto": "⚙️ Automation and an AI agent",
        "video": "🎬 AI video and advertising",
        "pkg_start": "🧩 START package",
        "pkg_business": "🧩 BUSINESS package",
        "pkg_system": "🧩 SYSTEM package",
        "pkg_try": "🎬 Video: TRIAL · 3 videos",
        "pkg_work": "🎬 Video: WORKING · 8 videos",
        "pkg_flow": "🎬 Video: FLOW · 15 videos",
    },
    "cmd_start": "Start over",
    "cmd_menu": "Main menu",
}
