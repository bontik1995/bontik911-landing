"""Deutsche Bot-Texte, durchgehend in der Sie-Form. Struktur wie in ru.py."""

SERVICES = {
    "site": {
        "emoji": "🌐",
        "title": "Websites und Landingpages",
        "price": (590, 650),
        "term": "Dauer 5–7 Tage",
        "lead": "Eine Seite, auf die Sie Kunden ohne Bauchweh schicken.\n"
                "Kein Baukasten, keine Vorlage. Von Hand gebaut — deshalb lädt sie in einer "
                "Sekunde und sieht aus wie sonst keine.",
        "points": [
            "Öffnet sofort — eine Seite ohne schwere Systeme",
            "Handy = Computer: geprüft auf echten Geräten",
            "Bis zu vier Sprachen mit Umschalter — UA · RU · EN · DE",
            "Anfragen kommen in Ihr Telegram + Kopie in eine Google-Tabelle",
            "Buchung direkt auf der Seite — der Kunde wählt seine Zeit selbst",
            "Analytics und Pixel von Anfang an — Werbung geht ab morgen",
        ],
        "limits": "Was ich nicht mache: Shops mit 500 Artikeln, Kundenkonten, "
                  "SEO-Kampagnen, Reparaturen an fremden Baukasten-Seiten.",
    },
    "bot": {
        "emoji": "🤖",
        "title": "Telegram-Bots",
        "price": (450, 495),
        "term": "Dauer 5–7 Tage",
        "lead": "Der Bot bucht Kunden ein, während Sie arbeiten.\n"
                "Kein Autoresponder mit drei Knöpfen. Ein Assistent mit Kundendatenbank, "
                "Buchung, Erinnerungen und Admin-Bereich.",
        "points": [
            "Führt das Gespräch Schritt für Schritt — eine Frage nach der anderen, bis zur Buchung",
            "Bucht die Leistung: freie Zeiten, Bestätigung, Benachrichtigung an Sie",
            "Erinnert einen Tag und eine Stunde vorher — Ausfälle sinken von selbst",
            "Führt die Kundendatenbank: wann jemand schrieb, was er buchte, wofür er eingetragen ist",
            "Nimmt den Zahlungsbeleg an und hängt ihn an die Anfrage",
            "Rundmails und Admin-Bereich — Texte ändern Sie selbst, ohne Programmierer",
        ],
        "limits": "Ehrlich gesagt: Der Bot folgt einem Szenario und gibt schwierige Fälle an einen "
                  "Menschen ab. Die ersten Wochen brauchen Anpassungen — echte Kunden schreiben "
                  "Dinge, die man nicht vorhersieht. Das ist im Preis enthalten.",
    },
    "auto": {
        "emoji": "⚙️",
        "title": "KI-Agenten und Automatisierung",
        "price": (790, 870),
        "term": "Dauer 7–10 Tage",
        "lead": "Routine, die sich von selbst erledigt.\n"
                "Eine Anfrage kommt herein — und ab da läuft alles ohne Sie: ab in die Tabelle, "
                "Antwort raus, Erinnerung gesetzt, Kunde eine Woche später zurückgeholt.",
        "points": [
            "Anfrage → Karte: aus Formular, DMs und Bot an einem Ort",
            "Antwort in einer Sekunde — die erste Nachricht geht raus, auch wenn Sie schlafen",
            "Erinnerungen und Rückholung: „Ihr letzter Termin ist einen Monat her“ geht von selbst raus",
            "Dokumente und Berichte — Angebote, Rechnungen, Tabellen entstehen automatisch",
            "KI-Agent auf Ihren Texten: antwortet anhand Ihrer Preisliste, statt sich etwas auszudenken",
            "Bericht einmal pro Woche: wie viele Anfragen, woher, wie viele zur Zahlung führten",
        ],
        "limits": "Kostenlos zum Start: Ich zeige Ihnen 3–5 Stellen, an denen Sie gerade Zeit "
                  "verlieren. Unverbindlich.",
    },
    "video": {
        "emoji": "🎬",
        "title": "KI-Werbung: Videos und Fotos",
        "price": (240, 265),
        "term": "3 Videos, einmalig",
        "lead": "Werbung, für die es weder Filmteam noch Studio braucht.\n"
                "Video und Fotos baue ich mit neuronalen Netzen. Ohne Schauspieler, ohne Miete, "
                "ohne Verschieben auf „wenn das Wetter passt“ — von Ihnen braucht es nur ein Ja zum Skript.",
        "points": [
            "Werbespot für den Start: 15–30 Sekunden, Haken in den ersten drei Sekunden, Angebot, Aufruf",
            "Werbefotos ohne Shooting — Produktaufnahmen, Hintergründe, Cover",
            "Videos, die zu Ende geschaut werden: 2 Mio. Aufrufe auf ein Reel, 400 Tsd. in 5 Tagen bei null",
            "Das passende Modell zur Aufgabe — Kling, Veo, Seedance, Higgsfield",
            "Drohnenaufnahmen — das, was kein neuronales Netz liefert",
            "Contentplan für den Monat: Formate in Rotation statt „was drehen wir Mittwoch“",
        ],
        "limits": "Ehrlich zu den Grenzen: Das exakte Gesicht einer bestimmten Person und Text im Bild "
                  "schaffen neuronale Netze noch nicht. Schrift setze ich im Schnitt, Gesicht und "
                  "echtes Produkt werden gefilmt.",
    },
}

