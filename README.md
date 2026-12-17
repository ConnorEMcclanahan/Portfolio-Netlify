# Connor McClanahan Portfolio

A personal portfolio for implementation, application support, QA and frontend/app development work, with detailed project pages for internship, university and self-directed systems work.

## Overview

This repository contains a static multi-page portfolio built with HTML, CSS, and vanilla JavaScript, deployed on Netlify straight from the repository root — no build step, bundler, or package manager required.

The site is assembled from small self-contained components (each ships its own CSS + JS), shared project-page modules that build every project page, and page-specific scripts/styles for anything unique to a single page.

## Pages

- Home (hero, "What I do" capability summary, project showcase and About section): `index.html`
- Diplora — ECG companion app (internship): `pages/diplora.html`
- Philips — AI-powered museum feedback wall (AI for Society minor): `pages/phillipswall.html`
- Fontys FitPhone — community wellness app: `pages/fitphone.html`
- Motivate — factory-floor PWA: `pages/motivate.html`
- HubSpot — SaaS onboarding & support ticketing pipeline (draft scaffold): `pages/hubspot.html`

The showcase opens straight into Diplora, Motivate, Philips and FitPhone (the quiet group labels return with the HubSpot entry). The HubSpot build is deliberately **not listed on the homepage** while it is still a draft: the page carries the full project structure with pending-media placeholders and is marked `noindex` until the sandbox build, runbook and walkthrough are finished. Its card markup is parked in [`docs/hubspot/index-card.html`](docs/hubspot/index-card.html) ready to paste back, and the build record lives in [`docs/hubspot/sandbox-build.md`](docs/hubspot/sandbox-build.md).

Legacy URLs (e.g. `/about`, `/thankyou`, `/drawphone`) are 301-redirected to the homepage through Netlify's `_redirects` file.

## Tech Stack

- HTML5
- CSS3 (native custom properties for design tokens)
- Vanilla JavaScript (classic scripts and shared component APIs)
- Fonts & icons: Google Fonts (Plus Jakarta Sans, Syne), Ionicons, Font Awesome
- Three.js + Vanta.js — animated globe behind the homepage hero

## Project Structure

```text
.
├── components/                  # Reusable components (each with its own CSS/JS)
│   ├── navbar/
│   ├── footer/
│   ├── loading-screen/          # Fade-out loading screen
│   ├── custom-cursor/           # Custom cursor on project pages
│   ├── scroll-cue/
│   ├── spotify-widget/          # Now-playing card fed by /api/spotify
│   ├── device-cascade/          # Cascading phone/tablet mockups
│   ├── staggered-mockup/        # Staggered wave of device screens
│   └── project-page/            # Shared project-page section modules
├── images/
│   ├── diplora/
│   ├── mockups/                 # Homepage mockup fans (home, activity, journal, ...)
│   ├── motivate/
│   └── phillipswall/
├── js/
│   ├── pages/                   # Page-specific scripts (incl. Philips wall demos)
│   ├── script.js
│   └── vantaglobe.js            # Vanta globe for the hero
├── pages/                       # Project pages
├── pdfs/                        # Resume, research and project documents
├── netlify/
│   └── functions/
│       └── spotify.mjs          # Serverless proxy for the Spotify Web API
├── styles/
│   ├── pages/                   # Page-specific stylesheets
│   ├── style.css                # Main stylesheet
│   └── mobile-responsive.css
├── _redirects                   # Netlify 301s for legacy URLs
├── .env.example                 # Template for the Spotify function env vars
└── index.html                   # Homepage
```

## Local Development

This is a fully static site — there is nothing to install. Serve the root folder with any static server.

Option A (VS Code):
- Use the Live Server extension and open `index.html`.

Option B (Node):
```bash
npx serve .
```

Option C (Python):
```bash
python -m http.server
```

## Deployment

The site deploys to Netlify by connecting this repository and publishing from the root directory. The `_redirects` file handles 301 redirects from legacy root-level routes to the current `pages/` locations.

