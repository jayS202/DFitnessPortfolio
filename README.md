# D-Fitness website

React + Vite site for D-Fitness, Hassan, Karnataka.

## Run it

Requires [Node.js](https://nodejs.org) 20 or newer.

```powershell
npm install      # first time only
npm run dev      # start the dev server, then open http://localhost:5173
```

Other commands:

| Command | What it does |
|---|---|
| `npm run build` | Production build into `dist/` — upload that folder to any static host |
| `npm run preview` | Serve the production build locally to check it |
| `npm run lint` | Check the code with oxlint |

## Editing content

All business details live in **`src/data/site.js`** — contact details, opening hours,
social links, programs, coaches, testimonials and images. Anything set to `null`
shows on the page as a dashed **"To add: …"** placeholder; fill it in and it becomes
real content (a phone number becomes a tap-to-call link, an email a mailto link, and so on).

- **Programs:** set `confirmed: true` to remove the "Availability to confirm" badge, or delete programs you don't offer.
- **Coaches:** add `name`, `role` and an `image` URL for each real coach.
- **Member stories:** add real quotes (with permission) to `testimonials` and the section appears automatically.
- **Prices:** membership currently says "Ask about membership" — edit `src/components/sections/Membership.jsx` to publish real plans.

## Project layout

```
src/
  data/site.js           ← edit content here
  styles/global.css      ← design tokens (colours, type) and all styles
  App.jsx                ← page order
  components/
    sections/            ← Hero, Programs, Approach, Coaches, Stories, Membership, Join, Footer
    Header.jsx           ← nav + mobile menu
    Loader.jsx           ← loading veil
    Stack.jsx            ← sticky "stacking" sections
    ChequerSeam.jsx      ← chequered dissolve between sections
    ContourCanvas.jsx    ← animated contour-line backgrounds
    Reveal.jsx, ui.jsx, Plate.jsx
  motion/                ← spring, shared animation loop, scroll + reveal helpers
legacy/index.html        ← the original single-file version, kept for reference
```

Colours and fonts are CSS variables at the top of `src/styles/global.css`
(e.g. `--raw-lime-400` is the accent). Animations respect the visitor's
"reduce motion" setting.