PACKAGES = [
    {
        "id": "start",
        "title": "START",
        "badge": "",
        "price": (590, 650),
        "term": "Dauer 5–7 Tage · 14 Tage Gewährleistung",
        "lead": "Landingpage für eine Leistung oder eine Richtung",
        "yes": [
            "Landingpage mit bis zu sechs Blöcken in einer Sprache",
            "Mobile Ansicht, Anfrageformular, Benachrichtigung in Telegram",
            "Auswertung mit Ereignis beim erfolgreichen Absenden",
            "Ich redigiere und strukturiere Ihre Texte und Fakten",
            "Zwei Korrekturrunden im vereinbarten Umfang",
            "Domain-Anbindung, Quelldateien und Anleitung",
        ],
        "no": ["Weitere Sprachen, Shop, Kundenkonten", "Bot, Automatisierung und Video"],
    },
    {
        "id": "business",
        "title": "TERMINE",
        "badge": "am häufigsten gewählt",
        "price": (990, 1090),
        "term": "Dauer 10–14 Tage · 30 Tage Gewährleistung",
        "lead": "Die Website bringt sie her, der Bot bucht sie ein — das Duo, das die Abend-DMs schließt",
        "yes": [
            "Alles aus START",
            "Telegram-Buchungsbot: Leistung wählen, freie Zeit, Bestätigung",
            "Eine Erinnerung an den Kunden vor dem Termin",
            "Anfragen nach Telegram und in eine Google-Tabelle",
            "Leistungen, Preise und Zeitplan ändern Sie selbst",
            "Bis zu vier Sprachen nach Ihren fertigen Übersetzungen",
            "Zwei Korrekturrunden, Video-Anleitung und Übergabegespräch",
        ],
        "no": ["Zahlung im Bot, mehrere Mitarbeiter, Rundmails"],
    },
    {
        "id": "system",
        "title": "SMARTER EMPFANG",
        "badge": "",
        "price": (1690, 1860),
        "term": "Dauer ab 3 Wochen · 60 Tage Gewährleistung",
        "lead": "Website, Buchungsbot und KI-Berater in einem Telegram-Bot",
        "yes": [
            "Alles aus TERMINE",
            "Der KI-Berater antwortet anhand Ihrer Materialien, statt sich etwas auszudenken",
            "Wissensbasis: Preisliste, Leistungsbeschreibung und bis zu 30 Fragen mit Antworten",
            "Schwierige Fragen gibt er an einen Menschen ab",
            "Erfasst den Kontakt direkt im Gespräch",
            "Geprüft an einem vereinbarten Satz typischer Fragen",
        ],
        "no": ["KI-Agent mit Aktionen — eigene Leistung", "Video, Drohne und Wartung"],
    },
]

