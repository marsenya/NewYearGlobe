import json
import logging
import os
import sqlite3
from pathlib import Path

from telegram import Update, InlineKeyboardButton, InlineKeyboardMarkup, WebAppInfo, BotCommand
from telegram.ext import Application, CommandHandler, CallbackQueryHandler, ContextTypes

BASE_DIR = Path(__file__).resolve().parent
BOT_TOKEN = os.environ["BOT_TOKEN"]
WEBAPP_URL = os.environ["WEBAPP_URL"].strip()
DATABASE_PATH = os.environ.get("DATABASE_PATH", str(BASE_DIR / "languages.sqlite3"))

if not WEBAPP_URL.startswith("https://"):
    raise ValueError("WEBAPP_URL must be an HTTPS URL")

with (BASE_DIR / "translations.json").open(encoding="utf-8") as file:
    TEXTS = json.load(file)

LANGUAGES = {
    "en": "🇬🇧 English", "ru": "🇷🇺 Русский", "es": "🇪🇸 Español",
    "fr": "🇫🇷 Français", "de": "🇩🇪 Deutsch", "zh": "🇨🇳 中文",
    "ja": "🇯🇵 日本語", "pt": "🇧🇷 Português", "ar": "🇸🇦 العربية",
    "hi": "🇮🇳 हिन्दी"
}

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
logger = logging.getLogger("newyearglobe")


def db_connect():
    Path(DATABASE_PATH).parent.mkdir(parents=True, exist_ok=True)
    return sqlite3.connect(DATABASE_PATH)


def init_db():
    with db_connect() as con:
        con.execute("CREATE TABLE IF NOT EXISTS user_languages (user_id INTEGER PRIMARY KEY, language TEXT NOT NULL)")


def get_language(user) -> str:
    with db_connect() as con:
        row = con.execute("SELECT language FROM user_languages WHERE user_id = ?", (user.id,)).fetchone()
    if row and row[0] in TEXTS:
        return row[0]
    candidate = (user.language_code or "en").lower().split("-")[0]
    return candidate if candidate in TEXTS else "en"


def save_language(user_id: int, language: str):
    with db_connect() as con:
        con.execute(
            "INSERT INTO user_languages(user_id, language) VALUES(?, ?) "
            "ON CONFLICT(user_id) DO UPDATE SET language=excluded.language",
            (user_id, language),
        )


def main_keyboard(language: str):
    text = TEXTS[language]
    return InlineKeyboardMarkup([
        [InlineKeyboardButton(text["open"], web_app=WebAppInfo(url=WEBAPP_URL))],
        [InlineKeyboardButton(text["language"], callback_data="choose_language")],
    ])


def language_keyboard():
    buttons = [InlineKeyboardButton(label, callback_data=f"lang:{code}") for code, label in LANGUAGES.items()]
    return InlineKeyboardMarkup([buttons[i:i + 2] for i in range(0, len(buttons), 2)])


async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    language = get_language(update.effective_user)
    await update.effective_message.reply_text(TEXTS[language]["welcome"], reply_markup=main_keyboard(language))


async def open_app(update: Update, context: ContextTypes.DEFAULT_TYPE):
    language = get_language(update.effective_user)
    await update.effective_message.reply_text(TEXTS[language]["welcome"], reply_markup=main_keyboard(language))


async def show_languages(update: Update, context: ContextTypes.DEFAULT_TYPE):
    query = update.callback_query
    await query.answer()
    language = get_language(query.from_user)
    await query.edit_message_text(TEXTS[language]["choose"], reply_markup=language_keyboard())


async def set_language(update: Update, context: ContextTypes.DEFAULT_TYPE):
    query = update.callback_query
    await query.answer()
    language = query.data.partition(":")[2]
    if language not in TEXTS:
        return
    save_language(query.from_user.id, language)
    text = TEXTS[language]
    await query.edit_message_text(text["changed"] + "\n\n" + text["welcome"], reply_markup=main_keyboard(language))


async def post_init(application: Application):
    await application.bot.set_my_commands([
        BotCommand("start", "Start New Year Globe"),
        BotCommand("open", "Open the globe"),
        BotCommand("language", "Change language"),
    ])


def main():
    init_db()
    app = Application.builder().token(BOT_TOKEN).post_init(post_init).build()
    app.add_handler(CommandHandler("start", start))
    app.add_handler(CommandHandler("open", open_app))
    app.add_handler(CommandHandler("language", show_languages))
    app.add_handler(CallbackQueryHandler(show_languages, pattern=r"^choose_language$"))
    app.add_handler(CallbackQueryHandler(set_language, pattern=r"^lang:"))
    logger.info("NewYearGlobe multilingual bot is starting")
    app.run_polling(allowed_updates=Update.ALL_TYPES)


if __name__ == "__main__":
    main()
