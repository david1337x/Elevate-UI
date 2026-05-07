# Elevate UI — Designer Portfolio

An ultra-premium, futuristic UI/UX designer portfolio built with React, Vite, Tailwind CSS v4, Framer Motion, and GSAP.

## Features

- **Cinematic hero** with GSAP split-text animation, aurora orbs, mouse-tracking glow, floating geometric shapes, and holographic UI cards
- **Glassmorphism design system** — dark futuristic aesthetic with violet/cyan/emerald palette
- **Lenis smooth scroll** integrated with GSAP ScrollTrigger
- **10 fully-animated sections**: Hero, Navbar, About, Services, Work (case studies), Process timeline, Skills constellation, Testimonials carousel, Contact form, Footer
- **Custom cursor** with magnetic hover effect
- **Fully responsive** — mobile-first with fullscreen mobile menu
- **Zero Replit dependencies** — runs anywhere

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite 7 |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion + GSAP 3 |
| Smooth scroll | Lenis |
| Routing | Wouter |
| Icons | Lucide React + React Icons |
| UI primitives | Radix UI (via shadcn/ui) |
| State/data | TanStack Query |

## Getting Started

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm 9+ (comes with Node.js)

### Installation

```bash
# Clone or unzip the project, then:
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173` with hot module replacement.

### Production Build

```bash
npm run build
```

Output goes to `dist/`. Preview the build:

```bash
npm run preview
```

### Type Check

```bash
npm run typecheck
```

## Project Structure

```
alex-chen-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Hero.tsx          # Animated hero with GSAP + Framer Motion
│   │   ├── Navbar.tsx        # Glassmorphic sticky nav with hide-on-scroll
│   │   ├── About.tsx         # Bento grid + animated counters
│   │   ├── Services.tsx      # 8-card service grid with glow effects
│   │   ├── Work.tsx          # Case study cards with mouse spotlight
│   │   ├── Process.tsx       # Vertical timeline with glowing nodes
│   │   ├── Skills.tsx        # SVG constellation with tool orbs
│   │   ├── Testimonials.tsx  # Auto-rotating cinematic carousel
│   │   ├── Contact.tsx       # Floating-label form with animated borders
│   │   ├── Footer.tsx        # Massive display typography footer
│   │   ├── CustomCursor.tsx  # Custom cursor with magnetic hover
│   │   └── ui/               # shadcn/ui component library
│   ├── hooks/
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   ├── lib/
│   │   └── utils.ts          # cn() utility
│   ├── pages/
│   │   ├── home.tsx          # Main portfolio page
│   │   └── not-found.tsx     # 404 page
│   ├── App.tsx               # Root — Lenis + GSAP setup, routing
│   ├── index.css             # Tailwind v4 + CSS custom properties
│   └── main.tsx              # React DOM entry point
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── postcss.config.js
└── README.md
```

## Customization

### Personal info
Edit the data arrays at the top of each component:
- `src/components/Hero.tsx` — name, tagline, social links
- `src/components/About.tsx` — stats, bio text, location
- `src/components/Work.tsx` — `projects` array (name, description, results, tools)
- `src/components/Services.tsx` — `services` array
- `src/components/Testimonials.tsx` — `testimonials` array
- `src/components/Contact.tsx` — email, location

### Color palette
The design uses three accent colors defined in `src/index.css`:
- **Violet** — `#7c3aed` (primary brand color)
- **Cyan** — `#06b6d4` (secondary accent)
- **Emerald** — `#10b981` (success / availability)

### Fonts
Loaded from Google Fonts in `index.html`:
- **Space Grotesk** — headings (`font-display`)
- **Inter** — body text (`font-sans`)

## Notes

- **Tailwind CSS v4** — this project uses Tailwind v4 which is configured entirely through `src/index.css` using `@theme inline {}`. There is no `tailwind.config.js` — the CSS file _is_ the config. The `postcss.config.js` is included for compatibility with non-Vite tooling; the Vite plugin handles everything during `npm run dev` and `npm run build`.
- **Custom cursor** is disabled on touch devices automatically (Framer Motion only activates on pointer events).
- **Fonts** require an internet connection; for fully offline use, download and self-host the fonts.