VIDEO_PACKAGES = [
    {
        "id": "try",
        "title": "TEST · 3 Videos",
        "badge": "",
        "price": (240, 265),
        "term": "80 € pro Video · einmalig · Dauer 5 Tage",
        "lead": "Sehen, wie das an Ihrem Produkt aussieht, ohne sich für einen Monat zu binden",
        "yes": [
            "Kurzes Briefing und drei abgestimmte Skripte",
            "Drei vertikale Videos, 15–30 Sek., für Reels, TikTok und Shorts",
            "Skript, Bildmaterial, Schnitt, Untertitel und Ton",
            "Wir stimmen den Text vor der Produktion ab",
            "Eine Korrekturrunde pro Video im Rahmen des Skripts",
        ],
        "no": ["Contentplan für den Monat und Auswertung der Statistik", "Drohne und Sprachversionen"],
    },
    {
        "id": "work",
        "title": "REGULÄR · 8 Videos",
        "badge": "die sinnvolle Menge",
        "price": (560, 620),
        "term": "70 € pro Video · im Monat",
        "lead": "Zwei Beiträge pro Woche — der Arbeitsrhythmus, in dem ein Account lebt",
        "yes": [
            "Alles aus dem Testpaket",
            "Plan für acht Beiträge: Themen und Reihenfolge",
            "Acht Videos, in Etappen nach vereinbartem Zeitplan",
            "Bis zu zwei Korrekturrunden pro Video im Rahmen des Skripts",
            "Ein statisches Cover für jedes Video nach Vorlage",
            "Kurze monatliche Auswertung anhand Ihrer Statistik",
        ],
        "no": ["Betreuung des Accounts, Veröffentlichung und Antworten auf Kommentare"],
    },
    {
        "id": "flow",
        "title": "FLOW · 15 Videos",
        "badge": "",
        "price": (990, 1090),
        "term": "66 € pro Video · im Monat",
        "lead": "Dichter Contentstrom, wenn Reichweite aufgebaut werden soll",
        "yes": [
            "Alles aus REGULÄR",
            "Fünfzehn Videos und ein Plan für fünfzehn Beiträge",
            "Bis zu zwei Korrekturrunden pro Video im Rahmen des Skripts",
            "Vorlagen-Cover und kurze Auswertung der Statistik",
            "Ein Gespräch bis 30 Minuten einmal im Monat",
            "Auslieferung in Etappen nach vereinbartem Kalender",
        ],
        "no": ["Drohne, Sprachversionen, Avatar und Eilproduktion"],
    },
]

CASES = [
    {
        "title": "Recovery Studio",
        "geo": "Warschau · Massage und Regeneration",
        "task": "Kunden schrieben in die DMs, Termine liefen per Hand, eine Website gab es nicht.",
        "done": "Landingpage mit Online-Buchung, Anfragen nach Telegram, mehrsprachig für polnische Kunden.",
        "result": "Der Kunde wählt seine Zeit selbst — das „wann passt es Ihnen?“ ist komplett weg.",
    },
    {
        "title": "Velvet Rosé",
        "geo": "Beauty-Branche",
        "task": "Gebraucht wurde eine Seite, auf die man bezahlten Traffic schicken kann.",
        "done": "Landingpage mit Scroll-Animation, Analytics und Pixel ab dem ersten Tag.",
        "result": "Es gibt eine Landingpage für Werbung und einen klaren Weg zur Anfrage.",
    },
    {
        "title": "VOLT Fitness",
        "geo": "Fitness-Branche",
        "task": "Verstreute Anfragen, unklar, woher die Kunden kamen.",
        "done": "Website + alle Anfragen in eine Tabelle + Tracking.",
        "result": "Anfragen an einem Ort, die Quelle jeder einzelnen sichtbar.",
    },
    {
        "title": "Buchungsbot für einen Trainer",
        "geo": "Personal Training",
        "task": "Eine Buchung dauerte sechs Nachrichten in den DMs, und Kunden vergaßen den Termin.",
        "done": "Telegram-Bot: Leistung wählen, freie Slots, Bestätigung, Erinnerungen.",
        "result": "Eine Buchung dauert 30 Sekunden und läuft ohne den Trainer.",
    },
]

