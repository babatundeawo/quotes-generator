<h1 align="center">Quotes Generator</h1>
<p align="center">A fresh, well-sourced quote one tap away. Fast, offline-ready and installable.</p>

## Features
- Random quotes with a **New quote** button (no repeats until all have been shown)
- Copy and Share buttons, keyboard shortcuts (N or Space)
- Light and dark themes, reduced-motion support, installable PWA that works offline

## Adding quotes
Edit `site/quotes.js`. Each line is `["Quote text","Author, source"],`.

## Structure
- `site/` the website (plain HTML, CSS, JavaScript; no build step)
- `.github/workflows/deploy.yml` publishes `site/` to GitHub Pages
- `docs/DEPLOYMENT.md` how to publish and update

## Credits
Quotes are public-domain or short attributed sayings. Wording of ancient texts varies by translation. No external fonts, icons or libraries.
