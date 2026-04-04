# Nicolás Betancur — Organizational Psychologist

![CI](https://github.com/mateobetancurb/nico-web-site/actions/workflows/ci.yml/badge.svg?branch=main)

Single-page marketing site for **Nicolás Betancur**, an organizational psychologist based in Medellín, Colombia. The UI is entirely in Spanish (`lang="es"`) and content is organized as in-page sections linked from a fixed header — no client-side router.

**Live site:** [nicolasbetancur.com](https://nicolasbetancur.com/)

---

## Technology Stack

| Layer    | Technology                                                                  | Version     |
| -------- | --------------------------------------------------------------------------- | ----------- |
| UI       | React, TypeScript                                                           | 19.x, ~5.9 |
| Build    | Vite                                                                        | 8.x         |
| Styling  | Tailwind CSS (`@tailwindcss/vite`)                                          | 4.x         |
| Icons    | Lucide React                                                                | 1.x         |
| Compiler | React Compiler via `@rolldown/plugin-babel` + `babel-plugin-react-compiler` | —           |
| Quality  | Oxlint, Oxfmt                                                              | —           |
| Runtime  | Node.js (LTS recommended), pnpm                                            | ≥ 25, 10    |

Path alias: `@` → `src` (configured in `vite.config.ts`).

---

## Architecture

```
┌──────────────────────────────────────────────────┐
│                    index.html                     │
│          (SEO meta, Open Graph, JSON-LD)          │
└───────────────────────┬──────────────────────────┘
                        │
                   src/main.tsx
                        │
                    src/App.tsx
          ┌─────────────┼──────────────┐
          │             │              │
       SiteNav       <main>       SiteFooter
          │             │              │
          │    ┌────────┼────────┐     │
          │    │        │        │     │
          │  Home    About   Services  │
          │  Sections Sections Sections│
          │                    │       │
          │              Contact       │
          │              Sections      │
          │                            │
          └───── FloatingWhatsapp ─────┘
```

- **`src/App.tsx`** — Shell: skip link, `SiteNav`, `<main>` with four section blocks, `SiteFooter`, and `FloatingWhatsapp`.
- **Navigation** — Hash anchors (`#home`, `#home-intro`, `#services`, `#contact`) with `scroll-mt-*` for the fixed header. A mobile hamburger menu lives inside `SiteNav`.
- **Section feature folders** under `src/components/`:
  - **`home/`** — Hero, intro, credentials, specializations, and CTA.
  - **`about/`** — Profile and professional positioning.
  - **`services/`** — Organizational psychology services with pricing packages.
  - **`contact/`** — Consultation form with client-side validation, FAQ data, helpers.
  - **`layout/`** — `SiteNav`, `SiteFooter`, `FloatingWhatsapp`, shared nav config.
- **`src/config/contact.ts`** — WhatsApp phone number (E.164) and pre-filled message for the floating CTA.
- **`src/index.css`** — Tailwind theme extensions, custom design tokens, and global typography.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v25+ (recent LTS recommended)
- [pnpm](https://pnpm.io/installation) v10+

### Installation

```bash
git clone git@github.com:mateobetancurb/nico-web-site.git
cd nico-web-site
pnpm install
```

### Development

```bash
pnpm dev          # Start Vite dev server
```

### Build & Preview

```bash
pnpm build        # TypeScript check + production build
pnpm preview      # Serve the production build locally
```

---

## Project Structure

```
.
├── public/
│   ├── favicon.svg
│   ├── photos/              # Optimized images (WebP)
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── main.tsx             # Entry point
│   ├── App.tsx              # Root component (shell)
│   ├── index.css            # Global styles & Tailwind config
│   ├── config/
│   │   └── contact.ts       # WhatsApp number & prefill message
│   └── components/
│       ├── home/
│       │   ├── HomeSections.tsx
│       │   ├── HomeHero.tsx
│       │   ├── HomeIntro.tsx
│       │   ├── HomeCredentials.tsx
│       │   ├── HomeSpecializations.tsx
│       │   └── HomeCta.tsx
│       ├── about/
│       │   └── AboutSections.tsx
│       ├── services/
│       │   └── ServicesSections.tsx
│       ├── contact/
│       │   ├── ContactSections.tsx
│       │   ├── data.ts
│       │   ├── types.ts
│       │   └── utils.ts
│       └── layout/
│           ├── SiteNav.tsx
│           ├── SiteFooter.tsx
│           ├── FloatingWhatsapp.tsx
│           └── utils.ts
├── docs/                    # Project documentation
│   ├── ci.md
│   └── wcag-2.2-aa-checklist.md
├── .github/
│   ├── workflows/ci.yml
│   └── CODEOWNERS
├── index.html               # HTML shell (SEO, structured data)
├── vite.config.ts
├── package.json
└── pnpm-lock.yaml
```

---

## Key Features

- **Responsive layout** with a glass-style fixed nav and a "Reservar cita" shortcut to `#contact`.
- **Accessibility first** — skip-to-content link, visible focus rings, ARIA attributes on mobile menu, reduced-motion support. See [`docs/wcag-2.2-aa-checklist.md`](docs/wcag-2.2-aa-checklist.md) for the full WCAG 2.2 AA checklist.
- **Contact form** with field-level validation and blur feedback (submission is UI-only — wire `handleSubmit` in `ContactSections.tsx` when a backend is ready).
- **WhatsApp CTA** — persistent floating button and per-package deep links. Tune copy and number in `src/config/contact.ts`.
- **SEO** — meta tags, Open Graph, Twitter Card, JSON-LD structured data (`ProfessionalService` + `Person`), canonical URL, `robots.txt`, and `sitemap.xml`.
- **React Compiler** — automatic memoization via `babel-plugin-react-compiler` for optimal re-render performance.

---

## Development Workflow

### Branching Strategy

| Branch | Purpose                            |
| ------ | ---------------------------------- |
| `main` | Production-ready code; CI-gated    |
| `dev`  | Active development and integration |

Feature work happens on `dev` (or short-lived branches off `dev`). Pull requests target `main` and must pass CI before merging.

### CI Pipeline

The GitHub Actions workflow (`.github/workflows/ci.yml`) runs on every push to `main` and on pull requests targeting `main`. It executes:

1. `pnpm run lint` — Oxlint static analysis
2. `pnpm run fmt:check` — Oxfmt formatting verification
3. `pnpm run build` — TypeScript type-check + Vite production build

If any step fails, the PR cannot be merged. See [`docs/ci.md`](docs/ci.md) for details.

### Run Checks Locally

```bash
pnpm lint         # Run Oxlint
pnpm lint:fix     # Auto-fix lint issues
pnpm fmt          # Format code with Oxfmt
pnpm fmt:check    # Verify formatting without writing
pnpm build        # Full type-check + build
```

---

## Coding Standards

- **TypeScript** — strict mode; prefer explicit types for component props and exported functions.
- **React** — functional components only; the React Compiler handles memoization automatically.
- **Styling** — Tailwind utility classes; design tokens and theme extensions in `src/index.css`.
- **Linting** — [Oxlint](https://oxc.rs/docs/guide/usage/linter) enforces code quality rules.
- **Formatting** — [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) enforces consistent style. Run `pnpm fmt` before committing.
- **Imports** — use the `@/` path alias for all imports from `src/`.
- **File organization** — feature-folder pattern under `src/components/`. Each section (home, about, services, contact, layout) is self-contained.

---

## Accessibility

This project targets **WCAG 2.2 AA** compliance. Key guardrails include:

- Semantic landmarks (`header`, `nav`, `main`, `footer`)
- Consistent heading hierarchy
- Keyboard-navigable interactive elements with visible focus indicators
- Form labels, error announcements via `aria-invalid` / `aria-describedby`
- Sufficient color contrast and minimum touch-target sizes
- `prefers-reduced-motion` support

The full checklist is maintained in [`docs/wcag-2.2-aa-checklist.md`](docs/wcag-2.2-aa-checklist.md).

---

## Contributing

1. Fork the repository and create a branch from `dev`.
2. Follow the [coding standards](#coding-standards) described above.
3. Run all checks locally before opening a PR:
   ```bash
   pnpm lint && pnpm fmt:check && pnpm build
   ```
4. Open a pull request targeting `main`. CI must pass before merging.
5. Keep commits short and descriptive.

---

## License

No license file is currently included. All rights reserved by the repository owner.
