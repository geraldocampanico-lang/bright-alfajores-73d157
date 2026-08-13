# Mente & Corpo — Agent Guide

## Project Overview

Mente & Corpo is a Portuguese-language, single-page wellbeing application. Visitors select their current energy level and generate a short routine combining breathing, gentle movement, and mindful attention. The experience is educational and includes a visible reminder that it does not replace clinical support.

## Technology

- TanStack Start with React 19 and file-based routing
- TypeScript in strict mode
- Tailwind CSS 4 with a custom global CSS design system
- Lucide React for interface icons
- Vite and the Netlify TanStack Start plugin

## Architecture

```text
src/
├── components/
│   └── RoutinePlanner.tsx  # Mood selection, routine data, and result rendering
├── routes/
│   ├── __root.tsx          # HTML shell, metadata, language, and global styles
│   └── index.tsx           # Home route rendering the planner
├── router.tsx              # TanStack Router configuration
└── styles.css              # Tokens, layout, motion, and responsive styling
public/                     # Static site assets
netlify.toml                # Netlify build and local development settings
```

## Coding Conventions

- Use PascalCase for React components and camelCase for functions and local state.
- Keep routine content typed and colocated in `RoutinePlanner.tsx` unless it grows enough to justify a dedicated data module.
- Use Lucide icons rather than emoji or custom icon fonts.
- Add visual styling through semantic class names in `src/styles.css`; reuse the existing CSS variables for colour and typography.
- Preserve keyboard focus styles, semantic landmarks, ARIA state, and reduced-motion support.
- Keep all visitor-facing copy in European Portuguese (`pt-PT`).

## Design Decisions

- The interface uses an organic editorial direction rather than standard dashboard cards.
- Instrument Serif is the display face and DM Sans is the body face, loaded through the global stylesheet.
- Each energy level maps to a deliberately restrained routine. High-energy guidance avoids intense exercise and includes a clinical-support reminder.
- The application stores no personal information and has no server-side persistence.

## Commands

- `pnpm dev` starts the Vite development server.
- `pnpm build` creates the production bundle used by Netlify.

Do not commit generated build output. Netlify publishes `dist/client` according to `netlify.toml`.
