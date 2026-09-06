"""Слой базы. SQLite через aiosqlite — на Railway лежит на Volume в /data."""
import time
from dataclasses import dataclass

import aiosqlite

from config import DB_PATH

SCHEMA = """
CREATE TABLE IF NOT EXISTS users (
    tg_id      INTEGER PRIMARY KEY,
    username   TEXT,
    first_name TEXT,
    currency   TEXT    NOT NULL DEFAULT 'EUR',
    lang       TEXT    NOT NULL DEFAULT 'ru',
    source     TEXT,
    created_at INTEGER NOT NULL,
    last_seen  INTEGER NOT NULL,
    blocked    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS leads (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    tg_id      INTEGER NOT NULL,
    username   TEXT,
    name       TEXT,
    contact    TEXT,
    service    TEXT,
    budget     TEXT,
    deadline   TEXT,
    comment    TEXT,
    status     TEXT    NOT NULL DEFAULT 'new',
    created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_leads_created ON leads(created_at DESC);

CREATE TABLE IF NOT EXISTS settings (
    key   TEXT PRIMARY KEY,
    value TEXT NOT NULL
);
"""


@dataclass
class Lead:
    id: int
    tg_id: int
    username: str | None
    name: str | None
    contact: str | None
    service: str | None
    budget: str | None
    deadline: str | None
    comment: str | None
    status: str
    created_at: int


_conn: aiosqlite.Connection | None = None


async def connect() -> None:
    global _conn
    _conn = await aiosqlite.connect(DB_PATH)
    _conn.row_factory = aiosqlite.Row
    await _conn.execute("PRAGMA journal_mode=WAL")
    await _conn.executescript(SCHEMA)
    # база могла быть создана до появления языков — доводим её тихо
    cur = await _conn.execute("PRAGMA table_info(users)")
    cols = {r["name"] for r in await cur.fetchall()}
    if "lang" not in cols:
        await _conn.execute("ALTER TABLE users ADD COLUMN lang TEXT NOT NULL DEFAULT 'ru'")
    await _conn.commit()


async def close() -> None:
    if _conn:
        await _conn.close()


def _db() -> aiosqlite.Connection:
    assert _conn is not None, "База не инициализирована — вызови db.connect()"
    return _conn


# ─────────────────────────── users ───────────────────────────
async def touch_user(tg_id: int, username: str | None, first_name: str | None,
                     source: str | None = None, lang: str = "ru") -> None:
    now = int(time.time())
    await _db().execute(
        """INSERT INTO users (tg_id, username, first_name, source, lang, created_at, last_seen)
           VALUES (?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(tg_id) DO UPDATE SET
               username   = excluded.username,
               first_name = excluded.first_name,
               last_seen  = excluded.last_seen,
               blocked    = 0""",
        (tg_id, username, first_name, source, lang, now, now),
    )
    await _db().commit()


async def set_lang(tg_id: int, lang: str) -> None:
    await _db().execute("UPDATE users SET lang = ? WHERE tg_id = ?", (lang, tg_id))
    await _db().commit()


async def get_lang(tg_id: int) -> str | None:
    cur = await _db().execute("SELECT lang FROM users WHERE tg_id = ?", (tg_id,))
    row = await cur.fetchone()
    return row["lang"] if row else None


async def set_currency(tg_id: int, currency: str) -> None:
    await _db().execute("UPDATE users SET currency = ? WHERE tg_id = ?", (currency, tg_id))
    await _db().commit()


async def get_currency(tg_id: int) -> str:
    cur = await _db().execute("SELECT currency FROM users WHERE tg_id = ?", (tg_id,))
    row = await cur.fetchone()
    return row["currency"] if row else "EUR"


async def mark_blocked(tg_id: int) -> None:
    await _db().execute("UPDATE users SET blocked = 1 WHERE tg_id = ?", (tg_id,))
    await _db().commit()


