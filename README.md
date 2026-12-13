# Genius TV

Genius TV is an online TV station covering Nigerian people, places, lifestyle, politics, culture and entertainment. Its website features Streetpinions, The Convo and The Issues, plus job listings and forms for appearances, sponsorship, contact and content removal.

## Local development

Use Node.js 24, npm and Python 3.10 or newer. The build uses standard libraries.

```sh
npm run build
npm test
npm run dev
```

Open http://localhost:4173/. Run the build again and restart the preview after editing source files. Local submissions use an in-memory SQLite database and disappear at restart.

## Project layout

- Edit shared page templates and copy in `build.py`. The build regenerates the eleven HTML pages in `public/`.
- Styles and interactions live in `public/style.css` and `public/app.js`.
- `bundle.py` embeds assets into the Worker generated at `dist/server/index.js`.
- `worker.js` handles requests, form validation and media ranges. A hosted instance requires a D1 database bound as `DB` with the migration in `drizzle/` applied.
- `check.py` and `test.js` check local links, media delivery, form handling and selected content.

This repository contains the website source. Private hosting configuration and submitted data are excluded. The hero uses an excerpt from [The Issues](https://vimeo.com/1255008674). Some supporting images and the station reel are illustrative. The Anton font licence is in `public/OFL.txt`.
