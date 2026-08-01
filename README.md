# Nexus — Digital Agency Site

A visually rich, animation-heavy marketing site built with React and Three.js. Full-viewport 3D hero scene, scroll-driven motion, and a custom cursor — built as a single-page experience with Vite.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-r170-000000?logo=three.js&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/status-private-lightgrey)

---

## Tech Stack

| Layer | Tools |
|---|---|
| **Framework** | [React 18](https://react.dev/), bundled with [Vite 5](https://vitejs.dev/) |
| **3D / Graphics** | [Three.js](https://threejs.org/), [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber), [@react-three/drei](https://github.com/pmndrs/drei), [@react-three/postprocessing](https://github.com/pmndrs/react-postprocessing) |
| **Animation** | [GSAP](https://gsap.com/) (+ ScrollTrigger), [Framer Motion](https://www.framer.com/motion/), [Lenis](https://github.com/darkroomengineering/lenis) (smooth scroll) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/), PostCSS, Autoprefixer |
| **Linting** | [ESLint 9](https://eslint.org/) (flat config) — React, hooks, jsx-a11y rules |
| **Formatting** | [Biome](https://biomejs.dev/) — formatter only (ESLint owns linting, no overlap) |
| **Testing** | [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) (jsdom) |
| **Git hooks** | [Husky](https://typicode.github.io/husky/) + [lint-staged](https://github.com/lint-staged/lint-staged) |
| **Secret scanning** | [gitleaks](https://github.com/gitleaks/gitleaks) (pre-commit), [TruffleHog](https://github.com/trufflesecurity/trufflehog) (pre-push) |
| **Code quality (CI)** | [SonarQube](https://www.sonarsource.com/products/sonarqube/) (config only, needs a server/token) |
| **Code graph** | [code-review-graph](https://pypi.org/project/code-review-graph/) — structural graph over MCP for AI-assisted review |

---

## Features

- **3D hero scene** (`src/components/3d/HeroScene.jsx`) — particles, floating geometry, dynamic lights via `@react-three/fiber`
- **Custom cursor** with hover states, desktop-only
- **Scroll-driven animations** — GSAP ScrollTrigger + Lenis smooth scroll
- **Loading screen** with progress state
- **Full marketing page**: Hero, About, Services, Portfolio, Process, Stats, Testimonials, CTA, Footer, Navigation

---

## Project Structure

```
website/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── 3d/
│   │   │   └── HeroScene.jsx        # Three.js hero scene
│   │   ├── sections/                # One component per page section
│   │   │   ├── About.jsx
│   │   │   ├── CTA.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Portfolio.jsx
│   │   │   ├── Process.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── Stats.jsx
│   │   │   └── Testimonials.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── LoadingScreen.jsx
│   │   └── Navigation.jsx
│   ├── test/
│   │   └── setup.js                 # Vitest + jest-dom setup
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── scripts/
│   └── check-three-dupes.js         # fails the push if `three` resolves to >1 version
├── eslint.config.js
├── biome.json
├── vite.config.js
├── tailwind.config.js
└── sonar-project.properties
```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) 18+ and npm

### Install & run

```bash
npm install
npm run dev        # start the dev server
```

Open the printed local URL in your browser.

---

## Available Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run analyze` | Production build with a bundle-size visualizer (`stats.html`) |
| `npm run lint` | Run ESLint |
| `npm run format` | Format the codebase with Biome |
| `npm run format:check` | Check formatting without writing |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:coverage` | Run tests with coverage (lcov, feeds SonarQube) |
| `npm run check:three-dupes` | Fail if more than one `three` version is resolved in `node_modules` |
| `npm run audit` | `npm audit` at `high` severity and above |

---

## Code Quality & Git Hooks

This repo enforces quality gates automatically via Husky:

**Pre-commit**
1. `lint-staged` — ESLint (`--fix`) + Biome format on staged files
2. `gitleaks protect --staged` — blocks commits containing secrets

**Pre-push**
1. `npm test` — full Vitest suite
2. `npm run check:three-dupes` — catches silent Three.js/WebGL breakage from duplicate `three` versions (a common footgun with `@react-three/fiber` + `drei` + `postprocessing`)
3. `trufflehog git` — deeper secret scan across recent history
4. `npm run audit` — dependency vulnerability check

**Three.js-specific ESLint note:** `react/no-unknown-property` is disabled for `src/components/3d/**` — react-three-fiber's JSX intrinsics (`mesh`, `args`, `intensity`, …) aren't DOM attributes, and the default React lint rules don't know about them.

**SonarQube:** `sonar-project.properties` is checked in, but no server/token is configured. Set `SONAR_HOST_URL` and `SONAR_TOKEN` and run `sonar-scanner` once you have a server or SonarCloud project.

---

## AI-Assisted Code Review

This project has a [code-review-graph](https://pypi.org/project/code-review-graph/) knowledge graph (`.mcp.json`, `.claude/`) that gives Claude Code structural context — callers, dependents, impact radius — instead of grepping files. It auto-updates via Husky/Claude Code hooks on every commit and file edit.