## Spotify widget

The About section has a small panel that shows what is currently playing on Spotify (or just the recent list when nothing is), the three most recently played tracks and a link to the owner's Spotify profile. The browser calls `netlify/functions/spotify.mjs` at `/api/spotify`, which keeps the client secret and refresh token server-side and returns a small normalized JSON payload. The widget only appears when the function answers with tracks, so the site looks identical when the feature isn't configured.

The function needs three environment variables (see `.env.example`):

- `SPOTIFY_CLIENT_ID` / `SPOTIFY_CLIENT_SECRET` — from an app at the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
- `SPOTIFY_REFRESH_TOKEN` — a long-lived refresh token for your own account, minted once by hand

### Minting the refresh token (one-time setup)

1. Create an app in the Spotify Developer Dashboard and add these redirect URIs:
   - `http://127.0.0.1:8888/callback` for local token setup
   - `https://connormcclanahan.com/callback` for the production domain

   The production site redirects `www.connormcclanahan.com` to the apex domain, so use the exact apex URI above. The app's Website field can be `https://connormcclanahan.com`.
2. Open this URL in a browser (replace `CLIENT_ID`) and approve the consent screen:
   ```
   https://accounts.spotify.com/authorize?client_id=CLIENT_ID&response_type=code&redirect_uri=http%3A%2F%2F127.0.0.1%3A8888%2Fcallback&scope=user-read-currently-playing%20user-read-recently-played%20user-read-private
   ```
   The first two scopes power the track data; `user-read-private` only fetches the public profile URL for the "More on my Spotify" button (if the token lacks it, the tracks still render and the button hides).
3. The browser redirects to `http://127.0.0.1:8888/callback?code=...` (the page won't load — that's fine). Copy the `code` from the address bar and exchange it immediately (codes expire in about a minute):
   ```bash
   curl -X POST https://accounts.spotify.com/api/token \
     -H "Authorization: Basic $(printf '%s' 'CLIENT_ID:CLIENT_SECRET' | base64 -w0)" \
     -H "Content-Type: application/x-www-form-urlencoded" \
     -d "grant_type=authorization_code" \
     -d "code=PASTE_CODE_HERE" \
     -d "redirect_uri=http://127.0.0.1:8888/callback"
   ```
4. The JSON response contains `refresh_token`. Set all three variables in Netlify (Site configuration > Environment variables) and redeploy.

### Local development

`node dev-server.js` only serves static files, so `/api/spotify` 404s locally and the widget simply stays hidden. To exercise it end-to-end, run `netlify dev` (Netlify CLI) with the variables in a local `.env` — `.gitignore` already excludes it. To disable the feature on production, remove the env vars; the function then answers `503 {"isPlaying": false}` and the card never renders.


## Architecture Notes

- Components in `components/` are self-contained: each ships its own CSS and JS and can be dropped into any page.
- Project pages are assembled from shared modules in `components/project-page/` (intro summaries, comparison tables/matrices, split insights, mockup flows, final columns, section navigation, and Figma embeds) so every project page stays consistent. Internal files, CSS classes and the `data-case-study` attribute keep the original `case-study-*` names; only the user-facing wording is "project".
- Page-specific behavior lives in `js/pages/`; page-specific styling lives in `styles/pages/`.
- Shared project-page CSS loads through an ordered import entry point and is split by responsibility. See [the project-page editing guide](components/project-page/README.md) for file ownership and cascade constraints.
- Run `python scripts/validate-project-css.py` to check shared stylesheet imports and local HTTP delivery without installing dependencies.
- The Philips project page embeds an interactive parallax version of the feedback wall (`js/pages/phillipswall-demo.js`), and the homepage shows an auto-playing mini version inside a TV mockup (`js/pages/index-phillips-tv.js`).

## Author

Connor McClanahan
- GitHub: https://github.com/ConnorEMcclanahan
