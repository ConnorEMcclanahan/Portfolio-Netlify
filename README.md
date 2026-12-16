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

The hero carries a quiet row of capability pills under the CTAs (frontend/app development, implementation, workflows, troubleshooting and support, QA and testing), and the About section keeps a single-line toolkit. The showcase is split with two quiet group labels — **Systems & Implementation** (the HubSpot build, media left / copy right) and **Design, Programming & Implementation** (Diplora, Motivate, Philips, FitPhone). The HubSpot entry is a draft scaffold: the page carries the full project structure with pending-media placeholders and is marked `noindex` until the sandbox build, runbook and walkthrough are finished. The build record for it lives in [`docs/hubspot/sandbox-build.md`](docs/hubspot/sandbox-build.md).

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
├── styles/
│   ├── pages/                   # Page-specific stylesheets
│   ├── style.css                # Main stylesheet
│   └── mobile-responsive.css
├── _redirects                   # Netlify 301s for legacy URLs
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
