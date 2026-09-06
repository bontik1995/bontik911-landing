"""Частые вопросы."""
from aiogram import F, Router
from aiogram.types import CallbackQuery

import keyboards as kb
from content import L, ui
from handlers.common import lang_of
from utils import render

router = Router(name="faq")


@router.callback_query(F.data == "faq:list")
async def faq_list(cq: CallbackQuery) -> None:
    await cq.answer()
    lang = await lang_of(cq.from_user.id, cq.from_user.language_code)
    await render(cq, f"{ui(lang, 'faq_title')}\n\n{ui(lang, 'faq_sub')}", kb.faq_list(lang))


@router.callback_query(F.data.startswith("faq:"))
async def faq_answer(cq: CallbackQuery) -> None:
    raw = cq.data.split(":", 1)[1]
    lang = await lang_of(cq.from_user.id, cq.from_user.language_code)
    faq = L(lang).FAQ
    if not raw.isdigit() or int(raw) >= len(faq):
        await cq.answer()
        return
    await cq.answer()
    question, answer = faq[int(raw)]
    await render(cq, f"<b>{question}</b>\n\n{answer}", kb.faq_answer(lang))
