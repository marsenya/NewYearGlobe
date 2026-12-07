# NewYearGlobe — international edition

This package contains the NewYearGlobe Mini App website and a separate multilingual Telegram bot.

## Languages

The bot supports English, Russian, Spanish, French, German, Chinese, Japanese, Portuguese, Arabic and Hindi. On first contact it uses the Telegram account language when supported, otherwise English. Users can change language with `/language`; the selection is stored in SQLite.

The Mini App already includes translations for the same ten languages. It now chooses the saved browser language first, then Telegram's `language_code`, then the browser language, with English as fallback. The in-app language selector remains available and remembers the selection on that device.

## Security first

If a bot token has been pasted into a chat, source file, screenshot or public repository, treat it as compromised. Revoke it with @BotFather (`/revoke`) and use the newly issued token only as the `BOT_TOKEN` environment variable on your hosting provider. Never commit `.env` or a real token.

## Publish the Mini App with GitHub Pages

1. Upload the contents of this folder to the root of your GitHub repository.
2. In repository Settings → Pages, select **GitHub Actions** as the deployment source.
3. Wait for the `Deploy NewYearGlobe` workflow to finish successfully.
4. Your URL will look like `https://YOUR-GITHUB-USERNAME.github.io/NewYearGlobe/`.

## Run the Telegram bot locally

From the `bot` folder:

```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
```

Set environment variables `BOT_TOKEN` and `WEBAPP_URL`, then run:

```bash
python bot.py
```

Do not put the token directly into `bot.py`.

## Deploy the bot on Render

The repository includes `render.yaml` for a Background Worker. In Render, create a Blueprint from this repository, then set the secret `BOT_TOKEN` and the public `WEBAPP_URL` in the service environment. The blueprint configures a persistent disk for SQLite language preferences. A persistent disk/always-on worker may require a paid hosting plan; check the provider's current pricing.

## Telegram setup

In @BotFather, configure the bot's Main Mini App with the same HTTPS `WEBAPP_URL`. The `/start` response also sends an inline Web App button. `/language` opens the language picker and `/open` sends the launch button again.

## Important Mini App security note

The website reads Telegram's `initDataUnsafe.user.language_code` only as a convenience for choosing the interface language. Do not use `initDataUnsafe` to authenticate users or authorize sensitive operations. A backend that needs identity must validate Telegram Web App `initData` according to Telegram's official documentation.
