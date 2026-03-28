# Nicolás Betancur — web site

Single-page marketing site for **Nicolás Betancur**, organizational psychologist (Spanish UI, `lang="es"`). Content is organized as in-page sections linked from a fixed header—no client-side router.

## Stack

| Layer    | Choice                                                                      |
| -------- | --------------------------------------------------------------------------- |
| UI       | React 19, TypeScript                                                        |
| Build    | Vite 8                                                                      |
| Styling  | Tailwind CSS 4 (`@tailwindcss/vite`)                                        |
| Icons    | Lucide React, Google Material Symbols (outlined)                            |
| Compiler | React Compiler via `@rolldown/plugin-babel` + `babel-plugin-react-compiler` |
| Quality  | Oxlint, Oxfmt                                                               |

Path alias: `@` → `src` (see `vite.config.ts`).

## Architecture

- **`src/App.tsx`** — Shell: skip link, `SiteNav`, `<main>` with four section blocks, `SiteFooter`, `FloatingWhatsapp`.
- **Navigation** — Hash anchors (`#home`, `#about`, `#services`, `#contact`) with `scroll-mt-*` for the fixed header. Mobile menu in `SiteNav`.
- **Sections** (feature folders under `src/components/`):
  - **`home/`** — Hero, intro, specializations, CTA (`HomeSections`).
  - **`about/`** — Profile and positioning (`AboutSections`).
  - **`services/`** — Organizational psychology services (`ServicesSections`).
  - **`contact/`** — Consultation form (client-side validation), FAQ data, helpers (`ContactSections`, `data.ts`, `types.ts`, `utils.ts`).
  - **`layout/`** — `SiteNav`, `SiteFooter`, `FloatingWhatsapp`, shared nav config (`utils.ts`).
- **`src/config/contact.ts`** — WhatsApp number (E.164-style string for `wa.me`) and optional pre-filled message for the floating button.

Design tokens and global styles live in `src/index.css` (Tailwind theme extensions, typography).

## Features

- Responsive layout with a glass-style fixed nav and “Reservar cita” shortcut to `#contact`.
- Accessibility: skip-to-content link, sensible focus rings, ARIA on the mobile menu.
- Contact form with field validation and blur feedback (submission is UI-only today—wire `handleSubmit` in `ContactSections.tsx` when a backend or email service is ready).
- Persistent **WhatsApp** CTA; tune copy and number in `src/config/contact.ts`.

## Scripts

Dependencies are managed with **pnpm** (`pnpm-lock.yaml` is committed).

```bash
pnpm install
pnpm dev         # Vite dev server
pnpm build       # Typecheck + production build
pnpm preview     # Serve the production build locally
pnpm lint        # Oxlint
pnpm lint:fix
pnpm fmt         # Oxfmt
pnpm fmt:check
```

(`pnpm <script>` runs the same scripts as `pnpm run <script>`.)

## Requirements

- Node.js compatible with the versions implied by `package.json` (recent LTS recommended).
- [pnpm](https://pnpm.io/installation)
