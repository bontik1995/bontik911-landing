"""Админка: заявки, статистика, рассылка, правка текстов. Только для ADMIN_IDS."""
import asyncio
import html
import time

from aiogram import Bot, F, Router
from aiogram.exceptions import TelegramForbiddenError, TelegramRetryAfter
from aiogram.filters import Command
from aiogram.fsm.context import FSMContext
from aiogram.fsm.state import State, StatesGroup
from aiogram.types import CallbackQuery, Message

import db
import keyboards as kb
from config import ADMIN_IDS, BROADCAST_RATE
from content import (LANG_LABELS, LANGS, TEXT_TITLES, drop_override, is_edited,
                     set_override, t)
from utils import render, user_link

router = Router(name="admin")

PAGE = 5
STATUS_LABEL = {"new": "🆕 новая", "in_work": "▶️ в работе", "done": "✅ закрыта"}


class Admin(StatesGroup):
    cast_text = State()
    edit_text = State()


# фильтр на весь роутер: чужие сюда не попадают вовсе
router.message.filter(F.from_user.id.in_(ADMIN_IDS))
router.callback_query.filter(F.from_user.id.in_(ADMIN_IDS))


def _fmt_lead(lead: db.Lead) -> str:
    when = time.strftime("%d.%m %H:%M", time.localtime(lead.created_at))
    return (
        f"<b>#{lead.id}</b> · {STATUS_LABEL.get(lead.status, lead.status)} · <i>{when}</i>\n"
        f"👤 {user_link(lead.tg_id, lead.username, lead.name)} · "
        f"📞 {html.escape(lead.contact or '—')}\n"
        f"🎯 {lead.service or '—'} · 💰 {lead.budget or '—'} · ⏱ {lead.deadline or '—'}\n"
        f"💬 {html.escape(lead.comment or '—')}"
    )


@router.message(Command("admin"))
async def admin_home(msg: Message, state: FSMContext) -> None:
    await state.clear()
    await msg.answer("⚙️ <b>Админка</b>", reply_markup=kb.admin_menu())


@router.callback_query(F.data == "adm:home")
async def admin_home_cb(cq: CallbackQuery, state: FSMContext) -> None:
    await cq.answer()
    await state.clear()
    await render(cq, "⚙️ <b>Админка</b>", kb.admin_menu())


# ───────────────────────── заявки ─────────────────────────
@router.callback_query(F.data.startswith("adm:leads:"))
async def show_leads(cq: CallbackQuery) -> None:
    await cq.answer()
    offset = int(cq.data.rsplit(":", 1)[1])
    total = await db.count_leads()
    if not total:
        await render(cq, "📥 Заявок пока нет.", kb.admin_back())
        return
    leads = await db.get_leads(PAGE, offset)
    head = f"📥 <b>Заявки</b> — {offset + 1}–{offset + len(leads)} из {total}\n"
    body = "\n\n".join(_fmt_lead(x) for x in leads)
    hint = "\n\n<i>Нажми номер заявки, чтобы поменять статус.</i>"
    ids = [x.id for x in leads]
    await render(cq, head + "\n" + body + hint,
                 kb.admin_leads_nav(offset, total, ids, PAGE))


@router.callback_query(F.data.startswith("adm:lead:"))
async def open_lead(cq: CallbackQuery) -> None:
    await cq.answer()
    lead = await db.get_lead(int(cq.data.rsplit(":", 1)[1]))
    if not lead:
        await render(cq, "Заявка не найдена.", kb.admin_back())
        return
    await render(cq, _fmt_lead(lead), kb.lead_actions(lead.id, lead.status, with_back=True))


@router.callback_query(F.data.startswith("adm:st:"))
async def change_status(cq: CallbackQuery) -> None:
    _, _, raw_id, status = cq.data.split(":")
    lead_id = int(raw_id)
    await db.set_lead_status(lead_id, status)
    await cq.answer("Готово")
    lead = await db.get_lead(lead_id)
    if lead:
        with_back = "К заявкам" in str(cq.message.reply_markup)
        try:
            await cq.message.edit_text(
                _fmt_lead(lead), reply_markup=kb.lead_actions(lead_id, status, with_back))
        except Exception:
            pass


