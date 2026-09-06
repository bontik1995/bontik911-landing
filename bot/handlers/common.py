"""Старт, главное меню, выбор языка, статичные экраны."""
from aiogram import F, Router
from aiogram.filters import CommandObject, CommandStart
from aiogram.types import CallbackQuery, InlineKeyboardButton, Message

import db
import keyboards as kb
from content import L, LANGS, norm_lang, t, ui
from utils import render

router = Router(name="common")


async def lang_of(user_id: int, fallback: str | None = None) -> str:
    """Язык человека: выбранный им или определённый по Telegram при первом входе."""
    saved = await db.get_lang(user_id)
    return saved or norm_lang(fallback)


def menu_text(lang: str, name: str | None = None) -> str:
    hello = f"{ui(lang, 'hello')}, {name}!\n\n" if name else ""
    return hello + t(lang, "greeting")


@router.message(CommandStart())
async def cmd_start(msg: Message, command: CommandObject) -> None:
    u = msg.from_user
    source = (command.args or "").strip()[:40] or None
    lang = await lang_of(u.id, u.language_code)
    await db.touch_user(u.id, u.username, u.first_name, source, lang)
    await msg.answer(menu_text(lang, u.first_name), reply_markup=kb.main_menu(lang))


@router.message(F.text == "/menu")
async def cmd_menu(msg: Message) -> None:
    lang = await lang_of(msg.from_user.id, msg.from_user.language_code)
    await msg.answer(menu_text(lang), reply_markup=kb.main_menu(lang))


@router.callback_query(F.data == "nav:home")
async def go_home(cq: CallbackQuery) -> None:
    await cq.answer()
    lang = await lang_of(cq.from_user.id, cq.from_user.language_code)
    await render(cq, menu_text(lang), kb.main_menu(lang))


# ───────────────────────── язык ─────────────────────────
@router.callback_query(F.data == "lang:pick")
async def pick_lang(cq: CallbackQuery) -> None:
    await cq.answer()
    lang = await lang_of(cq.from_user.id, cq.from_user.language_code)
    await render(cq, ui(lang, "lang_pick"), kb.lang_picker(lang))


@router.callback_query(F.data.startswith("lang:set:"))
async def set_lang(cq: CallbackQuery) -> None:
    code = cq.data.rsplit(":", 1)[1]
    if code not in LANGS:
        await cq.answer()
        return
    await db.set_lang(cq.from_user.id, code)
    await cq.answer(ui(code, "lang_set"))
    await render(cq, menu_text(code), kb.main_menu(code))


# ───────────────────────── экраны ─────────────────────────
@router.callback_query(F.data == "nav:guarantees")
async def show_guarantees(cq: CallbackQuery) -> None:
    await cq.answer()
    lang = await lang_of(cq.from_user.id, cq.from_user.language_code)
    await render(cq, t(lang, "guarantees"), kb.back_home(lang))


@router.callback_query(F.data == "nav:cases")
async def show_cases(cq: CallbackQuery) -> None:
    await cq.answer()
    lang = await lang_of(cq.from_user.id, cq.from_user.language_code)
    blocks = [ui(lang, "cases_title"), f"<i>{ui(lang, 'cases_sub')}</i>"]
    for c in L(lang).CASES:
        blocks.append(
            f"\n<b>{c['title']}</b>\n<i>{c['geo']}</i>\n"
            f"• <b>{ui(lang, 'case_task')}.</b> {c['task']}\n"
            f"• <b>{ui(lang, 'case_done')}.</b> {c['done']}\n"
            f"• <b>{ui(lang, 'case_result')}.</b> {c['result']}"
        )
    await render(cq, "\n".join(blocks), kb.back_home(lang, [
        [InlineKeyboardButton(text=ui(lang, "cases_cta"), callback_data="lead:start")]]))
