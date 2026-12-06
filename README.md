# 🌍 NewYearGlobe — New Year, one planet, countless time zones

### A SharaMine side-project · v2.0.3 · Explore the moment midnight reaches Earth

> **One planet. Many midnights.**  
> Spin a neon Earth, choose a point anywhere on its surface, and discover when that place welcomes the Gregorian New Year.

**NewYearGlobe** is a full-screen, multilingual 3D globe experience. It is designed for desktop, mobile browsers and Telegram Mini Apps, with an atmospheric violet-and-cyan interface inspired by SharaMine.

---

## ✨ What's new in v2.0.0

- **A full-screen globe stage** — the planet is now the main interface, not a card inside a long page.
- **A stylized neon Earth** — custom violet, indigo and cyan map texture replaces the realistic satellite look.
- **Touch and mouse controls** — drag to rotate, scroll or pinch to zoom, tap/click to select a location.
- **Compact map controls** — Find me, Random place, zoom and reset controls are integrated into the globe interface.
- **A quiet information drawer** — the explanatory content is tucked behind a bottom banner instead of covering the planet.
- **A selected-place glass banner** — appears only after a point is selected and shows the place, local clock, IANA time zone, countdown and reset control.
- **Ten interface languages** — Russian, English, Spanish, French, German, Portuguese, Chinese, Japanese, Arabic and Hindi.
- **A subtle location prompt** — visitors can dismiss it and continue without sharing their location.
- **Telegram Mini App support** — Telegram WebApp initialization, viewport expansion, theme colors, safe-area spacing and haptic feedback when available.
- **Silent experience** — no music player, audio stream or sound effects are included.
- **Worldwide New Year notifications** — the app schedules a small toast for the next Gregorian January 1 midnight reached by an IANA time zone.
- **Cultural calendar note** — the information drawer explains that Lunar New Year, Nowruz, Islamic New Year, Rosh Hashanah and Ethiopian New Year follow other calendars or dates.
- **Animated loading screen, stars, snow and transitions** — with reduced-motion support.
- **SharaMine easter egg** — tap the creator logo at the bottom.
- **GitHub Actions deployment workflow included** — push to `main` to publish automatically.

## 🧭 How it works

1. The top countdown uses the visitor's device clock and local time zone. Changing the device clock changes this countdown.
2. When a visitor selects a point, `@photostructure/tz-lookup` estimates its IANA time zone from latitude and longitude.
3. The app calculates the next local midnight at January 1 in that time zone and updates the countdown every second.
4. OpenStreetMap Nominatim reverse geocoding is used to look up a nearby locality and country. If geocoding is unavailable, the coordinates and time-zone countdown still work.
5. A separate scheduler checks the next January 1 midnight across the browser's available IANA time-zone list and displays a notification when that next zone reaches the New Year.

### Calendar note

The countdown is specifically for **January 1 in the Gregorian calendar**. It is not a universal counter for every cultural or religious New Year. Examples of other celebrations include Lunar New Year (date varies, often January/February), Nowruz (around March 20–21), Islamic New Year (1 Muharram, shifts yearly in the Gregorian calendar), Rosh Hashanah (autumn) and Ethiopian New Year (usually September 11 or 12). Year numbering can differ as well: Thailand commonly uses the Buddhist Era (Gregorian year +543), while Ethiopian, Hebrew and Hijri calendars have their own year counts. NewYearGlobe displays Gregorian dates only. Dates and observances can vary by calendar calculation, region and community.

### Accuracy and limitations

- A point can be selected anywhere on the globe, including ocean. The nearest named settlement depends on OpenStreetMap coverage.
- Time-zone lookup is based on a bundled geographic time-zone database. Very near borders or in disputed/remote regions, the result can be approximate.
- The worldwide notification represents the next Gregorian January 1 midnight in an IANA time zone. It is not a live census of every town, village or local celebration.
- Background tabs and mobile operating systems may delay JavaScript timers or notifications. The app does not use push notifications and cannot guarantee a toast will appear at the exact second while suspended.
- The app uses the visitor's device time for countdown calculations. An incorrect device clock can produce an incorrect countdown.

## 🌐 Languages

| Code | Language |
|---|---|
| `ru` | Русский |
| `en` | English |
| `es` | Español |
| `fr` | Français |
| `de` | Deutsch |
| `pt` | Português |
| `zh` | 中文 |
| `ja` | 日本語 |
| `ar` | العربية |
| `hi` | हिन्दी |

The language selector is in the top-right corner. Arabic switches the document to right-to-left layout. Place names are requested from Nominatim using the selected language where supported.

## 📱 Telegram Mini App

The page loads the official Telegram Web Apps bridge and calls `ready()` and `expand()` when opened inside Telegram. It also requests Telegram header/background colors and uses haptic feedback when the API is available. Safe-area insets are included for mobile devices.

To attach the site to a Telegram bot:

1. Publish the site over HTTPS.
2. Open **@BotFather** and configure a Web App button or menu button for your bot.
3. Use the published GitHub Pages URL as the Web App URL.
4. Open the Mini App on a phone and test globe gestures, location permission and the Liquid Glass layout.

