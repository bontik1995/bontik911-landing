"""Услуги, пакеты, цены и переключатель валюты."""
from aiogram import F, Router
from aiogram.types import CallbackQuery

import db
import keyboards as kb
from content import L, money, t, ui
from handlers.common import lang_of
from utils import render

router = Router(name="catalog")


async def _ctx(cq: CallbackQuery) -> tuple[str, str]:
    lang = await lang_of(cq.from_user.id, cq.from_user.language_code)
    return lang, await db.get_currency(cq.from_user.id)


def _prices_head(lang: str, cur: str) -> str:
    return (f"{ui(lang, 'prices_title')}\n\n{t(lang, 'prices_intro')}\n\n"
            f"{ui(lang, 'prices_currency')}: <b>{cur}</b>")


@router.callback_query(F.data == "srv:list")
async def services(cq: CallbackQuery) -> None:
    await cq.answer()
    lang, cur = await _ctx(cq)
    await render(cq, f"{ui(lang, 'services_title')}\n\n{ui(lang, 'services_sub')}",
                 kb.services_list(lang, cur))


@router.callback_query(F.data.startswith("srv:"))
async def service_card(cq: CallbackQuery) -> None:
    key = cq.data.split(":", 1)[1]
    lang, cur = await _ctx(cq)
    services_map = L(lang).SERVICES
    if key not in services_map:
        await cq.answer()
        return
    await cq.answer()
    s = services_map[key]
    points = "\n".join(f"• {p}" for p in s["points"])
    text = (f"{s['emoji']} <b>{s['title']}</b>\n\n{s['lead']}\n\n{points}\n\n"
            f"<b>{ui(lang, 'from')} {money(s['price'], cur)}</b> · <i>{s['term']}</i>\n\n"
            f"<i>{s['limits']}</i>")
    await render(cq, text, kb.service_card(lang, key))


@router.callback_query(F.data == "pkg:list")
async def prices_root(cq: CallbackQuery) -> None:
    await cq.answer()
    lang, cur = await _ctx(cq)
    await render(cq, _prices_head(lang, cur), kb.prices_root(lang, cur))


@router.callback_query(F.data.startswith("cur:"))
async def switch_currency(cq: CallbackQuery) -> None:
    cur = cq.data.split(":", 1)[1]
    if cur not in ("EUR", "USD"):
        await cq.answer()
        return
    await db.set_currency(cq.from_user.id, cur)
    await cq.answer(cur)
    lang = await lang_of(cq.from_user.id, cq.from_user.language_code)
    await render(cq, _prices_head(lang, cur), kb.prices_root(lang, cur))


@router.callback_query(F.data.startswith("pkg:group:"))
async def package_group(cq: CallbackQuery) -> None:
    group = cq.data.rsplit(":", 1)[1]
    if group not in ("main", "video"):
        await cq.answer()
        return
    await cq.answer()
    lang, cur = await _ctx(cq)
    title = ui(lang, f"group_{group}_title")
    sub = ui(lang, f"group_{group}_sub")
    await render(cq, f"{title}\n\n{sub}", kb.package_group(lang, group, cur))


@router.callback_query(F.data.startswith("pkg:"))
async def package_card(cq: CallbackQuery) -> None:
    parts = cq.data.split(":")
    if len(parts) != 3 or parts[1] not in ("main", "video"):
        await cq.answer()
        return
    _, group, pkg_id = parts
    lang, cur = await _ctx(cq)
    items = L(lang).PACKAGES if group == "main" else L(lang).VIDEO_PACKAGES
    pkg = next((p for p in items if p["id"] == pkg_id), None)
    if not pkg:
        await cq.answer()
        return
    await cq.answer()

    lines = [f"<b>{pkg['title']}</b>"]
    if pkg["badge"]:
        lines.append(f"<i>— {pkg['badge']} —</i>")
    prefix = f"{ui(lang, 'from')} " if group == "main" else ""
    lines += ["", pkg["lead"], "",
              f"<b>{prefix}{money(pkg['price'], cur)}</b> · <i>{pkg['term']}</i>", "",
              *[f"✓ {x}" for x in pkg["yes"]]]
    if pkg["no"]:
        lines += ["", *[f"✕ {x}" for x in pkg["no"]]]
    await render(cq, "\n".join(lines), kb.package_card(lang, group, pkg_id))
