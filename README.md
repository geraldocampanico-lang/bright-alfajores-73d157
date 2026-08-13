# Mente & Corpo

Mente & Corpo is a responsive wellbeing check-in built for Netlify. It turns a visitor's current energy level into a short, practical routine of breathing, gentle movement, and mindful attention.

The interface is written in European Portuguese and offers three adaptive paths: low energy, balanced energy, and very elevated energy. Each result includes suggested timing, step-by-step activities, and a reminder that the guide is not a replacement for professional care.

## Key Technologies

- [TanStack Start](https://tanstack.com/start) and React 19
- TypeScript
- Tailwind CSS 4 with custom CSS
- Lucide React icons
- Vite
- Netlify's TanStack Start integration

## Run Locally

Requirements: Node.js 22 and pnpm.

```bash
pnpm install
pnpm dev
```

Open the local URL printed by Vite. To run with Netlify's local environment, use:

```bash
netlify dev --port 8889
```

## Project Structure

- `src/components/RoutinePlanner.tsx` contains the interactive check-in and routine content.
- `src/styles.css` contains the visual system, responsive layout, and motion.
- `src/routes/` contains the TanStack Start routes and page metadata.
- `netlify.toml` defines the deployment output and development configuration.

## Important Note

The routines provide general wellbeing guidance only. They are not medical advice and do not replace assessment or support from a qualified health professional.