FAQ = [
    ("Wie lange dauert die Arbeit?",
     "Landingpage — 5–7 Tage. Buchungsbot — 5–7 Tage. KI-Berater — 7–10 Tage. KI-Agent mit Aktionen — 10–15 Tage. Testvideos — etwa fünf Tage. Die Frist läuft ab Anzahlung, Erhalt der Materialien und abgestimmter Auftragsbeschreibung — und danach verschiebe ich sie nicht."),
    ("Wie läuft die Bezahlung?",
     "50 % Anzahlung, der Rest vor der Übergabe von Zugängen und Quelldateien. Video kann in vereinbarten Etappen bezahlt werden. Ich nehme Karte, Wise, Revolut, Krypto, USDT. In Euro, Dollar oder Hrywnja, wie es Ihnen passt."),
    ("Wem gehört das Ergebnis?",
     "Ihnen, vollständig. Bei der Übergabe bekommen Sie den gesamten Code, alle Zugänge und Dateien. "
     "Wollen Sie an einen anderen Entwickler übergeben oder selbst weiterbauen — nichts steht im Weg.\n\n"
     "Ich halte keine Projekte als Pfand."),
    ("Und wenn es mir nicht gefällt?",
     "Den ersten Entwurf zeige ich in 2 Tagen. Passt die Richtung nicht — Anzahlung vollständig "
     "zurück, ohne Überredung und ohne „lassen Sie es uns nochmal versuchen“.\n\n"
     "Weiter geht es nur, wenn Sie mit der Richtung zufrieden sind."),
    ("Wie viele Korrekturen sind enthalten?",
     "Zwei Runden in jedem Paket. Eine Runde ist eine gesammelte Liste von Anmerkungen, kein endloses Hin und Her zu einem einzelnen Punkt. Eine Korrektur ändert etwas bereits Abgestimmtes; eine neue Funktion oder ein neuer Bereich ist eigene Arbeit — das sage ich sofort und nenne den Preis. Die Behebung meiner eigenen Fehler in der vereinbarten Funktionalität fällt unter die Gewährleistung und verbraucht keine Runde."),
    ("Arbeiten Sie mit meiner Branche?",
     "Ich habe für ein Massagestudio, für Fitness, eine Sportmarke, einen Personal Trainer und die "
     "Beauty-Branche gearbeitet.\n\nAber die Branche zählt weniger als die Aufgabe — schreiben Sie "
     "mir, wir klären es in 20 Minuten."),
    ("Und wenn Website oder Bot ausfallen?",
     "Die Gewährleistung läuft 14 Tage bei START, 30 bei TERMINE, 60 bei SMARTER EMPFANG. Einen Fehler in dem, was wir vereinbart haben, behebe ich kostenlos. Danach können Sie Wartung dazunehmen: Website 49 € im Monat, Bot oder KI ab 99 €, das ganze System ab 179 €. Oder Sie melden sich nach Bedarf."),
    ("Muss ich etwas zusätzlich kaufen?",
     "Domain — rund 12 € im Jahr, läuft auf Ihren Namen. Das Hosting der Website ist kostenlos. Der Bot braucht einen kleinen Server, die KI wird pro Anfrage an das Modell abgerechnet. Diese Kosten liegen am besten auf Ihren eigenen Konten, und ich weise sie vor Arbeitsbeginn einzeln im Angebot aus."),
    ("Ich bin nicht technisch. Schaffe ich das?",
     "Ja. Sie bekommen mehr als das Ergebnis: eine Anleitung mit Video dazu, wie Sie Texte ändern, "
     "Anfragen ansehen und eine Rundmail starten.\n\nBleibt etwas unklar — ein 30-Minuten-Gespräch "
     "ist im Projekt enthalten."),
    ("Sind Sie allein oder ein Team?",
     "Allein. Sie sprechen also direkt mit dem, der es baut, nicht mit einem Account Manager.\n\n"
     "Und deshalb nehme ich immer nur eine begrenzte Zahl von Projekten an — damit jedes zu Ende "
     "gebracht wird."),
    ("Wo sind Sie ansässig?",
     "Ich lebe in Bulgarien und arbeite remote mit Kunden in der Ukraine, in Polen und in der EU. "
     "Der Zeitunterschied beträgt bei den meisten eine Stunde oder weniger."),
]

