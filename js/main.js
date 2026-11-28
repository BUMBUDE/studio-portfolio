/* =========================================================
   SITE CONFIG — edit this block
   ---------------------------------------------------------
   • studio: the big name. Change it here and it updates
     everywhere (splash, giant wordmark, footer, titles).
   • Any link left as "" shows as a dimmed "Soon" button.
   ========================================================= */
const SITE = {
  studio: "Bumbude",          // working name, still to be decided
  studioSuffix: "Studios",
  director: "Kaen",
  email: "",                  // e.g. "hello@yourstudio.com"
  whatsapp: "",               // digits only, international format, e.g. "2348012345678"
  instagram: "",              // full profile URL
  tiktok: "",
  x: "",
  linkedin: "",
  upwork: "https://www.upwork.com/freelancers/~01193ef138ae703145",
  introVideo: "assets/intro.mp4",  // 16:9 AI intro
};

/* Real Upwork numbers (pulled 28 Nov 2026) */
const UPWORK = { rating: "5.0", jss: "100%", jobs: 7, reviews: 6, badge: "Top Rated" };

const CATEGORIES = {
  "ai-animation": "AI Animation",
  "ai-ugc": "AI UGC",
  "ai-video": "AI Video",
  "ugc": "UGC & Short-form",
  "youtube": "YouTube & Long-form",
};

/* Work. ratio: "16:9" | "9:16" | "4:3" | "1:1" …
   Use ONE of: youtube: "VIDEO_ID"  or  src: "assets/work/file.mp4"
   Items marked sample: true are placeholders — replace them. */
const WORKS = [
  { title: "AI Animation (sample)", cat: "ai-animation", client: "Add your AI animation", ratio: "16:9", h: 0, sample: true },
  { title: "AI UGC Ad (sample)", cat: "ai-ugc", client: "Add your AI UGC ad", ratio: "9:16", h: 12, sample: true },
  { title: "AI Spec Ad (sample)", cat: "ai-video", client: "Add your AI video", ratio: "4:3", h: 350, sample: true },
  { title: "AI UGC Ad 2 (sample)", cat: "ai-ugc", client: "Add your AI UGC ad", ratio: "9:16", h: 20, sample: true },
  { title: "AI Film (sample)", cat: "ai-video", client: "Add your AI video", ratio: "16:9", h: 8, sample: true },
  { title: "UGC Edit (sample)", cat: "ugc", client: "Add your edited UGC", ratio: "9:16", h: 4, sample: true },
  { title: "YouTube Edit (sample)", cat: "youtube", client: "Add your long-form edit", ratio: "16:9", h: 16, sample: true },
];

/* Real quotes from your Upwork feedback. Add the rest as you copy them over. */
const REVIEWS = [
  { text: "He owned the editing process... felt much more like a real documentary than a basic faceless YouTube edit.", who: "YouTube documentary client", what: "Faceless documentary channel" },
  { text: "Great communication, always delivered on time, and followed instructions well.", who: "Repeat Upwork client", what: "Short-form & YouTube edits" },
];

/* ---------------- icons ---------------- */
const I = {
  play: '<svg class="ico fill" viewBox="0 0 24 24"><path d="M8 5.5v13a.6.6 0 0 0 .9.5l10.4-6.5a.6.6 0 0 0 0-1L8.9 5a.6.6 0 0 0-.9.5z"/></svg>',
  arrowUR: '<svg class="ico" viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></svg>',
  mail: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',
  whatsapp: '<svg class="ico" viewBox="0 0 24 24"><path d="M20.5 12a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.1-4.2A8.5 8.5 0 1 1 20.5 12z"/><path d="M9 8.5c0 3.5 2.8 6.5 6.5 6.5l1-1.6-2-1-1 .8a4 4 0 0 1-2.2-2.2l.8-1-1-2z"/></svg>',
  instagram: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".8" fill="currentColor"/></svg>',
  tiktok: '<svg class="ico fill" viewBox="0 0 24 24"><path d="M16.2 2.5c.4 2.7 2 4.3 4.5 4.5v3.3a7.8 7.8 0 0 1-4.5-1.4v6.4a6 6 0 1 1-6-6h.6v3.4a2.7 2.7 0 1 0 2.1 2.6V2.5z"/></svg>',
  x: '<svg class="ico fill" viewBox="0 0 24 24"><path d="M17.8 2.5h3.3l-7.2 8.2 8.4 10.8h-6.6l-5.2-6.7-5.9 6.7H1.3l7.7-8.8L1 2.5h6.8l4.7 6.1zm-1.2 17.1h1.8L6.6 4.3h-2z"/></svg>',
  linkedin: '<svg class="ico fill" viewBox="0 0 24 24"><path d="M5 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM3.2 9.3h3.6V21H3.2zM9.2 9.3h3.5v1.6c.5-.9 1.8-1.9 3.6-1.9 3.8 0 4.5 2.5 4.5 5.7V21h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9.2z"/></svg>',
  upwork: '<svg class="ico" viewBox="0 0 24 24"><path d="M3 6v6a4 4 0 0 0 8 0V6M11 10c1 4 3 7 6 7a3.5 3.5 0 0 0 0-7c-2.5 0-4 2-5 5l-1.5 6"/></svg>',
};

