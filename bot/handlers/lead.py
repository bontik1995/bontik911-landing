"""Заявка: пять шагов, подтверждение, отправка. Клиенту — на его языке, тебе — карточкой."""
import html
import time

from aiogram import F, Router
from aiogram.fsm.context import FSMContext
from aiogram.fsm.state import State, StatesGroup
from aiogram.types import CallbackQuery, Message

import db
import keyboards as kb
from config import LEAD_COOLDOWN_SEC, LEADS_CHAT_ID
from content import t, ui
from handlers.common import lang_of, menu_text
from utils import render, user_link

router = Router(name="lead")


class Lead(StatesGroup):
    service = State()
    budget = State()
    deadline = State()
    comment = State()
    contact = State()
    confirm = State()


def _q(lang: str, step: int, title: str) -> str:
    return f"<i>{ui(lang, 'step')} {step} {ui(lang, 'of')} 5</i>\n\n<b>{title}</b>"


async def _ask_service(cq: CallbackQuery, state: FSMContext, lang: str) -> None:
    await state.set_state(Lead.service)
    await render(cq, f"{t(lang, 'lead_start')}\n\n{_q(lang, 1, ui(lang, 'q_service'))}",
                 kb.lead_service(lang))


async def _ask_budget(cq: CallbackQuery, state: FSMContext, lang: str) -> None:
    await state.set_state(Lead.budget)
    await render(cq, f"{_q(lang, 2, ui(lang, 'q_budget'))}\n\n<i>{ui(lang, 'q_budget_note')}</i>",
                 kb.lead_budget(lang))


async def _ask_deadline(cq: CallbackQuery, state: FSMContext, lang: str) -> None:
    await state.set_state(Lead.deadline)
    await render(cq, _q(lang, 3, ui(lang, "q_deadline")), kb.lead_deadline(lang))


async def _ask_comment(cq: CallbackQuery, state: FSMContext, lang: str) -> None:
    await state.set_state(Lead.comment)
    await render(cq, f"{_q(lang, 4, ui(lang, 'q_comment'))}\n\n<i>{ui(lang, 'q_comment_note')}</i>",
                 kb.lead_comment(lang))


async def _ask_contact(event: Message | CallbackQuery, state: FSMContext, lang: str) -> None:
    await state.set_state(Lead.contact)
    has_username = bool(event.from_user.username)
    note = "" if has_username else f"\n<i>{ui(lang, 'contact_nouser')}</i>"
    await render(event,
                 f"{_q(lang, 5, ui(lang, 'q_contact'))}\n\n{ui(lang, 'contact_where')}{note}\n\n"
                 f"{ui(lang, 'contact_how')}",
                 kb.lead_contact(lang, has_username))


async def _show_confirm(event: Message | CallbackQuery, state: FSMContext, lang: str) -> None:
    data = await state.get_data()
    await state.set_state(Lead.confirm)
    text = (
        f"{ui(lang, 'confirm_title')}\n\n"
        f"• <b>{ui(lang, 'f_task')}:</b> {data.get('service_label', '—')}\n"
        f"• <b>{ui(lang, 'f_budget')}:</b> {data.get('budget_label', '—')}\n"
        f"• <b>{ui(lang, 'f_deadline')}:</b> {data.get('deadline_label', '—')}\n"
        f"• <b>{ui(lang, 'f_contact')}:</b> {html.escape(data.get('contact', '—'))}\n"
        f"• <b>{ui(lang, 'f_comment')}:</b> {html.escape(data.get('comment') or '—')}"
    )
    await render(event, text, kb.lead_confirm(lang))


# ───────────────────────── старт ─────────────────────────
@router.callback_query(F.data.startswith("lead:start"))
async def lead_start(cq: CallbackQuery, state: FSMContext) -> None:
    await cq.answer()
    await state.clear()
    lang = await lang_of(cq.from_user.id, cq.from_user.language_code)
    await state.update_data(lang=lang)

    parts = cq.data.split(":")
    preset = parts[2] if len(parts) > 2 else None
    presets = ui(lang, "presets")
    if preset and preset in presets:
        codes = dict(ui(lang, "lead_services"))
        await state.update_data(service=preset if preset in codes else "all",
                                service_label=presets[preset])
        await _ask_budget(cq, state, lang)
        return
    await _ask_service(cq, state, lang)


@router.callback_query(F.data == "lead:cancel")
async def lead_cancel(cq: CallbackQuery, state: FSMContext) -> None:
    lang = (await state.get_data()).get("lang") or \
        await lang_of(cq.from_user.id, cq.from_user.language_code)
    await cq.answer(ui(lang, "cancelled"))
    await state.clear()
    await render(cq, menu_text(lang), kb.main_menu(lang))


@router.callback_query(F.data.startswith("lead:back:"))
async def lead_back(cq: CallbackQuery, state: FSMContext) -> None:
    await cq.answer()
    lang = (await state.get_data()).get("lang") or \
        await lang_of(cq.from_user.id, cq.from_user.language_code)
    step = cq.data.rsplit(":", 1)[1]
    if step == "service":
        await _ask_service(cq, state, lang)
    elif step == "budget":
        await _ask_budget(cq, state, lang)
    elif step == "deadline":
        await _ask_deadline(cq, state, lang)
    elif step == "comment":
        await _ask_comment(cq, state, lang)