# ──────────────────────── статистика ────────────────────────
@router.callback_query(F.data == "adm:stats")
async def show_stats(cq: CallbackQuery) -> None:
    await cq.answer()
    s = await db.stats()
    lines = [
        "📊 <b>Статистика</b>\n",
        f"👥 Подписчиков: <b>{s['users']}</b> (активных {s['active']}, "
        f"+{s['users_week']} за неделю)",
        f"📥 Заявок всего: <b>{s['leads']}</b> (за неделю {s['leads_week']}, "
        f"новых {s['new']})",
    ]
    if s["by_service"]:
        lines.append("\n<b>По задачам:</b>")
        lines += [f"• {name or '—'} — {c}" for name, c in s["by_service"]]
    if s.get("by_lang"):
        lines.append("\n<b>По языкам:</b>")
        lines += [f"• {LANG_LABELS.get(name, name)} — {c}" for name, c in s["by_lang"]]
    if s["by_source"]:
        lines.append("\n<b>Откуда пришли</b> <i>(метки в ссылке /start)</i><b>:</b>")
        lines += [f"• {name} — {c}" for name, c in s["by_source"]]
    await render(cq, "\n".join(lines), kb.admin_back())


# ───────────────────────── рассылка ─────────────────────────
@router.callback_query(F.data == "adm:cast")
async def cast_ask(cq: CallbackQuery, state: FSMContext) -> None:
    await cq.answer()
    await state.set_state(Admin.cast_text)
    count = len(await db.all_active_ids())
    await render(cq, f"📢 <b>Рассылка</b>\n\nПришли сообщение — покажу превью "
                     f"перед отправкой.\nПолучателей сейчас: <b>{count}</b>.\n\n"
                     f"<i>Можно с разметкой: жирный, курсив, ссылки.</i>",
                 kb.admin_back())


@router.message(Admin.cast_text, F.text)
async def cast_preview(msg: Message, state: FSMContext) -> None:
    await state.update_data(cast=msg.html_text)
    count = len(await db.all_active_ids())
    await msg.answer("<b>Так это увидят люди:</b>")
    await msg.answer(msg.html_text, disable_web_page_preview=True)
    await msg.answer(f"Отправить <b>{count}</b> получателям?", reply_markup=kb.cast_confirm())


@router.callback_query(Admin.cast_text, F.data == "adm:cast:go")
async def cast_send(cq: CallbackQuery, state: FSMContext, bot: Bot) -> None:
    await cq.answer("Поехали")
    data = await state.get_data()
    text = data.get("cast", "")
    await state.clear()
    if not text:
        await render(cq, "Нечего отправлять.", kb.admin_menu())
        return

    ids = await db.all_active_ids()
    status = await cq.message.answer(f"📢 Отправляю… 0 / {len(ids)}")
    sent = failed = 0
    delay = 1 / BROADCAST_RATE

    for i, uid in enumerate(ids, 1):
        try:
            await bot.send_message(uid, text, disable_web_page_preview=True)
            sent += 1
        except TelegramRetryAfter as e:
            await asyncio.sleep(e.retry_after)
            try:
                await bot.send_message(uid, text, disable_web_page_preview=True)
                sent += 1
            except Exception:
                failed += 1
        except TelegramForbiddenError:
            await db.mark_blocked(uid)     # человек заблокировал бота — больше не пишем
            failed += 1
        except Exception:
            failed += 1
        if i % 25 == 0:
            try:
                await status.edit_text(f"📢 Отправляю… {i} / {len(ids)}")
            except Exception:
                pass
        await asyncio.sleep(delay)

    await status.edit_text(
        f"📢 <b>Рассылка готова</b>\n\nДоставлено: <b>{sent}</b>\n"
        f"Не дошло: <b>{failed}</b> <i>(заблокировали бота — они помечены и "
        f"в следующую рассылку не попадут)</i>",
        reply_markup=kb.admin_menu(),
    )