/* ---------------- helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k, area = "localStorage") { try { return window[area].getItem(k); } catch { return null; } },
  set(k, v, area = "localStorage") { try { window[area].setItem(k, v); } catch { /* ignore */ } },
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ratio = r => { const [w, h] = (r || "16:9").split(":").map(Number); return { ar: `${w}/${h}`, arn: (w / h).toFixed(4) }; };
const ytThumb = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/* ---------------- palette in the URL sticks while browsing ---------------- */
const URL_Q = new URLSearchParams(location.search);
if (URL_Q.has("palette") || URL_Q.has("compare")) {
  const keep = new URLSearchParams();
  ["palette", "compare"].forEach(k => URL_Q.has(k) && keep.set(k, URL_Q.get(k)));
  $$('a[href$=".html"], a[href*=".html#"]').forEach(a => {
    const [path, hash] = a.getAttribute("href").split("#");
    a.setAttribute("href", `${path}?${keep}${hash ? "#" + hash : ""}`);
  });
}

/* ---------------- names everywhere ---------------- */
$$("[data-studio]").forEach(e => (e.textContent = SITE.studio));
$$("[data-studio-full]").forEach(e => (e.textContent = `${SITE.studio} ${SITE.studioSuffix}`));
$$("[data-studio-suffix]").forEach(e => (e.textContent = SITE.studioSuffix));
$$("[data-director]").forEach(e => (e.textContent = SITE.director));
$$("[data-year]").forEach(e => (e.textContent = new Date().getFullYear()));
$$("[data-upwork-link]").forEach(a => { a.href = SITE.upwork; a.target = "_blank"; a.rel = "noopener"; });
$$("[data-up]").forEach(e => (e.textContent = UPWORK[e.dataset.up]));
if (document.title.includes("{studio}")) document.title = document.title.replace("{studio}", `${SITE.studio} ${SITE.studioSuffix}`);

/* giant wordmark: split into letters + fit to width */
$$("[data-wordmark]").forEach(el => {
  const text = el.dataset.wordmark === "studio" ? SITE.studio : el.dataset.wordmark;
  el.innerHTML = `<span style="display:inline-block">${[...text].map((c, i) => `<span class="ch" style="animation-delay:${.15 + i * .06}s">${c === " " ? "&nbsp;" : c}</span>`).join("")}</span>`;
  const inner = el.firstElementChild;
  const fit = () => {
    el.style.fontSize = "100px";
    el.style.fontSize = Math.min(100 * el.clientWidth / inner.offsetWidth, 420) + "px";
  };
  fit();
  addEventListener("resize", fit);
  document.fonts && document.fonts.ready.then(fit);
});

/* ---------------- theme ---------------- */
$$("[data-theme-toggle]").forEach(b => b.addEventListener("click", () => {
  const cur = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = cur === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  store.set("bs-theme", next);
}));

/* ---------------- splash (once per browser session) ---------------- */
(function splash() {
  const el = $("#splash");
  if (!el) return;
  const close = () => { el.classList.add("done"); setTimeout(() => el.classList.add("gone"), 1100); store.set("bs-splash", "1", "sessionStorage"); };
  if (store.get("bs-splash", "sessionStorage") || reduced || URL_Q.has("compare")) { el.classList.add("done", "gone"); return; }
  const t = setTimeout(close, 4300);
  el.addEventListener("click", () => { clearTimeout(t); close(); });
})();

