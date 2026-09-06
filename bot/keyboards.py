"""Клавиатуры. Каждая принимает язык — подписи берутся из locales/."""
from aiogram.types import InlineKeyboardButton as B
from aiogram.types import InlineKeyboardMarkup as KB

from config import SITE_URL, TG_PERSONAL
from content import LANG_LABELS, LANGS, L, money, ui


def main_menu(lang: str) -> KB:
    rows = [
        [B(text=ui(lang, "menu_lead"), callback_data="lead:start")],
        [B(text=ui(lang, "menu_services"), callback_data="srv:list"),
         B(text=ui(lang, "menu_prices"), callback_data="pkg:list")],
        [B(text=ui(lang, "menu_cases"), callback_data="nav:cases"),
         B(text=ui(lang, "menu_faq"), callback_data="faq:list")],
        [B(text=ui(lang, "menu_guarantees"), callback_data="nav:guarantees")],
        [B(text=ui(lang, "menu_write"), url=TG_PERSONAL)],
    ]
    if SITE_URL:
        rows.append([B(text=ui(lang, "menu_site"), url=f"{SITE_URL}?lang={lang}")])
    rows.append([B(text=ui(lang, "menu_lang"), callback_data="lang:pick")])
    return KB(inline_keyboard=rows)


def lang_picker(current: str) -> KB:
    rows = [[B(text=("● " if code == current else "") + LANG_LABELS[code],
               callback_data=f"lang:set:{code}")] for code in LANGS]
    rows.append([B(text=ui(current, "back_menu"), callback_data="nav:home")])
    return KB(inline_keyboard=rows)


def back_home(lang: str, extra: list[list[B]] | None = None) -> KB:
    rows = list(extra or [])
    rows.append([B(text=ui(lang, "back_menu"), callback_data="nav:home")])
    return KB(inline_keyboard=rows)


# ───────────────────────── услуги ─────────────────────────
def services_list(lang: str, cur: str) -> KB:
    rows = [
        [B(text=f"{s['emoji']} {s['title']} — {ui(lang, 'from')} {money(s['price'], cur)}",
           callback_data=f"srv:{key}")]
        for key, s in L(lang).SERVICES.items()
    ]
    rows.append([B(text=ui(lang, "back_menu"), callback_data="nav:home")])
    return KB(inline_keyboard=rows)


def service_card(lang: str, key: str) -> KB:
    return KB(inline_keyboard=[
        [B(text=ui(lang, "srv_lead"), callback_data=f"lead:start:{key}")],
        [B(text=ui(lang, "srv_prices"), callback_data="pkg:list"),
         B(text=ui(lang, "srv_back"), callback_data="srv:list")],
        [B(text=ui(lang, "back_menu"), callback_data="nav:home")],
    ])


# ───────────────────────── цены ─────────────────────────
def prices_root(lang: str, cur: str) -> KB:
    other = "USD" if cur == "EUR" else "EUR"
    sign = "$" if other == "USD" else "€"
    return KB(inline_keyboard=[
        [B(text=ui(lang, "prices_group_main"), callback_data="pkg:group:main")],
        [B(text=ui(lang, "prices_group_video"), callback_data="pkg:group:video")],
        [B(text=ui(lang, "prices_by_service"), callback_data="srv:list")],
        [B(text=f"{ui(lang, 'prices_show_in')} {sign} {other}", callback_data=f"cur:{other}")],
        [B(text=ui(lang, "back_menu"), callback_data="nav:home")],
    ])


def package_group(lang: str, group: str, cur: str) -> KB:
    items = L(lang).PACKAGES if group == "main" else L(lang).VIDEO_PACKAGES
    prefix = f"{ui(lang, 'from')} " if group == "main" else ""
    rows = [
        [B(text=f"{p['title']} — {prefix}{money(p['price'], cur)}",
           callback_data=f"pkg:{group}:{p['id']}")]
        for p in items
    ]
    rows.append([B(text=ui(lang, "prices_back"), callback_data="pkg:list")])
    rows.append([B(text=ui(lang, "back_menu"), callback_data="nav:home")])
    return KB(inline_keyboard=rows)


def package_card(lang: str, group: str, pkg_id: str) -> KB:
    return KB(inline_keyboard=[
        [B(text=ui(lang, "pkg_take"), callback_data=f"lead:start:pkg_{pkg_id}")],
        [B(text=ui(lang, "back"), callback_data=f"pkg:group:{group}"),
         B(text=ui(lang, "back_menu"), callback_data="nav:home")],
    ])


# ───────────────────────── FAQ ─────────────────────────
def faq_list(lang: str) -> KB:
    rows = [[B(text=q, callback_data=f"faq:{i}")]
            for i, (q, _) in enumerate(L(lang).FAQ)]
    rows.append([B(text=ui(lang, "back_menu"), callback_data="nav:home")])
    return KB(inline_keyboard=rows)


def faq_answer(lang: str) -> KB:
    return KB(inline_keyboard=[
        [B(text=ui(lang, "menu_lead"), callback_data="lead:start")],
        [B(text=ui(lang, "faq_back"), callback_data="faq:list"),
         B(text=ui(lang, "back_menu"), callback_data="nav:home")],
    ])


# ───────────────────────── заявка ─────────────────────────
def _rows(items, prefix: str) -> list[list[B]]:
    return [[B(text=label, callback_data=f"{prefix}:{code}")] for code, label in items]


