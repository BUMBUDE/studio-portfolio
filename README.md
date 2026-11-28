# Studio portfolio (working name: Bumbude Studios)

Portfolio site for an AI video studio — created & written by **Kaen**.
AI animation, AI UGC, AI video, edited UGC and YouTube edits.

Built with **React 18 + Vite**, React Router, GSAP (+ ScrollTrigger) and Three.js.

## Run it
Needs Node.js (comes with npm). First time only:

    npm install

Then:

- `npm run dev`: live dev server at http://localhost:5173 that reloads as you edit (also reachable from your phone on the same Wi-Fi)
- `npm run build`: builds the finished site into `dist/`, ready to upload to any host
- `npm run preview`: serves the built `dist/` site at http://localhost:4173 to check it before publishing

To host in a sub-folder (e.g. GitHub Pages at `/studio-portfolio/`), build with `BASE=/studio-portfolio/ npm run build`.

## Where to edit
**All content lives in `src/data/site.js`:**
- `SITE`: studio name, director name, email, WhatsApp, social links, Upwork link, intro video path
- `WORKS`: portfolio videos (`src: "assets/work/file.mp4"` or `youtube: "ID"`, plus `ratio` such as `"16:9"`, `"9:16"`, `"4:3"`)
- `REVIEWS`, `TIMELINE`, `TOOLS`, `SERVICES`, `SOCIAL_CARDS`, `MARQUEES`
- `PALETTES` / `CYCLE_MS`: which colour palettes cycle and how fast

Video and sound files go in `public/assets/` (for example, `public/assets/intro.mp4` and `public/assets/work/`).

## Structure
```
src/
  main.jsx, App.jsx        app shell + routes (/, /work, /about, /palettes)
  data/site.js             all editable content
  context/                 Palette (auto-cycling colours), Sound, Player (video modal)
  components/              Hero (+ giant wordmark), ThreeScene (3D), Rail (side menu),
                           Chrome (splash, cursor, progress), Sections (services,
                           3D carousel, reviews, socials, contact…), Icons
  pages/                   Home, Work, About, Palettes (compare tool)
  lib/                     motion helpers (GSAP), utilities
  styles/                  style.css (palettes + layout), fx.css (3D/motion), palettes.css
public/assets/sfx/         UI sounds (Pixabay licence, see CREDITS.md)
```
