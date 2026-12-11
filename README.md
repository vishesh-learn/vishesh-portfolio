# Vishesh Vishwakarma: portfolio

SolidJS + TypeScript + SCSS, built with Vite. No backend, no database. All content lives in one file: `src/data.json`.

## Run it

```bash
npm install
npm run dev        # local dev server
npm run build      # typecheck + production build into dist/
```

## Edit the content

Everything comes from `src/data.json`, and list order in the file is the order on the page.

- `hero`: headline lines, sub line and the three stat cards.
- `skills`, `workHistory`, `projects`: rendered in file order. Add or remove entries and the site follows.
- Optional per-project fields: `name`, `slug`, `tagline`, `highlights` (the two chips on the card), `cover` (`pink`, `blue`, `white` or `black`) and `screenshot`.
  Without a `screenshot` the card and detail page have no image area at all. To add one, put the file in `public/` and set e.g. `"screenshot": "screenshots/hagah.png"`.
- `qualifications` stays in the file but isn't shown.
- Resume: replace `public/resume.pdf` (the file name is the `resume` key).

## Contact form

The form builds a `mailto:` link to `contact.email` and opens the visitor's email app with name, subject and message filled in. The message is capped at 1,500 characters because some email apps truncate long links.

## Deploy to GitHub Pages

1. Push the project to a GitHub repo on the `main` branch.
2. In the repo, go to Settings → Pages and set Source to **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` and publishes the site.

Routing uses hash URLs (for example `/#/projects/hagah`) so deep links work on GitHub Pages with no server rules. The Vite `base` is `./`, so the same build works at `username.github.io` and at `username.github.io/repo-name`.