TEXTS = {
    "greeting": (
        "<b>Bogdan</b> — ich baue Websites, Bots und Videos, die Kunden bringen.\n\n"
        "Hier können Sie Preise und Referenzen ansehen, ohne auf eine Antwort zu warten, "
        "und in einer Minute eine Anfrage stellen.\n\n"
        "Ich antworte am selben Tag."
    ),
    "guarantees": (
        "<b>Drei Versprechen, die ich halte</b>\n\n<b>1. Gefällt das Konzept nicht — Anzahlung zurück.</b>\nDen ersten Entwurf zeige ich in 2 Tagen. Passt die Richtung nicht — Geld vollständig zurück.\n\n<b>2. Den Termin nenne ich einmal.</b>\nIch verschiebe die Deadline nicht und tauche nicht ab.\n\n<b>3. Alles geht an Sie.</b>\nCode, Zugänge, Quelldateien, Anleitungen. Sie sind nicht an mich gebunden.\n\n<i>14 Tage bei START, 30 bei TERMINE, 60 bei SMARTER EMPFANG. Einen Fehler in dem, was wir vereinbart haben, behebe ich kostenlos — und das verbraucht keine Korrekturrunde.</i>"
    ),
    "prices_intro": (
        "Der Ab-Preis gilt für den Basisumfang. Genaues Angebot und Auftragsbeschreibung werden vor Arbeitsbeginn abgestimmt. 50 % Anzahlung."
    ),
    "lead_start": (
        "Vier kurze Fragen — unter einer Minute.\n"
        "Am Ende zeige ich Ihnen, was abgeschickt wird, und frage nach der Bestätigung."
    ),
    "lead_done": (
        "Ihre Anfrage ist da ✅\n\n"
        "Ich antworte am selben Tag — meist innerhalb weniger Stunden. "
        "Ist es dringend, schreiben Sie mir direkt, dann ziehe ich es vor."
    ),
}

