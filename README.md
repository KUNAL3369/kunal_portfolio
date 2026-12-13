# Kunal Prabhakar Portfolio

Live at https://kunal3369.github.io/kunal_portfolio/

This repository serves the deployed portfolio from the `main` branch root.

## Structure

- `/index.html`, `/assets`, `/pp.JPG`, `/Kunal_Prabhakar_Applied_AI_Engineer_Resume.pdf` — production build output (what GitHub Pages serves)
- `/web` — React source (Vite + React 19 + Tailwind CSS v4)

## Making changes

```bash
cd web
npm install
npm run dev        # local dev server
npm run lint       # oxlint check
npm run build      # builds to web/dist
```

To deploy, copy the contents of `web/dist` to the repository root, commit, and push:

```bash
Copy-Item web/dist/* . -Recurse -Force
git add -A
git commit -m "deploy: <description>"
git push
```

GitHub Pages rebuilds automatically from the `main` branch root.
