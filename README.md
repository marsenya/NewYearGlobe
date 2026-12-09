# 🎄 NewYearGlobe — International Edition

**A tiny planet-wide New Year celebration.** Explore the interactive 3D Earth, discover local time zones, follow the midnight wave across the planet, and enjoy a live-updating stream of festive headlines.

[🌍 Open the live site](https://marsenya.github.io/NewYearGlobe/) · [🐛 Report an issue](https://github.com/marsenya/NewYearGlobe/issues)

---

## ✨ What's inside

- **Interactive 3D globe** powered by Globe.gl / Three.js, with rotation, zoom and location selection.
- **Live countdowns** for the visitor's device and any selected time zone.
- **The New Year wave** — a ticker that follows the next midnight around the world.
- **Festive atmosphere** — animated snowfall, aurora gradients, glowing stars, twinkling details and a subtle animated brand mark.
- **Festive news tab** — current headlines from public RSS feeds, with links to the original publishers. The list refreshes when opened and every five minutes while visible; a manual refresh button is also available.
- **10 interface languages:** English, Russian, Spanish, French, German, Portuguese, Chinese, Japanese, Arabic and Hindi.
- **Telegram Mini App support**, optional geolocation and a separate multilingual Telegram bot.
- **Accessibility-minded motion** — decorative animation is disabled when the visitor enables `prefers-reduced-motion`.

## 📰 News sources and freshness

The news tab reads public RSS feeds:
- Google News RSS — English search for New Year celebrations, traditions and the holiday season.
- Google News RSS — Russian search for Новый год and праздничное настроение.
- BBC Culture RSS — only items whose title/description match the festive relevance filter.

The browser requests feeds through the public `rss2json.com` conversion endpoint because many publishers do not enable cross-origin RSS requests. The site does **not** claim second-by-second news delivery: it refreshes on tab open and then every five minutes while the news tab is open. Feed availability, rate limits and CORS/proxy uptime are outside this project's control. Each headline links to its original publisher; the publisher owns the article and its content.

For a production deployment with guaranteed availability, use your own small serverless RSS proxy/cache (for example, Cloudflare Workers) and respect each publisher's RSS terms and rate limits. Never scrape paywalled article bodies.

## 🚀 Run locally

The website is static and needs no build step.

```bash
git clone https://github.com/marsenya/NewYearGlobe.git
cd NewYearGlobe/NewYearGlobe_International
python -m http.server 8000
```

Open <http://localhost:8000>. Opening `index.html` directly may limit some browser features; use a local HTTP server instead.

The globe, fonts, time-zone lookup library and Telegram bridge are loaded from external CDNs. An internet connection is required for those features.

## 🌐 Deploy the website with GitHub Pages

1. Put the contents of `NewYearGlobe_International/` in the root of your GitHub repository (or adjust the workflow path if you keep the nested folder).
2. In **Settings → Pages**, choose **GitHub Actions** as the deployment source.
3. Push to the configured branch and wait for the `Deploy NewYearGlobe` workflow to finish.
4. Check the published URL and update the canonical URL, Open Graph URL/image and `sitemap.xml` if your repository name or domain differs.

The repository includes `.github/workflows/deploy.yml`. GitHub Pages is suitable for the static website; the Telegram bot needs a separate always-on Python host.

## 🤖 Telegram bot

The `bot/` folder contains a separate Python Telegram bot and its translations.

```bash
cd bot
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
python bot.py
```

Configure `BOT_TOKEN` and `WEBAPP_URL` as environment variables. See [`bot/README.md`](bot/README.md) and [`bot/.env.example`](bot/.env.example).

For Render, the repository contains `render.yaml`. Set secrets in the hosting dashboard; do not commit a real `.env` file. Persistent storage and always-on background workers may require a paid hosting tier.

### Telegram security

If a bot token has ever been pasted into a chat, committed, or exposed in a screenshot, revoke it with `@BotFather` (`/revoke`) and replace it in the hosting environment. Never publish bot tokens. `initDataUnsafe` is used only as a convenience for language selection; it must not be trusted for authentication or authorization. Validate Telegram Web App `initData` server-side before using it for sensitive actions.

## 🔎 Search engine optimisation (SEO)

This project includes a descriptive page title, meta description, canonical URL, Open Graph/Twitter metadata, `robots.txt` and `sitemap.xml`. Update the sample canonical and sitemap URLs to your actual public URL before launch.

Recommended free checklist:

1. **Google Search Console:** add and verify the site, submit `/sitemap.xml`, and inspect the homepage URL for indexing.
2. **Bing Webmaster Tools:** verify the same domain and submit the sitemap there too.
3. **Make the value understandable in text:** add a short crawlable introduction explaining the globe, time zones, countdown and cultural New Year dates. Search engines may not understand text rendered only inside a canvas.
4. **Create useful pages, not keyword doorway pages:** consider original pages such as “Which country celebrates New Year first?”, “How the midnight wave crosses time zones” and “New Year traditions around the world”. Give each page a distinct title, useful original information and internal links.
5. **Use descriptive headings and links:** one clear H1, meaningful H2s, descriptive anchor text and human-readable URLs.
6. **Earn real mentions:** share the project with schools, geography communities, travel bloggers, educators and relevant directories. Ask for editorial links only where the site genuinely adds value; do not buy links or spam comments.
7. **Improve performance:** compress images, avoid unnecessary scripts, set cache headers, test mobile usability and check Core Web Vitals in PageSpeed Insights.
8. **Measure and improve:** use Search Console queries and indexing reports. Fix broken pages, duplicate titles, missing descriptions and mobile issues.
9. **Keep the project alive:** publish genuinely useful seasonal updates and maintain sources, translations and accessibility.

**No honest SEO method can guarantee a top position.** Search indexing is free, but rankings take time and depend on usefulness, competition, technical quality and reputation. Paid ads are not required for organic search visibility.

## 🧰 Main files

| File | Purpose |
|---|---|
| `index.html` | Page structure, SEO metadata, info drawer and news panel |
| `style.css` | Visual system, responsive layout and festive animations |
| `app.js` | Globe, countdowns, translations, news RSS and interactions |
| `robots.txt` / `sitemap.xml` | Search crawler guidance and sitemap |
| `.github/workflows/deploy.yml` | GitHub Pages deployment |
| `bot/` | Telegram bot, translations and setup guide |

## 🧡 Credits

Built with open-source web technologies and public data feeds. Globe imagery and third-party libraries are loaded from their respective providers. News headlines remain the property of their original publishers.

---

**Happy New Year — somewhere on Earth, the celebration is already beginning.** ✨
