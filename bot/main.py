"""Точка входа. Long polling — на Railway это обычный worker, порт не нужен."""
import asyncio
import logging

from aiogram import Bot, Dispatcher, F, Router
from aiogram.client.default import DefaultBotProperties
from aiogram.enums import ParseMode
from aiogram.fsm.storage.memory import MemoryStorage
from aiogram.types import BotCommand, BotCommandScopeChat, ErrorEvent, Message

import db
import handlers
import keyboards as kb
from config import ADMIN_IDS, BOT_TOKEN, DB_PATH
from content import LANGS, norm_lang, ui
from utils import ThrottleMiddleware

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s — %(message)s",
)
log = logging.getLogger("bot")

fallback = Router(name="fallback")


async def _lang(msg: Message) -> str:
    saved = await db.get_lang(msg.from_user.id)
    return saved or norm_lang(msg.from_user.language_code)


@fallback.message(F.text)
async def unknown_text(msg: Message) -> None:
    """Человек написал что-то мимо сценария — не бросаем его, ведём в меню."""
    lang = await _lang(msg)
    await db.touch_user(msg.from_user.id, msg.from_user.username,
                        msg.from_user.first_name, None, lang)
    await msg.answer(ui(lang, "fallback"), reply_markup=kb.main_menu(lang))


@fallback.message()
async def unknown_any(msg: Message) -> None:
    lang = await _lang(msg)
    await msg.answer(ui(lang, "only_text"), reply_markup=kb.main_menu(lang))


async def on_error(event: ErrorEvent) -> None:
    log.exception("Ошибка при обработке апдейта", exc_info=event.exception)


async def set_commands(bot: Bot) -> None:
    for code in LANGS:
        try:
            await bot.set_my_commands(
                [
                    BotCommand(command="start", description=ui(code, "cmd_start")),
                    BotCommand(command="menu", description=ui(code, "cmd_menu")),
                ],
                language_code=code,
            )
        except Exception as e:
            log.warning("Команды для языка %s не поставились: %s", code, e)
    await bot.set_my_commands([                       # для всех остальных языков
        BotCommand(command="start", description=ui("en", "cmd_start")),
        BotCommand(command="menu", description=ui("en", "cmd_menu")),
    ])
    for admin_id in ADMIN_IDS:
        try:
            await bot.set_my_commands(
                [
                    BotCommand(command="start", description="Начать сначала"),
                    BotCommand(command="menu", description="Главное меню"),
                    BotCommand(command="admin", description="Админка"),
                ],
                scope=BotCommandScopeChat(chat_id=admin_id),
            )
        except Exception as e:
            log.warning("Не смог поставить команды админу %s: %s", admin_id, e)


async def main() -> None:
    await db.connect()
    log.info("База: %s", DB_PATH)

    # правки текстов из админки поднимаем в память один раз при старте
    saved = await db.get_settings("text:")
    from content import load_overrides
    load_overrides({k.removeprefix("text:"): v for k, v in saved.items()})
    if saved:
        log.info("Загружено правок текста: %d", len(saved))

    bot = Bot(BOT_TOKEN, default=DefaultBotProperties(parse_mode=ParseMode.HTML))
    dp = Dispatcher(storage=MemoryStorage())
    dp.callback_query.middleware(ThrottleMiddleware())
    dp.errors.register(on_error)

    for router in handlers.routers:
        dp.include_router(router)
    dp.include_router(fallback)

    await set_commands(bot)
    me = await bot.get_me()
    log.info("Запущен как @%s", me.username)

    try:
        # старые апдейты за время простоя не нужны — иначе бот «оживёт» и всем ответит
        await bot.delete_webhook(drop_pending_updates=True)
        await dp.start_polling(bot, allowed_updates=dp.resolve_used_update_types())
    finally:
        await db.close()
        await bot.session.close()


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except (KeyboardInterrupt, SystemExit):
        log.info("Остановлен")
