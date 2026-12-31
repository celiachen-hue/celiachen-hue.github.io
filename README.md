# Celia Chen — Technology Portfolio

A static, responsive portfolio for technology internship applications. The homepage highlights HCI research, applied JavaScript prototyping, IT support, infrastructure, leadership, and creative interests.

## Run locally

Open `index.html` directly, or from this folder run:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000. No npm packages, build step, or API keys are needed. The two Google Fonts are optional online resources; the site has system font fallbacks.

## File structure

- `index.html` — recruiter-facing homepage, four experience cards and four interactive interest cards
- `research.html`, `technology-support.html`, `it-operations.html` — technical experience
- `community.html` — shared leadership and community case study (both homepage cards link here)
- `travel.html`, `photography.html`, `art.html` — selected personal interests
- `css/` — shared stylesheet plus page-specific stylesheets
- `js/script.js` — shared navigation, keyboard support and image recovery
- `assets/` — only the 26 images referenced by the site, organized by page/subject

The travel gallery retains the blue pond in its original colors and preserves the latest updated travel layout. The original ZIP should be retained privately as a backup; it contains unused photographs and earlier page versions.

## Publish

Create or update your static hosting repository, and upload the **contents** of this folder, preserving the paths. On GitHub Pages, configure the repository's publishing branch and root. The extra archive, old backups, and macOS metadata are not needed on the host.

## Before applying

- Add a current one-page résumé PDF and link it prominently from the homepage when it is ready.
- Confirm your graduation date, role titles/dates, and all contribution counts (12+ tests, 20+ users supported weekly, 100+ inventory items, 5 STEM events, 4 blood drives, 8 gardening events, and NT$4,000 in club fundraising).
- Verify your GitHub, LinkedIn and email destinations. Their URLs are carried over from the supplied portfolio; they were not live-verified.
- Verify permission to publish the lab's gameplay images and research details. The project page distinguishes the team game from individual contributions and avoids presenting illustrative code-reuse savings as a measured learning outcome.
- For software engineering internships in particular, add another genuine code-heavy project with a repository, a demo, your implementation decisions, and tests. The existing portfolio is especially compelling for HCI, frontend, UX research, IT support and product-oriented roles.
- Review all pages at desktop and mobile viewport sizes in your browser. The package passed static link/asset checks and JavaScript syntax checks; a browser-rendered interaction and accessibility audit was not run in this environment.
