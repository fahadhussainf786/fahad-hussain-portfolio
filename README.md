# Fahad Hussain — Portfolio

Software Engineer | Full-Stack Developer

Live: https://fahad-hussain-xi.vercel.app/

Built with **Next.js** (JavaScript, no TypeScript) and **Tailwind CSS**.
The code is intentionally simple and commented line by line, so it is easy to read and edit.

## Files (only these matter)

| File | What it does |
| --- | --- |
| `app/page.js` | The whole page: your data (projects, jobs, skills) at the top, design below |
| `app/layout.js` | Outer frame: page title, description, global styles import |
| `app/globals.css` | Tailwind loading + smooth scroll + one simple fade animation |
| `tailwind.config.js` | Tailwind settings: navy/accent colors, fonts, which files to scan |
| `postcss.config.js` | Tells the build tool to run Tailwind |
| `next.config.js` | Next.js settings (empty = defaults, on purpose) |
| `package.json` | Project name, commands (`dev`, `build`, `start`), package list |

## Run on your computer

```bash
npm install   # download packages (first time only)
npm run dev   # start local server, then open http://localhost:3000
```

## Edit content

Open `app/page.js`. At the top you will find simple lists:
`profile`, `highlights`, `strengths`, `techGroups`, `jobs`, `projects`.
Change the text inside the quotes, save the file. That is all.

- Add a project: copy one project block in the `projects` list, paste it, change the text.
- Change a color: edit `navy` / `accent` in `tailwind.config.js`.

## Deploy (Vercel)

This repo is connected to the Vercel project `fahad-hussain`.
**Every push to the `main` branch auto-deploys** to https://fahad-hussain-xi.vercel.app/

Important one-time setting: in Vercel → Project → Settings → General,
**Framework Preset must be `Next.js`** (not "Other"), Root Directory `./`,
no custom Build Command. After that, pushes deploy automatically.

Check a production build locally before pushing:

```bash
npm run build
```
