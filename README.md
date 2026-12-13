<div align="center">

# 🧠 Kunal Prabhakar Portfolio

**Applied AI Engineer portfolio showcasing LLM applications, RAG workflows, evaluation systems, and interactive architecture case studies.**

Built to present real engineering projects, architecture decisions, and a public-safe résumé for technical recruiters and hiring managers using React 19, TypeScript, and Vite.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-brightgreen?style=for-the-badge)](https://kunal3369.github.io/kunal_portfolio/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Deployed on GitHub Pages](https://img.shields.io/badge/Deployed%20on-GitHub%20Pages-181717?style=for-the-badge&logo=github&logoColor=white)](https://kunal3369.github.io/kunal_portfolio/)

</div>

---

## ⚡ Try It Right Now

No setup. No sign-up. Just click and explore.

| | |
|---|---|
| 🌐 **Live URL** | https://kunal3369.github.io/kunal_portfolio/ |

---

## 🧠 The Problem It Solves

Standard developer portfolios rely on static project cards that hide system boundaries, trade-offs, and evaluation practices. Recruiters and engineering managers need immediate access to architecture flows, verified project scope, and a public-safe résumé without hunting across tabs.

- Presents three flagship systems (**ChangeGuard AI**, **OpsBridge AI**, and **AI-Gateway**) with clear architecture flows and GitHub links.
- Separates core engineering skills from AI-assisted development tools and keeps simulated execution clearly labeled.
- Provides an in-browser résumé preview modal and direct PDF download with private phone details removed.

---

## 🔥 Key Highlights

- **Flagship System Showcase**: Sticky, scroll-linked showcase cards with expandable architecture deep dives (`decisions`, `flow`, `tradeoffs`, `future`).
- **Hash-Routed Case Studies**: Dedicated routes (`#/case-study/changeguard`, `#/case-study/opsbridge`, `#/case-study/aigateway`) with Previous / Next navigation.
- **Engineering Artifact Previews**: Field-level invoice comparison diff view, simulated execution audit record, and TypeScript SDK inference snippet.
- **Public-Safe Résumé Modal**: Accessible `role="dialog"` PDF previewer (`Escape` to close) paired with one-click PDF download and clipboard email copy.
- **Accessible & Reduced-Motion Aware**: Keyboard `:focus-visible` outlines, `aria-live="polite"` status feedback, and `prefers-reduced-motion` fallbacks.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎯 **Hero & Portrait** | Mouse-parallax hero with orbit rings, cycling CTA highlights, and one-click email copy |
| 🧩 **Flagship Systems** | Interactive showcase for ChangeGuard AI, OpsBridge AI, and AI-Gateway |
| 📖 **Case Study Pages** | Deep-dive problem statements, architecture flows, trade-offs, and Prev/Next links |
| 🛠️ **Technical Skills** | Categorized skill badges with per-technology icon scaling and hover highlights |
| 💼 **Experience & Education** | Timeline for Cyber Sahayak and Vignan University plus M.Tech and B.Tech credentials |
| 📄 **Résumé Preview Modal** | In-browser PDF preview and direct download served from `web/public` |
| 📬 **Contact & Form** | Client-validated message form opening a pre-filled `mailto:` draft plus social links |

---

## 🏗️ How It Works

```
Visitor opens /kunal_portfolio/
        │
        ▼
Hash Router (useHashRoute in web/src/lib/router.ts)
        ├── #/                      → Home (Hero, Systems, Research, Experience, Projects, Skills, Contact)
        ├── #/case-study/:id        → CaseStudyPage (changeguard | opsbridge | aigateway)
        ├── #/now                   → NowPage (current focus snapshot)
        └── #/writing               → WritingPage (draft engineering notes)
```

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19, TypeScript, Vite 8 |
| Styling | Tailwind CSS v4, CSS custom properties (dark/light theme) |
| Motion | Framer Motion (`useScroll`, `useTransform`, `useSpring`, `useReducedMotion`) |
| Icons | Lucide React, React Icons |
| Linting | oxlint (`npm run lint`) |
| Deployment | GitHub Pages (static output copied from `web/dist` to `main` branch root) |

---

## 🚀 Run Locally

```bash
git clone https://github.com/KUNAL3369/kunal_portfolio.git
cd kunal_portfolio/web
npm install
npm run dev
```

No `.env` variables are required. Open [http://localhost:5173/kunal_portfolio/](http://localhost:5173/kunal_portfolio/) and you're in.

To build and sync production output to the repository root:

```bash
cd web
npm run lint
npm run build
cd ..
Copy-Item web/dist/* . -Recurse -Force
```

---

## 🎯 Why This Project Matters

- Demonstrates disciplined frontend architecture with typed content models in `web/src/data/content.ts` and zero backend dependencies.
- Enforces strict privacy hygiene by serving a sanitized public résumé PDF without private phone numbers or `tel:` link annotations.
- Preserves accessible keyboard navigation, reduced-motion support, and responsive layouts across desktop and mobile viewports.

---

## 🔮 Planned Improvements

- [ ] Add real UI and CLI screenshots inside `screenshots/` for each flagship project.
- [ ] Publish completed technical articles on the `#/writing` page.
- [ ] Add automated Playwright CI checks on pull requests.

---

## 📬 Let's Connect

🟢 **Open to:** Applied AI Engineer · LLM Applications · RAG & Agentic Workflows · AI Evaluation & Full-Stack AI Roles

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Kunal%20Prabhakar-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/prabhakarkunal/)
[![Email](https://img.shields.io/badge/Email-kunal.prabhakar3082%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:kunal.prabhakar3082@gmail.com)

---

<div align="center">

⭐ **Found this useful? Star the repo - it helps others discover it.**

</div>