async def all_active_ids() -> list[int]:
    cur = await _db().execute("SELECT tg_id FROM users WHERE blocked = 0")
    return [r["tg_id"] for r in await cur.fetchall()]


# ─────────────────────────── leads ───────────────────────────
async def add_lead(**kw) -> int:
    cur = await _db().execute(
        """INSERT INTO leads (tg_id, username, name, contact, service, budget,
                              deadline, comment, created_at)
           VALUES (:tg_id, :username, :name, :contact, :service, :budget,
                   :deadline, :comment, :created_at)""",
        {**kw, "created_at": int(time.time())},
    )
    await _db().commit()
    return cur.lastrowid


async def last_lead_time(tg_id: int) -> int:
    cur = await _db().execute(
        "SELECT created_at FROM leads WHERE tg_id = ? ORDER BY created_at DESC LIMIT 1", (tg_id,)
    )
    row = await cur.fetchone()
    return row["created_at"] if row else 0


async def get_leads(limit: int = 5, offset: int = 0) -> list[Lead]:
    cur = await _db().execute(
        "SELECT * FROM leads ORDER BY created_at DESC LIMIT ? OFFSET ?", (limit, offset)
    )
    return [Lead(**dict(r)) for r in await cur.fetchall()]


async def get_lead(lead_id: int) -> Lead | None:
    cur = await _db().execute("SELECT * FROM leads WHERE id = ?", (lead_id,))
    row = await cur.fetchone()
    return Lead(**dict(row)) if row else None


async def set_lead_status(lead_id: int, status: str) -> None:
    await _db().execute("UPDATE leads SET status = ? WHERE id = ?", (status, lead_id))
    await _db().commit()


async def count_leads() -> int:
    cur = await _db().execute("SELECT COUNT(*) c FROM leads")
    return (await cur.fetchone())["c"]


async def stats() -> dict:
    week = int(time.time()) - 7 * 86400
    q = {
        "users": "SELECT COUNT(*) c FROM users",
        "active": "SELECT COUNT(*) c FROM users WHERE blocked = 0",
        "leads": "SELECT COUNT(*) c FROM leads",
        "leads_week": f"SELECT COUNT(*) c FROM leads WHERE created_at > {week}",
        "new": "SELECT COUNT(*) c FROM leads WHERE status = 'new'",
        "users_week": f"SELECT COUNT(*) c FROM users WHERE created_at > {week}",
    }
    out = {}
    for k, sql in q.items():
        cur = await _db().execute(sql)
        out[k] = (await cur.fetchone())["c"]

    cur = await _db().execute(
        "SELECT service, COUNT(*) c FROM leads GROUP BY service ORDER BY c DESC"
    )
    out["by_service"] = [(r["service"], r["c"]) for r in await cur.fetchall()]

    cur = await _db().execute(
        "SELECT source, COUNT(*) c FROM users WHERE source IS NOT NULL "
        "GROUP BY source ORDER BY c DESC LIMIT 8"
    )
    out["by_source"] = [(r["source"], r["c"]) for r in await cur.fetchall()]

    cur = await _db().execute(
        "SELECT lang, COUNT(*) c FROM users GROUP BY lang ORDER BY c DESC"
    )
    out["by_lang"] = [(r["lang"], r["c"]) for r in await cur.fetchall()]
    return out


# ────────────────────────── settings ─────────────────────────
async def get_settings(prefix: str = "") -> dict[str, str]:
    cur = await _db().execute(
        "SELECT key, value FROM settings WHERE key LIKE ?", (f"{prefix}%",)
    )
    return {r["key"]: r["value"] for r in await cur.fetchall()}


async def set_setting(key: str, value: str) -> None:
    await _db().execute(
        "INSERT INTO settings (key, value) VALUES (?, ?) "
        "ON CONFLICT(key) DO UPDATE SET value = excluded.value",
        (key, value),
    )
    await _db().commit()


async def del_setting(key: str) -> None:
    await _db().execute("DELETE FROM settings WHERE key = ?", (key,))
    await _db().commit()