/* ---------------- contact buttons + social cards ---------------- */
const LINKS = () => [
  { key: "mail", label: "Email me", href: SITE.email ? `mailto:${SITE.email}` : "", primary: true },
  { key: "whatsapp", label: "WhatsApp", href: SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}` : "" },
  { key: "instagram", label: "Instagram", href: SITE.instagram },
  { key: "tiktok", label: "TikTok", href: SITE.tiktok },
  { key: "x", label: "X", href: SITE.x },
  { key: "linkedin", label: "LinkedIn", href: SITE.linkedin },
  { key: "upwork", label: "Upwork", href: SITE.upwork },
];
const ext = href => href.startsWith("mailto:") ? `href="${href}"` : `href="${href}" target="_blank" rel="noopener"`;
$$("[data-socials]").forEach(box => {
  box.innerHTML = LINKS().map(s => `<a class="social${s.primary ? " primary" : ""}${s.href ? "" : " soon"}" ${s.href ? ext(s.href) : 'aria-disabled="true"'}>
    ${I[s.key]}<span>${s.label}</span>${s.href ? "" : '<span class="soon-tag">Soon</span>'}</a>`).join("");
});
const SOCIAL_CARDS = [
  { key: "instagram", label: "Instagram", note: "Reels, behind the scenes" },
  { key: "tiktok", label: "TikTok", note: "AI shorts & experiments" },
  { key: "x", label: "X", note: "Process threads & drops" },
  { key: "upwork", label: "Upwork", note: `${UPWORK.badge} · ${UPWORK.jss} Job Success` },
];
$$("[data-social-cards]").forEach(box => {
  box.innerHTML = SOCIAL_CARDS.map(c => {
    const href = SITE[c.key];
    return `<a class="scard${c.key === "upwork" ? " upwork" : ""}${href ? "" : " soon"}" ${href ? ext(href) : 'aria-disabled="true"'}>
      <div class="top">${I[c.key]}<span class="arrow">${href ? I.arrowUR : "Soon"}</span></div>
      <div><h3>${c.label}</h3><span>${c.note}</span></div></a>`;
  }).join("");
});

/* ---------------- video cards ---------------- */
function vcard(w, i = 0) {
  const r = ratio(w.ratio);
  const media = w.youtube ? `<img src="${ytThumb(w.youtube)}" alt="" loading="lazy">`
    : w.src ? `<video src="${w.src}" muted loop playsinline preload="metadata"></video>` : "";
  return `<button class="vcard" type="button" data-work="${WORKS.indexOf(w)}" style="--ar:${r.ar};--arn:${r.arn};--h:${w.h || 0};animation-delay:${i * 50}ms">
    <div class="poster"></div>${media}
    <span class="chip">${CATEGORIES[w.cat]}</span><span class="ratio">${w.ratio}</span>
    <span class="p">${I.play}</span>
    <div class="meta"><h4>${w.title}</h4><span>${w.client}</span></div>
  </button>`;
}
const playWork = w => openPlayer({ title: w.title, sub: `${CATEGORIES[w.cat]} · ${w.client}`, src: w.src, youtube: w.youtube, ratio: w.ratio, h: w.h });
function bindCards(root) {
  $$(".vcard", root).forEach(c => {
    const v = $("video", c);
    if (v) { c.addEventListener("mouseenter", () => v.play().catch(() => {})); c.addEventListener("mouseleave", () => v.pause()); }
    c.addEventListener("click", () => playWork(WORKS[+c.dataset.work]));
  });
}

const reel = $("[data-reel]");
if (reel) { reel.innerHTML = WORKS.slice(0, 8).map(vcard).join(""); bindCards(reel); }

const grid = $("[data-grid]");
if (grid) {
  const filters = $("[data-filters]");
  const keys = ["all", ...Object.keys(CATEGORIES)];
  filters.innerHTML = keys.map(k => {
    const n = k === "all" ? WORKS.length : WORKS.filter(w => w.cat === k).length;
    return `<button type="button" data-f="${k}" aria-pressed="false">${k === "all" ? "All work" : CATEGORIES[k]}<span class="n">${n}</span></button>`;
  }).join("");
  const apply = k => {
    $$("button", filters).forEach(b => b.setAttribute("aria-pressed", b.dataset.f === k));
    const list = k === "all" ? WORKS : WORKS.filter(w => w.cat === k);
    grid.innerHTML = list.map(vcard).join("");
    bindCards(grid);
    history.replaceState(null, "", k === "all" ? location.pathname : `#${k}`);
  };
  filters.addEventListener("click", e => { const b = e.target.closest("button"); if (b) apply(b.dataset.f); });
  $$("[data-jump]").forEach(b => b.addEventListener("click", () => { apply(b.dataset.jump); filters.scrollIntoView({ behavior: "smooth", block: "start" }); }));
  const start = location.hash.slice(1);
  apply(keys.includes(start) ? start : "all");
}

/* ---------------- reviews ---------------- */
$$("[data-reviews]").forEach(box => {
  box.innerHTML = `
    <div class="score reveal">
      <span class="verified">✓ Verified on Upwork</span>
      <div><div class="big">${UPWORK.rating}</div><div class="stars">★★★★★</div></div>
      <ul>
        <li><span>Client reviews</span><b>${UPWORK.reviews} · all 5★</b></li>
        <li><span>Job Success Score</span><b>${UPWORK.jss}</b></li>
        <li><span>Jobs completed</span><b>${UPWORK.jobs}</b></li>
        <li><span>Badge</span><b>${UPWORK.badge}</b></li>
      </ul>
    </div>
    ${REVIEWS.map(r => `<article class="review reveal">
      <div class="stars">★★★★★</div>
      <blockquote>“${r.text}”</blockquote>
      <footer><span class="av">${r.who[0]}</span><div>${r.who}<small>${r.what}</small></div></footer>
    </article>`).join("")}
    <a class="review more reveal" ${ext(SITE.upwork)}>
      <h3>Read all ${UPWORK.reviews} reviews on Upwork</h3>
      <p>Full feedback history, job details and ratings, straight from the source.</p>
      <span class="round">${I.arrowUR}</span>
    </a>`;
});

