"""
Доступ к текстам на четырёх языках.

Сами тексты лежат в locales/ — по файлу на язык (ru, uk, en, de).
Правишь цены или формулировки — правишь тот файл, структура везде одинаковая.

Тексты из TEXTS можно менять прямо в боте: /admin → «Тексты». Правка
запоминается отдельно для каждого языка и переживает перезапуск.
"""
from locales import LOCALES

LANGS = ["uk", "ru", "en", "de"]
DEFAULT_LANG = "ru"

# подписи языков для кнопок выбора
LANG_LABELS = {"uk": "🇺🇦 Українська", "ru": "🇷🇺 Русский",
               "en": "🇬🇧 English", "de": "🇩🇪 Deutsch"}

# человеческие названия редактируемых текстов (админка — всегда по-русски)
TEXT_TITLES = {
    "greeting": "Приветствие /start",
    "guarantees": "Гарантии",
    "prices_intro": "Вступление к ценам",
    "lead_start": "Начало заявки",
    "lead_done": "Спасибо после заявки",
}

CURRENCIES = {"EUR": ("€", 0), "USD": ("$", 1)}


def money(pair: tuple[int, int], cur: str = "EUR") -> str:
    sign, idx = CURRENCIES[cur]
    return f"{pair[idx]} {sign}"


def norm_lang(code: str | None) -> str:
    """Код языка Telegram («uk», «ru-RU», «de-AT») → один из наших четырёх."""
    if not code:
        return "en"
    code = code.lower().split("-")[0]
    return code if code in LANGS else "en"


def L(lang: str):
    """Модуль языка. Неизвестный язык — русский, чтобы бот никогда не молчал."""
    return LOCALES.get(lang, LOCALES[DEFAULT_LANG])


def ui(lang: str, key: str):
    """Кнопка или короткая подпись."""
    return L(lang).UI.get(key, LOCALES[DEFAULT_LANG].UI.get(key, key))


# ────────── тексты, которые владелец правит через админку ──────────
_overrides: dict[str, str] = {}      # ключ вида "lang:key"


def load_overrides(data: dict[str, str]) -> None:
    _overrides.clear()
    _overrides.update(data)


def set_override(lang: str, key: str, value: str) -> None:
    _overrides[f"{lang}:{key}"] = value


def drop_override(lang: str, key: str) -> None:
    _overrides.pop(f"{lang}:{key}", None)


def t(lang: str, key: str) -> str:
    """Текст с учётом правок из админки."""
    edited = _overrides.get(f"{lang}:{key}")
    if edited is not None:
        return edited
    texts = L(lang).TEXTS
    return texts.get(key) or LOCALES[DEFAULT_LANG].TEXTS.get(key, "")


def is_edited(lang: str, key: str) -> bool:
    return f"{lang}:{key}" in _overrides