# ──────────────────── тексты и цены ────────────────────
@router.callback_query(F.data == "adm:texts")
async def texts_list(cq: CallbackQuery, state: FSMContext) -> None:
    await cq.answer()
    await state.clear()
    keys = [(k, title, sum(is_edited(L, k) for L in LANGS))
            for k, title in TEXT_TITLES.items()]
    await render(cq, "✏️ <b>Тексты бота</b>\n\nВыбери текст, потом язык. "
                     "Правка применяется сразу и живёт отдельно для каждого языка.\n\n"
                     "<i>Цены, услуги, пакеты, кейсы и вопросы правятся в файлах "
                     "locales/ru.py, uk.py, en.py, de.py — структура у всех одинаковая.</i>",
                 kb.texts_list(keys))


@router.callback_query(F.data.startswith("adm:txtk:"))
async def pick_text_lang(cq: CallbackQuery) -> None:
    key = cq.data.rsplit(":", 1)[1]
    if key not in TEXT_TITLES:
        await cq.answer()
        return
    await cq.answer()
    await render(cq, f"<b>{TEXT_TITLES[key]}</b>\n\nНа каком языке правим?",
                 kb.admin_langs(key))


@router.callback_query(F.data.startswith("adm:txted:"))
async def text_edit_ask(cq: CallbackQuery, state: FSMContext) -> None:
    _, _, lang, key = cq.data.split(":")
    if key not in TEXT_TITLES or lang not in LANGS:
        await cq.answer()
        return
    await cq.answer()
    await state.set_state(Admin.edit_text)
    await state.update_data(edit_key=key, edit_lang=lang)
    await render(cq, f"Пришли новый текст: <b>{TEXT_TITLES[key]}</b> — "
                     f"{LANG_LABELS[lang]}.\n\n"
                     f"<i>Разметка работает: жирный, курсив, ссылки.</i>",
                 kb.cancel_to_texts())


@router.message(Admin.edit_text, F.text)
async def text_edit_save(msg: Message, state: FSMContext) -> None:
    data = await state.get_data()
    key, lang = data.get("edit_key"), data.get("edit_lang")
    await state.clear()
    if key not in TEXT_TITLES or lang not in LANGS:
        await msg.answer("Не понял, какой текст менять.", reply_markup=kb.admin_menu())
        return
    set_override(lang, key, msg.html_text)
    await db.set_setting(f"text:{lang}:{key}", msg.html_text)
    await msg.answer(f"✅ «{TEXT_TITLES[key]}» ({LANG_LABELS[lang]}) обновлён:")
    await msg.answer(t(lang, key), reply_markup=kb.text_edit(lang, key, True))


@router.callback_query(F.data.startswith("adm:txtrst:"))
async def text_reset(cq: CallbackQuery) -> None:
    _, _, lang, key = cq.data.split(":")
    if key not in TEXT_TITLES or lang not in LANGS:
        await cq.answer()
        return
    drop_override(lang, key)
    await db.del_setting(f"text:{lang}:{key}")
    await cq.answer("Вернул исходный")
    await render(cq, f"<b>{TEXT_TITLES[key]}</b> · {LANG_LABELS[lang]}\n\n{t(lang, key)}",
                 kb.text_edit(lang, key, False))


@router.callback_query(F.data.startswith("adm:txt:"))
async def text_show(cq: CallbackQuery) -> None:
    _, _, lang, key = cq.data.split(":")
    if key not in TEXT_TITLES or lang not in LANGS:
        await cq.answer()
        return
    await cq.answer()
    await render(cq, f"<b>{TEXT_TITLES[key]}</b> · {LANG_LABELS[lang]}\n\n{t(lang, key)}",
                 kb.text_edit(lang, key, is_edited(lang, key)))