/* ---------------- player ---------------- */
const player = $("#player");
function openPlayer({ title, sub, src, youtube, ratio: rt = "16:9", h = 0 }) {
  if (!player) return;
  const box = $(".player-box", player);
  const r = ratio(rt);
  box.style.setProperty("--ar", r.ar);
  box.style.setProperty("--arn", r.arn);
  const msg = extra => `<div class="poster" style="--h:${h}"></div><div class="ph-msg"><h3>${title}</h3><p>${sub || ""}</p>${extra}</div>`;
  if (youtube) box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0" title="${title}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  else if (src) box.innerHTML = `<video src="${src}" controls autoplay playsinline></video>`;
  else box.innerHTML = msg(`<p style="margin-top:14px;font-size:12px;opacity:.6">Video not added yet. Set its <code>src</code> or <code>youtube</code> in js/main.js.</p>`);
  const v = $("video", box);
  if (v) v.addEventListener("error", () => (box.innerHTML = msg(`<p style="margin-top:14px;font-size:12px;opacity:.6">Couldn’t load ${src}. Check the file path.</p>`)));
  player.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closePlayer() {
  if (!player) return;
  player.classList.remove("open");
  document.body.style.overflow = "";
  setTimeout(() => ($(".player-box", player).innerHTML = ""), 350);
}
if (player) {
  $(".player-close", player).addEventListener("click", closePlayer);
  player.addEventListener("click", e => { if (e.target === player) closePlayer(); });
  addEventListener("keydown", e => { if (e.key === "Escape") closePlayer(); });
}

/* ---------------- 16:9 intro ---------------- */
(function intro() {
  const screen = $("[data-intro]");
  if (!screen) return;
  const v = $("video", screen);
  v.addEventListener("loadeddata", () => screen.classList.add("has-video"));
  v.src = SITE.introVideo;
  const open = () => openPlayer({ title: "Intro", sub: `${SITE.studio} ${SITE.studioSuffix} · Created & written by ${SITE.director}`,
    src: screen.classList.contains("has-video") ? SITE.introVideo : "", ratio: "16:9" });
  $$("[data-open-intro]").forEach(b => b.addEventListener("click", open));
})();

/* ---------------- featured card ---------------- */
(function featured() {
  const f = $("[data-featured]");
  if (!f) return;
  const real = WORKS.filter(w => !w.sample);
  const list = (real.length ? real : WORKS).slice(0, 5);
  if (!list.length) return;
  let i = 0;
  const render = () => {
    const w = list[i];
    $(".thumb", f).innerHTML = w.youtube ? `<img src="${ytThumb(w.youtube)}" alt="">` : `<div class="poster" style="--h:${w.h || 0}"></div>`;
    $(".t span:first-child", f).textContent = CATEGORIES[w.cat];
    $(".t span:last-child", f).textContent = `${String(i + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
    $("h3", f).textContent = w.title;
    $("p", f).textContent = `${w.client} · ${w.ratio}`;
  };
  const go = d => { i = (i + d + list.length) % list.length; render(); };
  $("[data-prev]", f).addEventListener("click", () => go(-1));
  $("[data-next]", f).addEventListener("click", () => go(1));
  $$("[data-open-feat]", f).forEach(b => b.addEventListener("click", () => playWork(list[i])));
  render();
  if (!reduced) setInterval(() => { if (!f.matches(":hover")) go(1); }, 5000);
})();

/* ---------------- tilt + dust ---------------- */
if (!reduced && matchMedia("(pointer: fine)").matches) {
  const hero = $(".hero"), tilt = $("[data-tilt]");
  if (hero && tilt) {
    hero.addEventListener("mousemove", e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      tilt.style.transform = `perspective(1200px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`;
    });
    hero.addEventListener("mouseleave", () => (tilt.style.transform = ""));
  }
}
$$(".dust").forEach(d => {
  d.innerHTML = Array.from({ length: 22 }, () =>
    `<span style="left:${Math.random() * 100}%;animation-duration:${8 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s"></span>`).join("");
});

/* ---------------- reveal ---------------- */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .1 }) : null;
$$(".reveal").forEach(el => (io ? io.observe(el) : el.classList.add("in")));
