/**
 * Приём заявки с лендинга и отправка её в Telegram.
 * Токен живёт в переменных окружения Vercel и в браузер не попадает.
 */

const LIMITS = { task: 2000, contact: 200, when: 120, lang: 5, page: 200, source: 40 };

function clean(v, max) {
  return String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, max);
}

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "method_not_allowed" });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.LEADS_CHAT_ID;
  if (!token || !chat) {
    console.error("lead: не заданы TELEGRAM_BOT_TOKEN / LEADS_CHAT_ID");
    return res.status(500).json({ ok: false, error: "not_configured" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  /* ловушка для ботов: поле спрятано от людей, заполняют только скрипты */
  if (clean(body.website, 100)) return res.status(200).json({ ok: true });

  const task = clean(body.task, LIMITS.task);
  const contact = clean(body.contact, LIMITS.contact);
  const when = clean(body.when, LIMITS.when);
  const lang = clean(body.lang, LIMITS.lang) || "ru";
  const page = clean(body.page, LIMITS.page);
  /* метка поста: та же, что уезжает в бота через /start */
  const rawSource = clean(body.source, LIMITS.source)
    .replace(/[^A-Za-z0-9_-]/g, "").replace(/^[-_]+|[-_]+$/g, "");
  const source = /[A-Za-z0-9]/.test(rawSource) ? rawSource : "site";

  if (task.length < 10) return res.status(400).json({ ok: false, error: "task_too_short" });
  if (contact.length < 3) return res.status(400).json({ ok: false, error: "contact_required" });

  const text =
    "🌐 <b>Заявка с сайта</b>\n\n" +
    "<b>Задача:</b>\n" + esc(task) + "\n\n" +
    "<b>Связь:</b> " + esc(contact) + "\n" +
    (when ? "<b>Когда нужно:</b> " + esc(when) + "\n" : "") +
    "<b>Язык страницы:</b> " + esc(lang) + "\n" +
    "<b>Метка:</b> " + esc(source) +
    (page ? "\n<b>Страница:</b> " + esc(page) : "");

  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text, parse_mode: "HTML", disable_web_page_preview: true })
    });
    const data = await r.json();
    if (!data.ok) {
      console.error("lead: telegram отказал", data.description);
      return res.status(502).json({ ok: false, error: "telegram_failed" });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error("lead: сеть", e && e.message);
    return res.status(502).json({ ok: false, error: "network" });
  }
};
