"""Настройки бота. Всё берётся из переменных окружения (.env локально, Variables на Railway)."""
import os
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()


def _ints(raw: str) -> list[int]:
    return [int(x) for x in raw.replace(" ", "").split(",") if x]


BOT_TOKEN = os.getenv("BOT_TOKEN", "").strip()
if not BOT_TOKEN:
    raise SystemExit(
        "BOT_TOKEN не задан.\n"
        "Локально: скопируй .env.example в .env и вставь токен от @BotFather.\n"
        "На Railway: Variables → BOT_TOKEN."
    )

ADMIN_IDS = _ints(os.getenv("ADMIN_IDS", ""))
if not ADMIN_IDS:
    raise SystemExit("ADMIN_IDS не задан. Узнай свой ID у @userinfobot и впиши его.")

# Куда слать заявки: отдельный чат/группа или личка первого админа
_leads = os.getenv("LEADS_CHAT_ID", "").strip()
LEADS_CHAT_ID = int(_leads) if _leads else ADMIN_IDS[0]

# База. На Railway это /data/bot.db (Volume), локально — файл рядом с ботом.
_db = os.getenv("DB_PATH", "").strip() or str(Path(__file__).parent / "bot.db")
DB_PATH = Path(_db)
if not DB_PATH.parent.exists():
    # Volume не смонтирован (обычно локальный запуск) — не падаем, кладём базу рядом
    DB_PATH = Path(__file__).parent / "bot.db"

TG_PERSONAL = os.getenv("TG_PERSONAL", "https://t.me/bontik911")
SITE_URL = os.getenv("SITE_URL", "").strip()

# Антиспам
LEAD_COOLDOWN_SEC = 600      # не чаще одной заявки в 10 минут с одного аккаунта
CALLBACK_THROTTLE_SEC = 0.4  # защита от «долбёжки» по кнопкам
BROADCAST_RATE = 20          # сообщений в секунду при рассылке (лимит Telegram — 30)
