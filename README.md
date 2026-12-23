# Science Scientist

An interactive, 3D learning application that teaches **parameterized complexity** and **kernelization** from zero, so you can understand the topic deeply, explain it clearly, and answer questions about it with confidence.

Runs **locally only** in your browser. No hosting, no accounts, no tracking, and no external network requests.

---

## What You Will Learn

The app assumes no prior knowledge. Every technical term and abbreviation is spelled out, explained in plain English, and available as a hover definition and in the built-in glossary.

| Chapter | Topic                                                                                                                                                                |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0       | **Foundations**: algorithms, running time, Big-O notation, graphs, P, NP (Nondeterministic Polynomial time), and NP-hardness                                         |
| 1       | **The core insight**: isolating the hard part of a problem in a parameter _k_                                                                                        |
| 2       | **Formal foundations**: parameterized problems, FPT (Fixed-Parameter Tractable), and XP (slice-wise polynomial)                                                      |
| 3       | **FPT techniques**: bounded search trees, iterative compression, color coding, treewidth and dynamic programming                                                     |
| 4       | **Kernelization**: definitions, the FPT ⇔ kernel theorem, Buss's kernel, crown decomposition, LP-based kernels, the sunflower lemma                                  |
| 5       | **Hardness and lower bounds**: parameterized reductions, the W-hierarchy, ETH and SETH (the Exponential Time Hypothesis and its Strong version), kernel lower bounds |
| 6       | **The frontier**: Turing kernels, lossy kernels, structural parameters                                                                                               |
| 7       | **Mastery**: explain-it-back prompts, quizzes, flashcards, and a final assessment                                                                                    |

## Features

- **3D scroll journey** built with Babylon.js, using a subtle, low-contrast palette
- **Interactive tools**: a kernelization sandbox, a 3D branching tree, a runtime comparison, and a composition demo
- **Real, tested algorithms** behind every interactive
- **Dark / light mode** that follows your system preference and remembers your choice
- **Hover typography**: text shifts to an elegant serif with a soft red glow, without moving the layout
- **A fully 3D spider** with realistic anatomy and an alternating tetrapod gait that wanders across the page at random times (can be switched off in Settings)
- **Accessible**: keyboard navigation, screen-reader support, and respect for reduced-motion preferences

## Requirements

| Tool    | Version                                                   |
| ------- | --------------------------------------------------------- |
| Node.js | 26 LTS ("Lithium"), see `.nvmrc`                          |
| npm     | 11.10 or newer                                            |
| Browser | A current version of Chrome, Edge, or Firefox with WebGL2 |

## Getting Started

```bash
# Install dependencies (exact versions pinned in package-lock.json)
npm install

# Start the local dev server (opens http://localhost:5173)
npm run dev
```

## Scripts

| Command                  | What it does                                                |
| ------------------------ | ----------------------------------------------------------- |
| `npm run dev`            | Start the local development server with hot reload          |
| `npm run build`          | Type-check, then create a production build in `dist/`       |
| `npm run preview`        | Serve the production build locally at http://localhost:4173 |
| `npm run typecheck`      | Run the TypeScript compiler in check-only mode              |
| `npm run lint`           | Lint all code with ESLint                                   |
| `npm run lint:fix`       | Lint and automatically fix what can be fixed                |
| `npm run format`         | Format all files with Prettier                              |
| `npm run format:check`   | Verify formatting without changing files                    |
| `npm test`               | Run the test suite once                                     |
| `npm run test:watch`     | Run tests in watch mode                                     |
| `npm run coverage`       | Run tests with a coverage report and thresholds             |
| `npm run security:audit` | Check dependencies for known vulnerabilities                |
| `npm run check`          | Type-check, lint, format check, and test in one step        |

## Tech Stack

- **[Vite 8](https://vite.dev)**: dev server and build tool (Rolldown bundler)
- **[TypeScript 6](https://www.typescriptlang.org)**: strict mode, no UI framework
- **[Babylon.js 9](https://www.babylonjs.com)**: 3D rendering
- **[KaTeX](https://katex.org)**: math typesetting
- **[Vitest 5](https://vitest.dev)**: unit tests and coverage
- **[ESLint 10](https://eslint.org)** with **typescript-eslint**, plus **[Prettier](https://prettier.io)**
- Self-hosted fonts via **Fontsource**: Inter, Cormorant Garamond, JetBrains Mono

## Project Structure

```text
Science-Scientist/
├── public/              Static assets served as-is (favicon)
├── src/
│   ├── main.ts          Application entry point
│   ├── core/            App bootstrap, theme, settings, storage, DOM and math helpers
│   ├── styles/          Design tokens, typography, hover glow, layout, components
│   ├── content/         All teaching material, glossary, and references
│   ├── render/          Turns content into the page (chapters, nav, glossary, settings)
│   ├── scene/           Babylon.js 3D scroll journey
│   ├── spider/          3D spider model, leg inverse kinematics, gait, and controller
│   ├── algorithms/      Graph algorithms and kernelization rules
│   ├── interactives/    Interactive teaching tools
│   └── quiz/            Quizzes, flashcards, and progress tracking
├── tests/               Unit tests for algorithms and the quiz engine
├── index.html           Page shell with Content-Security-Policy
└── (config files)       Vite, TypeScript, ESLint, Prettier, EditorConfig, npm
```

## Security

This project is built to be safe by default:

- **Strict Content-Security-Policy**: only the app's own scripts can run; no inline scripts and no `eval`
- **No HTML injection**: `innerHTML` and similar APIs are banned by lint rules; all DOM is built with safe APIs
- **Local only**: the dev and preview servers bind to `localhost` and send hardened security headers
- **Supply-chain protection**: exact version pinning, a committed lockfile, dependency install scripts disabled, and a 7-day minimum package age
- **Secrets never committed**: `.gitignore` blocks GPG keys, YubiKey exports, SSH keys, certificates, and `.env` files

## Accuracy and Sources

All definitions, theorems, and bounds are checked against the standard references in the field, including:

- M. Cygan, F. V. Fomin, Ł. Kowalik, D. Lokshtanov, D. Marx, M. Pilipczuk, M. Pilipczuk, S. Saurabh. _Parameterized Algorithms_. Springer, 2015.
- F. V. Fomin, D. Lokshtanov, S. Saurabh, M. Zehavi. _Kernelization: Theory of Parameterized Preprocessing_. Cambridge University Press, 2019.
- R. G. Downey, M. R. Fellows. _Fundamentals of Parameterized Complexity_. Springer, 2013.
- J. Flum, M. Grohe. _Parameterized Complexity Theory_. Springer, 2006.

The full reference list is available inside the app.

## License

Copyright © 2026. All rights reserved.