# Studio Nova — Multi-Client Showcase

A responsive single-page React app that presents four fictional client websites as
tabbed previews. Built for a digital agency aesthetic: a clean white canvas, a dark
navy (`#0f172a`) navigation bar, and a bottom metrics bar with proof-point stats.

Each client renders a fully self-contained preview — a unique hero section, a
3-column features row, and a call-to-action button — themed with its own colors,
fonts, and corner styling.

## The four clients

| Tab | Type | Look & feel |
| --- | --- | --- |
| **Sweet Crumbs** | Bakery | Warm pinks & cream, playful *Pacifico* display font, soft rounded corners |
| **Sterling & Associates** | Law firm | Deep navy & gold, elegant *Playfair Display* serif, sharp edges |
| **PeakForm** | Fitness brand | Dark UI with energetic green/lime, bold *Poppins* |
| **Nexify** | Tech startup | Midnight indigo & cyan, modern *Space Grotesk* |

## Features

- **Tabbed navigation** — top navy nav bar with the four client tabs and an
  animated underline indicator that slides to the active tab.
- **Smooth transitions** — each preview fades and slides in via CSS keyframes
  when its tab is selected (respects `prefers-reduced-motion`).
- **Per-client theming** — themes are defined as CSS custom properties in
  [src/clients.js](src/clients.js) and applied inline on the showcase wrapper, so
  every nested element re-themes automatically.
- **Bottom metrics bar** — agency-wide stats such as "30% faster load time" and
  "15% engagement boost".
- **Fully responsive** — fluid `clamp()` typography; the features grid collapses
  3 → 2 → 1 columns and the nav stacks on mobile.

## Tech stack

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)
- Plain CSS (custom properties + Google Fonts) — no UI framework

## Getting started

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# production build
npm run build

# preview the production build locally
npm run preview
```

## Project structure

```
.
├── index.html               # entry HTML + Google Fonts
├── src/
│   ├── main.jsx             # React entry point
│   ├── App.jsx              # layout + active-tab state
│   ├── clients.js           # client data, themes, and metrics
│   ├── index.css            # all styling (shell + themed showcase)
│   └── components/
│       ├── NavBar.jsx       # navy nav with animated tab indicator
│       ├── ClientShowcase.jsx  # hero + 3 features + CTA
│       └── MetricsBar.jsx   # bottom stats bar
└── README.md
```

## Customizing

To add or edit a client, update the `clients` array in
[src/clients.js](src/clients.js). Each entry supplies its `theme` tokens (colors,
fonts, border radius), `hero` copy, and three `features`. No CSS changes are needed
for a new client — the showcase reads everything from the data.