def lead_service(lang: str) -> KB:
    return KB(inline_keyboard=_rows(ui(lang, "lead_services"), "ls") +
              [[B(text=ui(lang, "cancel"), callback_data="lead:cancel")]])


def lead_budget(lang: str) -> KB:
    return KB(inline_keyboard=_rows(ui(lang, "lead_budgets"), "lb") +
              [[B(text=ui(lang, "back"), callback_data="lead:back:service"),
                B(text=ui(lang, "cancel"), callback_data="lead:cancel")]])


def lead_deadline(lang: str) -> KB:
    return KB(inline_keyboard=_rows(ui(lang, "lead_deadlines"), "ld") +
              [[B(text=ui(lang, "back"), callback_data="lead:back:budget"),
                B(text=ui(lang, "cancel"), callback_data="lead:cancel")]])


def lead_comment(lang: str) -> KB:
    return KB(inline_keyboard=[
        [B(text=ui(lang, "skip"), callback_data="lc:skip")],
        [B(text=ui(lang, "back"), callback_data="lead:back:deadline"),
         B(text=ui(lang, "cancel"), callback_data="lead:cancel")],
    ])


def lead_contact(lang: str, has_username: bool) -> KB:
    rows = []
    if has_username:
        rows.append([B(text=ui(lang, "contact_tg"), callback_data="lk:tg")])
    rows.append([B(text=ui(lang, "back"), callback_data="lead:back:comment"),
                 B(text=ui(lang, "cancel"), callback_data="lead:cancel")])
    return KB(inline_keyboard=rows)


def lead_confirm(lang: str) -> KB:
    return KB(inline_keyboard=[
        [B(text=ui(lang, "send"), callback_data="lead:send")],
        [B(text=ui(lang, "refill"), callback_data="lead:start"),
         B(text=ui(lang, "cancel"), callback_data="lead:cancel")],
    ])


def lead_done(lang: str) -> KB:
    return KB(inline_keyboard=[
        [B(text=ui(lang, "menu_write"), url=TG_PERSONAL)],
        [B(text=ui(lang, "back_menu"), callback_data="nav:home")],
    ])


# ───────────────────── админка (всегда по-русски) ─────────────────────
def admin_menu() -> KB:
    return KB(inline_keyboard=[
        [B(text="📥 Заявки", callback_data="adm:leads:0")],
        [B(text="📊 Статистика", callback_data="adm:stats")],
        [B(text="📢 Рассылка", callback_data="adm:cast")],
        [B(text="✏️ Тексты", callback_data="adm:texts")],
    ])


def admin_back() -> KB:
    return KB(inline_keyboard=[[B(text="‹ Админка", callback_data="adm:home")]])


def admin_leads_nav(offset: int, total: int, ids: list[int], page: int = 5) -> KB:
    rows = []
    if ids:
        rows.append([B(text=f"#{i}", callback_data=f"adm:lead:{i}") for i in ids])
    nav = []
    if offset > 0:
        nav.append(B(text="‹ Новее", callback_data=f"adm:leads:{max(0, offset - page)}"))
    if offset + page < total:
        nav.append(B(text="Старее ›", callback_data=f"adm:leads:{offset + page}"))
    if nav:
        rows.append(nav)
    rows.append([B(text="‹ Админка", callback_data="adm:home")])
    return KB(inline_keyboard=rows)


def lead_actions(lead_id: int, status: str, with_back: bool = False) -> KB:
    row = []
    if status != "in_work":
        row.append(B(text="▶️ В работу", callback_data=f"adm:st:{lead_id}:in_work"))
    if status != "done":
        row.append(B(text="✅ Закрыть", callback_data=f"adm:st:{lead_id}:done"))
    rows = [row] if row else []
    if with_back:
        rows.append([B(text="‹ К заявкам", callback_data="adm:leads:0")])
    return KB(inline_keyboard=rows)


def cast_confirm() -> KB:
    return KB(inline_keyboard=[
        [B(text="📢 Отправить всем", callback_data="adm:cast:go")],
        [B(text="✕ Отмена", callback_data="adm:home")],
    ])


def admin_langs(key: str) -> KB:
    """Выбор языка при правке текста."""
    rows = [[B(text=LANG_LABELS[code], callback_data=f"adm:txt:{code}:{key}")]
            for code in LANGS]
    rows.append([B(text="‹ К списку", callback_data="adm:texts")])
    return KB(inline_keyboard=rows)


def texts_list(keys: list[tuple[str, str, int]]) -> KB:
    rows = [[B(text=(f"✏️{n} " if n else "") + title, callback_data=f"adm:txtk:{key}")]
            for key, title, n in keys]
    rows.append([B(text="‹ Админка", callback_data="adm:home")])
    return KB(inline_keyboard=rows)


def cancel_to_texts() -> KB:
    return KB(inline_keyboard=[[B(text="✕ Отмена", callback_data="adm:texts")]])


def text_edit(lang: str, key: str, edited: bool) -> KB:
    rows = [[B(text="✏️ Изменить", callback_data=f"adm:txted:{lang}:{key}")]]
    if edited:
        rows.append([B(text="↩️ Вернуть исходный", callback_data=f"adm:txtrst:{lang}:{key}")])
    rows.append([B(text="‹ К языкам", callback_data=f"adm:txtk:{key}"),
                 B(text="‹ К списку", callback_data="adm:texts")])
    return KB(inline_keyboard=rows)
