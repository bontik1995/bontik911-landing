"""Мелкие помощники: единый рендер экрана и защита от спама по кнопкам."""
import time
from typing import Any, Awaitable, Callable

from aiogram import BaseMiddleware
from aiogram.exceptions import TelegramBadRequest
from aiogram.types import CallbackQuery, InlineKeyboardMarkup, Message, TelegramObject

from config import CALLBACK_THROTTLE_SEC


async def render(event: Message | CallbackQuery, text: str,
                 kb: InlineKeyboardMarkup | None = None) -> None:
    """Показать экран: колбэк — правкой того же сообщения, команду — новым."""
    if isinstance(event, CallbackQuery):
        try:
            await event.message.edit_text(text, reply_markup=kb, disable_web_page_preview=True)
            return
        except TelegramBadRequest as e:
            if "message is not modified" in str(e):
                return
            # сообщение старше 48 часов или было с медиа — шлём новым
            await event.message.answer(text, reply_markup=kb, disable_web_page_preview=True)
            return
    await event.answer(text, reply_markup=kb, disable_web_page_preview=True)


def user_link(tg_id: int, username: str | None, name: str | None) -> str:
    label = f"@{username}" if username else (name or str(tg_id))
    return f'<a href="tg://user?id={tg_id}">{label}</a>'


class ThrottleMiddleware(BaseMiddleware):
    """Гасит частые нажатия: пользователь не сломает бота двойным тапом."""

    def __init__(self) -> None:
        self._last: dict[int, float] = {}

    async def __call__(
        self,
        handler: Callable[[TelegramObject, dict[str, Any]], Awaitable[Any]],
        event: TelegramObject,
        data: dict[str, Any],
    ) -> Any:
        if isinstance(event, CallbackQuery):
            now = time.monotonic()
            prev = self._last.get(event.from_user.id, 0)
            if now - prev < CALLBACK_THROTTLE_SEC:
                await event.answer()
                return None
            self._last[event.from_user.id] = now
            if len(self._last) > 5000:      # чтобы словарь не рос бесконечно
                self._last.clear()
        return await handler(event, data)