UI = {
    "lang_name": "Deutsch",
    "menu_lead": "✍️ Anfrage stellen",
    "menu_services": "💼 Leistungen",
    "menu_prices": "💰 Preise",
    "menu_cases": "📁 Referenzen",
    "menu_faq": "❓ Fragen",
    "menu_guarantees": "🔒 Garantien",
    "menu_write": "💬 Direkt schreiben",
    "menu_site": "🌐 Website",
    "menu_lang": "🌐 Sprache · Language",
    "back_menu": "‹ Zum Menü",
    "back": "‹ Zurück",
    "cancel": "✕ Abbrechen",
    "skip": "Überspringen",

    "hello": "Hallo",
    "lang_pick": "Wählen Sie Ihre Sprache 👇",
    "lang_set": "Fertig — wir sprechen Deutsch",

    "services_title": "💼 <b>Vier Richtungen</b>",
    "services_sub": "Wählen Sie, was Ihrer Aufgabe am nächsten kommt — ich zeige Umfang und Preis.",
    "srv_lead": "✍️ Das will ich — Anfrage stellen",
    "srv_prices": "💰 Pakete und Preise",
    "srv_back": "‹ Leistungen",
    "from": "ab",

    "prices_title": "💰 <b>Preise, die man nicht erst erfragen muss</b>",
    "prices_currency": "Währung",
    "prices_show_in": "Anzeigen in",
    "prices_group_main": "🧩 Schlüsselfertige Projekte",
    "prices_group_video": "🎬 KI-Video im Monat",
    "prices_by_service": "💼 Preise nach Leistung",
    "prices_back": "‹ Preise",
    "pkg_take": "✍️ Dieses Paket nehmen",
    "group_main_title": "🧩 <b>Schlüsselfertige Projekte</b>",
    "group_main_sub": "Einmalige Arbeit, schlüsselfertig. Sie bekommen Code, Zugänge und Anleitung.",
    "group_video_title": "🎬 <b>KI-Video im Monat</b>",
    "group_video_sub": "Content, der von selbst läuft: von Ihnen braucht es nur ein Ja zu den Skripten.",

    "cases_title": "<b>Was bei Kunden bereits läuft</b>",
    "cases_sub": "Vier Projekte in vier Ländern. Aufgabe → was ich gemacht habe → was sich geändert hat.",
    "case_task": "Aufgabe",
    "case_done": "Lösung",
    "case_result": "Ergebnis",
    "cases_cta": "✍️ Das will ich auch",

    "faq_title": "❓ <b>Die häufigsten Fragen</b>",
    "faq_sub": "Wählen Sie Ihre:",
    "faq_back": "‹ Zu den Fragen",

    "step": "Schritt",
    "of": "von",
    "q_service": "Was soll gebaut werden?",
    "q_budget": "Welches Budget haben Sie eingeplant?",
    "q_budget_note": "Ich sage ehrlich, wenn die Aufgabe nicht hineinpasst — und was man weglassen kann.",
    "q_deadline": "Wann brauchen Sie das Ergebnis?",
    "q_comment": "Beschreiben Sie die Aufgabe in zwei Sätzen",
    "q_comment_note": "Was für ein Betrieb, wo Kunden gerade verloren gehen, ob es eine Website oder ein Profil gibt.",
    "q_contact": "Kontakt",
    "contact_where": "Wohin soll ich antworten?",
    "contact_nouser": "Sie haben keinen @username hinterlegt, deshalb brauche ich einen Kontakt.",
    "contact_how": "Schreiben Sie Telefon, @Name oder E-Mail — oder tippen Sie den Knopf unten.",
    "contact_tg": "✅ Schreiben Sie mir hier, auf Telegram",
    "confirm_title": "<b>Prüfen Sie, was abgeschickt wird:</b>",
    "f_task": "Aufgabe",
    "f_budget": "Budget",
    "f_deadline": "Zeitrahmen",
    "f_contact": "Kontakt",
    "f_comment": "Kommentar",
    "send": "📨 Absenden",
    "refill": "✏️ Neu ausfüllen",
    "sending": "Wird gesendet…",
    "cancelled": "Abgebrochen",
    "cooldown": "Eine Anfrage von Ihnen liegt bereits vor — ich sehe sie. Schreiben Sie mir direkt, wenn es eilt.",
    "text_please": "Bitte als Text senden — so geht nichts verloren.",
    "fallback": "Ich führe über Knöpfe — so geht nichts verloren.\n\n"
                "Wenn es einfacher ist, es zu schreiben, tippen Sie „Anfrage stellen“: "
                "dort gibt es einen Schritt, in dem Sie die Aufgabe frei beschreiben können.",
    "only_text": "Ich verstehe bisher nur Text und Knöpfe 🙂",

    "lead_services": [
        ("site", "🌐 Website / Landingpage"),
        ("bot", "🤖 Telegram-Bot"),
        ("auto", "⚙️ Automatisierung und KI-Agent"),
        ("video", "🎬 KI-Videos und Werbung"),
        ("all", "🧩 Alles zusammen / ein Paket"),
        ("unknown", "🤔 Weiß ich noch nicht — ich brauche Beratung"),
    ],
    "lead_budgets": [
        ("<400", "bis 400 €"),
        ("400-900", "400 – 900 €"),
        ("900-1800", "900 – 1800 €"),
        ("1800+", "über 1800 €"),
        ("ask", "Sagen Sie mir, was es kostet"),
    ],
    "lead_deadlines": [
        ("asap", "🔥 Dringend, diese Woche"),
        ("2-4w", "📅 Zwei bis vier Wochen"),
        ("later", "🗓 In einem Monat oder später"),
        ("looking", "👀 Ich schaue mich erst um"),
    ],
    "presets": {
        "site": "🌐 Website / Landingpage",
        "bot": "🤖 Telegram-Bot",
        "auto": "⚙️ Automatisierung und KI-Agent",
        "video": "🎬 KI-Videos und Werbung",
        "pkg_start": "🧩 Paket START",
        "pkg_business": "🧩 Paket BUSINESS",
        "pkg_system": "🧩 Paket SYSTEM",
        "pkg_try": "🎬 Video: TEST · 3 Videos",
        "pkg_work": "🎬 Video: ARBEIT · 8 Videos",
        "pkg_flow": "🎬 Video: FLOW · 15 Videos",
    },
    "cmd_start": "Von vorn beginnen",
    "cmd_menu": "Hauptmenü",
}
