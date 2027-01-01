# Divy Patel, frontend developer

My portfolio: a single quiet page, off-white with one accent colour and a flat drawing for each project.

Live at https://divy.is-a.dev

## How it is built

- React 18 with Create React App (`react-scripts`).
- `src/components/Drawings.js` holds the drawings, as inline SVG.
- `src/styles/index.css` is the design: tokens at the top, then the page in reading order. The font is Instrument Sans, self-hosted through Fontsource.
- The contact form sends through EmailJS (`src/components/Contact.js`). Contact details and the CV are shared on request, so keep them out of this repository.

## Working on it

```bash
npm install
npm start        # http://localhost:3000
npm run build    # production build in build/
```

## Deploying

Every push to `main` builds the site and publishes `build/` to the `Deployment` branch (`.github/workflows/deploy.yml`), which GitHub Pages serves. `npm run deploy` does the same from a laptop.
