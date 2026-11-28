# Studio portfolio (working name: Bumbude Studios)

Portfolio site for an AI video studio — created & written by **Kaen**.
AI animation, AI UGC, AI video, edited UGC and YouTube edits.

## Pages
- `index.html` — home: 3D hero, 16:9 intro video, services, 3D work carousel, reviews, socials, contact
- `work.html` — full portfolio with filters (16:9, 9:16 and 4:3 all supported)
- `about.html` — studio vs. director, history, toolkit, reviews
- `palettes.html` — compare the colour palettes side by side

## Where to edit
Everything content-related is at the top of `js/main.js`:
- `SITE` — studio name, director name, email, WhatsApp, social links, Upwork link, intro video path
- `WORKS` — portfolio videos (`src: "assets/work/file.mp4"` or `youtube: "ID"`, plus `ratio`)
- `REVIEWS` — client quotes

Drop the 16:9 intro at `assets/intro.mp4` and work videos in `assets/work/`.

## Run locally
Any static server works, e.g. `python -m http.server 5510`, then open http://localhost:5510.

## Tech
Plain HTML/CSS/JS · GSAP + ScrollTrigger (animation) · Three.js (3D hero) · UI sounds from Pixabay (see `assets/sfx/CREDITS.md`).