The website remains usable as a normal standalone page if it is not opened in Telegram.

## 🎵 Music and sound

No audio is played or requested by the website.

## 🚀 Publish with GitHub Actions

The repository includes `.github/workflows/deploy.yml`.

1. Create a repository, for example `NewYearGlobe`.
2. Upload the **contents** of this folder to the repository root. Make sure `index.html`, `style.css`, `app.js` and `.github/workflows/deploy.yml` are at the expected paths.
3. Open **Settings → Pages**.
4. Set **Build and deployment → Source** to **GitHub Actions**.
5. Commit and push to the `main` branch. The workflow `Deploy NewYearGlobe` will start automatically.
6. Check the **Actions** tab. When the deployment job succeeds, GitHub Pages will show the published URL.

You can also start the workflow manually from **Actions → Deploy NewYearGlobe → Run workflow**. If the workflow is not listed, check that the YAML file is committed at `.github/workflows/deploy.yml` on the default branch.

## 🧰 Local preview

The project is static and does not require a build step. For geolocation, use HTTPS or localhost. You can run a local server from the project folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## 🗂️ Project structure

```text
NewYearGlobe/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── .nojekyll
├── index.html
├── style.css
├── app.js
└── README.md
```

- `index.html` — full-screen interface, drawer, selected-place banner, language selector and Telegram bridge.
- `style.css` — neon globe UI, responsive layout, glass panels, snow, loader and motion effects.
- `app.js` — globe setup, translations, geolocation, time-zone calculations, worldwide notifications and Liquid Glass interface behavior.
- `.github/workflows/deploy.yml` — automatic GitHub Pages deployment.

## 🔌 External libraries and services

- [Globe.GL](https://globe.gl/) — WebGL globe and orbit controls.
- [Three.js](https://threejs.org/) — 3D rendering engine used by Globe.GL.
- [@photostructure/tz-lookup](https://www.npmjs.com/package/@photostructure/tz-lookup) — geographic IANA time-zone lookup.
- [OpenStreetMap Nominatim](https://nominatim.org/) — reverse geocoding for nearby place names.
- [Telegram Web Apps](https://core.telegram.org/bots/webapps) — Mini App integration.
- [Google Fonts](https://fonts.google.com/) — Manrope and DM Mono.

### Service considerations

- An internet connection is needed to load the globe library, time-zone data, fonts and reverse geocoding.
- Nominatim is a community service with a usage policy and limited capacity. This project throttles reverse-geocoding requests in one page instance; it is not a high-volume geocoding backend. For a large audience, use a dedicated geocoding provider or your own service.
- The app does not have its own backend and does not store visitor coordinates. When a place name is requested, the selected coordinates are sent from the browser to OpenStreetMap Nominatim for reverse geocoding.
- Browser geolocation generally requires HTTPS or `localhost`. Location access is optional.

## 🔐 Privacy

- No account, login or server-side profile is required.
- Geolocation is requested only after the visitor chooses **Find my location** or accepts the small location prompt.
- Coordinates are kept in page memory for the current session and are not written to local storage by this app.
- Reverse-geocoding requests send the chosen latitude and longitude to OpenStreetMap Nominatim. Review [Nominatim's usage policy](https://operations.osmfoundation.org/policies/nominatim/) for its service terms.
- The app does not request microphone access or play audio.

## 🎨 Design direction

Deep midnight navy, simplified flat-color violet and cyan landmasses, a restrained atmosphere, and a Liquid Glass interface with translucent layered surfaces, soft highlights and blur. The globe stays in focus; the supporting information waits in the bottom drawer.

---

<div align="center">

**Made for curious people by SharaMine**  
[🌌 marsenya.github.io](https://marsenya.github.io)

*Wherever midnight finds you, the planet keeps turning.*

</div>


## v2.0.1 — Liquid Glass refresh

- Removed all music playback controls and audio synthesis.
- Replaced the busy globe artwork with a cleaner, flat-color minimalist map in violet and cyan.
- Applied a Liquid Glass visual system to the top bar, map controls, selected-place panel, information drawer, notifications and banners.
- Moved the SharaMine logo and website link into the bottom information banner.

## v2.0.2 — Globe clarity and info-banner placement
- Replaced the rough, simplified continent artwork with a detailed dark Earth texture and disabled the atmospheric blur.
- Reduced the surrounding halo so it no longer softens the globe visually.
- Moved the SharaMine logo and `marsenya.github.io` link into the information drawer. The closed bottom banner now only opens the project information; the site link is visible after opening it.


## v2.0.3 — Spherical Earth and city New Year animation

- Switched the globe from the dark map texture to a recognizable Blue Marble Earth texture.
- Added surface relief and a restrained blue atmospheric rim, with higher globe curvature resolution and a closer default framing.
- Added an animated city ribbon inside the information banner. It cycles through major cities and shows each city's countdown to January 1.
- When a map point is selected, cities in matching or nearby time zones are prioritized; clearing the selection returns to the global New Year wave.
- The city ribbon respects reduced-motion preferences.