# ───────────────────────── шаги ─────────────────────────
@router.callback_query(Lead.service, F.data.startswith("ls:"))
async def pick_service(cq: CallbackQuery, state: FSMContext) -> None:
    await cq.answer()
    data = await state.get_data()
    lang = data.get("lang", "ru")
    code = cq.data.split(":", 1)[1]
    labels = dict(ui(lang, "lead_services"))
    if code not in labels:
        return
    await state.update_data(service=code, service_label=labels[code])
    await _ask_budget(cq, state, lang)


@router.callback_query(Lead.budget, F.data.startswith("lb:"))
async def pick_budget(cq: CallbackQuery, state: FSMContext) -> None:
    await cq.answer()
    data = await state.get_data()
    lang = data.get("lang", "ru")
    code = cq.data.split(":", 1)[1]
    labels = dict(ui(lang, "lead_budgets"))
    if code not in labels:
        return
    await state.update_data(budget=code, budget_label=labels[code])
    await _ask_deadline(cq, state, lang)


@router.callback_query(Lead.deadline, F.data.startswith("ld:"))
async def pick_deadline(cq: CallbackQuery, state: FSMContext) -> None:
    await cq.answer()
    data = await state.get_data()
    lang = data.get("lang", "ru")
    code = cq.data.split(":", 1)[1]
    labels = dict(ui(lang, "lead_deadlines"))
    if code not in labels:
        return
    await state.update_data(deadline=code, deadline_label=labels[code])
    await _ask_comment(cq, state, lang)


@router.callback_query(Lead.comment, F.data == "lc:skip")
async def skip_comment(cq: CallbackQuery, state: FSMContext) -> None:
    await cq.answer()
    lang = (await state.get_data()).get("lang", "ru")
    await state.update_data(comment="")
    await _ask_contact(cq, state, lang)


@router.message(Lead.comment, F.text)
async def got_comment(msg: Message, state: FSMContext) -> None:
    lang = (await state.get_data()).get("lang", "ru")
    await state.update_data(comment=msg.text[:1500])
    await _ask_contact(msg, state, lang)


@router.callback_query(Lead.contact, F.data == "lk:tg")
async def contact_tg(cq: CallbackQuery, state: FSMContext) -> None:
    await cq.answer()
    lang = (await state.get_data()).get("lang", "ru")
    await state.update_data(contact=f"@{cq.from_user.username}")
    await _show_confirm(cq, state, lang)


@router.message(Lead.contact, F.text)
async def got_contact(msg: Message, state: FSMContext) -> None:
    lang = (await state.get_data()).get("lang", "ru")
    await state.update_data(contact=msg.text.strip()[:120])
    await _show_confirm(msg, state, lang)


# ───────────────────────── отправка ─────────────────────────
@router.callback_query(Lead.confirm, F.data == "lead:send")
async def lead_send(cq: CallbackQuery, state: FSMContext) -> None:
    u = cq.from_user
    data = await state.get_data()
    lang = data.get("lang", "ru")

    since = int(time.time()) - await db.last_lead_time(u.id)
    if since < LEAD_COOLDOWN_SEC:
        await cq.answer(ui(lang, "cooldown"), show_alert=True)
        await state.clear()
        await render(cq, t(lang, "lead_done"), kb.lead_done(lang))
        return

    await cq.answer(ui(lang, "sending"))
    lead_id = await db.add_lead(
        tg_id=u.id, username=u.username, name=u.full_name,
        contact=data.get("contact"), service=data.get("service_label"),
        budget=data.get("budget_label"), deadline=data.get("deadline_label"),
        comment=data.get("comment") or None,
    )
    await state.clear()

    flag = {"uk": "🇺🇦", "ru": "🇷🇺", "en": "🇬🇧", "de": "🇩🇪"}.get(lang, "")
    card = (
        f"🔔 <b>Заявка #{lead_id}</b> · {flag} {lang.upper()}\n\n"
        f"👤 {user_link(u.id, u.username, u.full_name)}\n"
        f"📞 <b>Контакт:</b> {html.escape(data.get('contact', '—'))}\n\n"
        f"🎯 <b>Задача:</b> {data.get('service_label', '—')}\n"
        f"💰 <b>Бюджет:</b> {data.get('budget_label', '—')}\n"
        f"⏱ <b>Сроки:</b> {data.get('deadline_label', '—')}\n\n"
        f"💬 {html.escape(data.get('comment') or '—')}"
    )
    try:
        await cq.bot.send_message(LEADS_CHAT_ID, card,
                                  reply_markup=kb.lead_actions(lead_id, "new"))
    except Exception:
        pass      # заявка уже в базе — увидишь её в /admin

    await render(cq, t(lang, "lead_done"), kb.lead_done(lang))


@router.message(Lead.contact)
@router.message(Lead.comment)
async def wrong_type(msg: Message, state: FSMContext) -> None:
    lang = (await state.get_data()).get("lang", "ru")
    await msg.answer(ui(lang, "text_please"))
