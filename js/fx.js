/* =========================================================
   FX LAYER — palette cycling, side menu, sound, cursor,
   3D tilt, 3D carousel, GSAP scroll + text animations.
   Loads after main.js (uses WORKS, vcard, bindCards from it).
   ========================================================= */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const Q = new URLSearchParams(location.search);
  const COMPARE = Q.has("compare");
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = matchMedia("(pointer: fine)").matches;
  const HAS_GSAP = typeof window.gsap !== "undefined";
  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  };

  /* ---------------- PALETTES ---------------- */
  const PALETTES = [
    { id: "zodiac", name: "Zodiac Red", chips: ["#0b0b0d", "#ff2b2b", "#e3e3e6"] },
    { id: "newsprint", name: "Newsprint", chips: ["#F5EBDA", "#253FA4", "#E8463F"] },
    { id: "snowfall", name: "Snowfall", chips: ["#101D49", "#F7EB4F", "#82B0DB"] },
    { id: "freezing", name: "Freezing Blue", chips: ["#054960", "#FCFCFC", "#3E4044"] },
    { id: "tangerine", name: "Tangerine", chips: ["#123448", "#FF781F", "#DCEFF4"] },
  ];
  const CYCLE_MS = 9000;                 // time each palette stays on screen
  const pinned = Q.get("palette");       // ?palette=… freezes it (compare page)
  let mode = pinned ? "fixed" : (ls.get("bs-palette") || "auto");
  let current = pinned || root.dataset.palette || "zodiac";
  if (!PALETTES.some(p => p.id === current)) current = "zodiac";

  function applyPalette(id, fx = true) {
    current = id;
    if (id === "zodiac") delete root.dataset.palette; else root.dataset.palette = id;
    $$(".pal-pop [data-pal]").forEach(b => b.setAttribute("aria-pressed", b.dataset.pal === id && mode !== "auto"));
    if (fx) { glitch(); sfx("glitch", .18); }
    document.dispatchEvent(new CustomEvent("palettechange", { detail: id }));
  }
  applyPalette(current, false);

  /* ---------------- SOUND (off until the visitor turns it on) ---------------- */
  const SFX = { click: "assets/sfx/click-soft.mp3", whoosh: "assets/sfx/whoosh-short.mp3", glitch: "assets/sfx/glitch-1.mp3", pop: "assets/sfx/pop.mp3" };
  let soundOn = !COMPARE && ls.get("bs-sound") === "on";
  function sfx(name, vol = .4) {
    if (!soundOn) return;
    const a = new Audio(SFX[name]);
    a.volume = vol; a.preservesPitch = false; a.playbackRate = .9 + Math.random() * .2;
    a.play().catch(() => {});
  }

  /* ---------------- SIDE MENU ---------------- */
  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const ic = {
    home: '<path d="M3.5 10.5L12 4l8.5 6.5V20a1 1 0 0 1-1 1H15v-6H9v6H4.5a1 1 0 0 1-1-1z"/>',
    work: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>',
    about: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9l-5.3 2.7 1-5.8-4.2-4.1 5.9-.9z"/>',
    chat: '<path d="M20.5 12a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.1-4.2A8.5 8.5 0 1 1 20.5 12z"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l5.5-3.5z" fill="currentColor"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    snd: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    mute: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
  };
  const svg = p => `<svg class="ico" viewBox="0 0 24 24">${p}</svg>`;
  const cur = f => (page === f ? ' aria-current="page"' : "");
  const keep = (() => { const k = new URLSearchParams(); ["palette", "compare"].forEach(x => Q.has(x) && k.set(x, Q.get(x))); const s = k.toString(); return s ? "?" + s : ""; })();
  const rail = document.createElement("nav");
  rail.className = "rail";
  rail.setAttribute("aria-label", "Side menu");
  rail.innerHTML = `
    <a href="index.html${keep}" data-tip="Home"${cur("index.html")}>${svg(ic.home)}</a>
    <a href="work.html${keep}" data-tip="Work"${cur("work.html")}>${svg(ic.work)}</a>
    <a href="about.html${keep}" data-tip="About"${cur("about.html")}>${svg(ic.about)}</a>
    <a href="${page === "index.html" ? "" : "index.html" + keep}#reviews" class="hide-sm" data-tip="Reviews">${svg(ic.star)}</a>
    <a href="#contact" data-tip="Contact">${svg(ic.chat)}</a>
    <span class="sep"></span>
    <span class="me" title="Kaen"><span>K</span></span>
    <span class="sep"></span>
    <button type="button" class="hide-sm" data-rail="intro" data-tip="Watch intro">${svg(ic.play)}</button>
    <button type="button" data-rail="palette" data-tip="Colours" aria-expanded="false"><span class="swatch-dot"></span></button>
    <button type="button" data-rail="theme" data-tip="Page background">${svg(ic.moon)}</button>
    <button type="button" data-rail="sound" data-tip="Sound" aria-pressed="${soundOn}">${svg(soundOn ? ic.snd : ic.mute)}</button>`;
  document.body.appendChild(rail);

  const pop = document.createElement("div");
  pop.className = "pal-pop";
  pop.setAttribute("role", "dialog");
  pop.setAttribute("aria-label", "Colour palettes");
  pop.innerHTML = `<h4>Colour palette</h4>
    <button type="button" class="auto" data-auto aria-pressed="${mode === "auto"}"><span>Auto-cycle all palettes</span><span class="tog"></span></button>
    <div class="pal-bar"><i></i></div>
    ${PALETTES.map(p => `<button type="button" data-pal="${p.id}" aria-pressed="false"><span class="chips">${p.chips.map(c => `<i style="background:${c}"></i>`).join("")}</span>${p.name}</button>`).join("")}`;
  document.body.appendChild(pop);
  applyPalette(current, false);

  const palBtn = $('[data-rail="palette"]', rail);
  const togglePop = open => { pop.classList.toggle("open", open); palBtn.setAttribute("aria-expanded", open); };
  palBtn.addEventListener("click", e => { e.stopPropagation(); togglePop(!pop.classList.contains("open")); sfx("click", .5); });
  document.addEventListener("click", e => { if (!pop.contains(e.target)) togglePop(false); });
  addEventListener("keydown", e => { if (e.key === "Escape") togglePop(false); });
  pop.addEventListener("click", e => {
    const a = e.target.closest("[data-auto]"), b = e.target.closest("[data-pal]");
    if (a) { mode = mode === "auto" ? "fixed" : "auto"; a.setAttribute("aria-pressed", mode === "auto"); ls.set("bs-palette", mode === "auto" ? "auto" : current); elapsed = 0; applyPalette(current, false); sfx("click", .5); }
    if (b) { mode = "fixed"; $("[data-auto]", pop).setAttribute("aria-pressed", false); ls.set("bs-palette", b.dataset.pal); applyPalette(b.dataset.pal); }
  });

  $('[data-rail="theme"]', rail).addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next; ls.set("bs-theme", next); sfx("click", .5);
  });
  $('[data-rail="sound"]', rail).addEventListener("click", e => {
    soundOn = !soundOn; ls.set("bs-sound", soundOn ? "on" : "off");
    e.currentTarget.setAttribute("aria-pressed", soundOn);
    e.currentTarget.innerHTML = svg(soundOn ? ic.snd : ic.mute);
    sfx("pop", .5);
  });
  $('[data-rail="intro"]', rail).addEventListener("click", () => {
    const b = $("[data-open-intro]");
    if (b) b.click(); else location.href = "index.html" + keep;
  });

  /* auto-cycle loop */
  let elapsed = 0, last = performance.now();
  const bar = $(".pal-bar i", pop);
  (function loop(now) {
    const dt = Math.min(now - last, 100); last = now;
    if (mode === "auto" && !document.hidden) {
      elapsed += dt;
      if (elapsed >= CYCLE_MS) {
        elapsed = 0;
        const i = PALETTES.findIndex(p => p.id === current);
        applyPalette(PALETTES[(i + 1) % PALETTES.length].id);
      }
      bar.style.width = (elapsed / CYCLE_MS * 100) + "%";
    } else bar.style.width = "0%";
    requestAnimationFrame(loop);
  })(last);

  /* glitch the giant name on each palette change */
  function glitch() {
    $$(".wordmark").forEach(w => {
      w.dataset.text = w.textContent.trim();
      w.classList.remove("glitch"); void w.offsetWidth; w.classList.add("glitch");
      setTimeout(() => w.classList.remove("glitch"), 520);
    });
  }

  /* click sounds on interactive elements */
  document.addEventListener("click", e => { if (e.target.closest("a, button") && !e.target.closest(".rail, .pal-pop")) sfx("click", .35); });

  /* ---------------- CURSOR ---------------- */
  if (FINE && !COMPARE && !REDUCED && HAS_GSAP) {
    const ring = document.createElement("div"), dot = document.createElement("div");
    ring.className = "cursor"; dot.className = "cursor-dot";
    document.body.append(ring, dot);
    const rx = gsap.quickTo(ring, "x", { duration: .45, ease: "power3" }), ry = gsap.quickTo(ring, "y", { duration: .45, ease: "power3" });
    const dx = gsap.quickTo(dot, "x", { duration: .08 }), dy = gsap.quickTo(dot, "y", { duration: .08 });
    addEventListener("pointermove", e => { ring.classList.add("on"); dot.classList.add("on"); rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY); });
    document.addEventListener("pointerleave", () => { ring.classList.remove("on"); dot.classList.remove("on"); });
    document.addEventListener("pointerover", e => ring.classList.toggle("big", !!e.target.closest(".vcard, .carousel3d, .screen")));
  }

  /* progress bar */
  const prog = document.createElement("div");
  prog.className = "progress";
  document.body.appendChild(prog);

  /* ---------------- 3D CAROUSEL (home "Selected work") ---------------- */
  const host = $("[data-carousel]");
  if (host && typeof WORKS !== "undefined") {
    const ringEl = $(".ring", host);
    ringEl.innerHTML = WORKS.map(vcard).join("");
    bindCards(ringEl);
    const cards = [...ringEl.children];
    cards.forEach(c => (c.style.animation = "none"));
    const n = cards.length, step = 360 / n;
    let R = 400, rot = 0, vel = 0, dragging = false, hovering = false, moved = 0, lastX = 0;
    const layout = () => {
      const total = cards.reduce((s, c) => s + c.offsetWidth + 60, 0) * 1.15;
      R = Math.max(total / (2 * Math.PI), innerWidth < 900 ? 260 : 460);
      cards.forEach((c, i) => { const p = `rotateY(${i * step}deg) translateZ(${R}px)`; c.style.setProperty("--place", p); c.style.transform = p; });
    };
    layout(); addEventListener("resize", layout);
    const tick = () => {
      if (!dragging) { rot += (hovering || REDUCED ? 0 : -0.06) + vel; vel *= .93; }
      ringEl.style.transform = `translateZ(${-R}px) rotateY(${rot}deg)`;
      cards.forEach((c, i) => { const a = (((i * step + rot) % 360) + 540) % 360 - 180; c.classList.toggle("far", Math.abs(a) > 80); });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    host.addEventListener("pointerenter", () => (hovering = true));
    host.addEventListener("pointerleave", () => (hovering = false));
    host.addEventListener("pointerdown", e => { dragging = true; moved = 0; lastX = e.clientX; vel = 0; });
    addEventListener("pointermove", e => { if (!dragging) return; const d = e.clientX - lastX; lastX = e.clientX; rot += d * .22; vel = d * .22; moved += Math.abs(d); });
    addEventListener("pointerup", () => { if (dragging && moved > 30) sfx("whoosh", .3); dragging = false; });
    ringEl.addEventListener("click", e => { if (moved > 6) { e.stopPropagation(); e.preventDefault(); } }, true);
    const spin = d => { sfx("whoosh", .35); if (HAS_GSAP) { const o = { v: rot }; gsap.to(o, { v: rot + d * step, duration: .9, ease: "power3.out", onUpdate: () => (rot = o.v) }); } else rot += d * step; };
    $("[data-car-prev]")?.addEventListener("click", () => spin(1));
    $("[data-car-next]")?.addEventListener("click", () => spin(-1));
  }

  if (!HAS_GSAP || REDUCED) return;   /* everything below is motion */
  gsap.registerPlugin(ScrollTrigger);

  /* main.js's simple fade-ins hand over to GSAP */
  $$(".reveal").forEach(el => el.classList.remove("reveal"));

  gsap.to(prog, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: .3 } });

  /* ---------- hero entrance ---------- */
  const splashEl = $("#splash");
  const delay = splashEl && !splashEl.classList.contains("gone") ? 4.1 : .1;
  $$(".wordmark").forEach(w => {
    gsap.set(w, { perspective: 900 });
    const chs = $$(".ch", w);
    chs.forEach(c => (c.style.animation = "none"));
    gsap.from(chs, { yPercent: 90, rotateX: -95, opacity: 0, transformOrigin: "50% 100% -60px", stagger: .07, duration: 1.3, ease: "expo.out", delay });
  });
  gsap.from(".hero-video", { y: 90, rotateX: 28, opacity: 0, transformPerspective: 1400, transformOrigin: "50% 100%", duration: 1.4, ease: "expo.out", delay: delay + .35 });
  gsap.from(".hero-left > *, .sub-body > *, .duo > *", { y: 40, opacity: 0, stagger: .08, duration: 1, ease: "power3.out", delay: delay + .5 });
  gsap.from(".hero-bottom > *, .cat-row > *", { y: 50, opacity: 0, stagger: .1, duration: 1, ease: "power3.out", delay: delay + .7 });

  /* count up the stats */
  $$("[data-up]").forEach(el => {
    const raw = el.textContent.trim(), num = parseFloat(raw), dec = (raw.split(".")[1] || "").replace(/\D/g, "").length, suf = raw.replace(/[\d.]/g, "");
    if (isNaN(num)) return;
    const o = { v: 0 };
    gsap.to(o, { v: num, duration: 2, ease: "power2.out", delay: delay + 1, onUpdate: () => (el.textContent = o.v.toFixed(dec) + suf), scrollTrigger: { trigger: el, start: "top 95%" } });
  });

  /* hero scroll-away: name sinks, video tips back in 3D */
  const hero = $(".hero");
  if (hero) {
    const st = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
    gsap.to(".hero .wordmark", { yPercent: 40, opacity: .2, ease: "none", scrollTrigger: st });
    gsap.to(".hero-video", { rotateX: 22, y: -60, scale: .9, transformPerspective: 1200, ease: "none", scrollTrigger: st });
    const screen = $(".screen");
    if (screen && FINE) {
      hero.addEventListener("pointermove", e => {
        const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        gsap.to(screen, { rotateY: x * 16, rotateX: -y * 10, transformPerspective: 1100, duration: .8, ease: "power3.out" });
      });
      hero.addEventListener("pointerleave", () => gsap.to(screen, { rotateY: 0, rotateX: 0, duration: 1.2, ease: "elastic.out(1,.5)" }));
    }
  }

  /* ---------- panels fold up out of the floor ---------- */
  gsap.utils.toArray(".page > .panel:not(.hero)").forEach(p => {
    gsap.from(p, { y: 120, rotateX: 16, scale: .93, opacity: 0, transformPerspective: 1600, transformOrigin: "50% 0%", duration: 1.3, ease: "expo.out",
      scrollTrigger: { trigger: p, start: "top 92%" } });
  });

  /* ---------- split-text headline reveals ---------- */
  function splitWords(el) {
    [...el.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          const w = document.createElement("span"); w.className = "w";
          const i = document.createElement("span"); i.textContent = part; w.appendChild(i); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== "BR") splitWords(n);
    });
  }
  $$(".page .h2, .hero-title").forEach(el => {
    el.classList.add("split"); splitWords(el);
    gsap.from($$(".w > span", el), { yPercent: 115, rotate: 6, duration: 1, stagger: .06, ease: "power4.out",
      delay: el.closest(".hero") ? delay + .4 : 0, scrollTrigger: el.closest(".hero") ? undefined : { trigger: el, start: "top 88%" } });
  });

  /* ---------- cards drop in, staggered ---------- */
  ScrollTrigger.batch(".services > *, .social-cards > *, .rev-grid > *, .tl-item, .tools span, .duo > *", {
    start: "top 92%",
    onEnter: els => gsap.from(els, { y: 70, rotateX: -20, opacity: 0, transformPerspective: 1000, stagger: .09, duration: 1, ease: "power3.out", overwrite: false }),
  });

  /* ---------- 3D tilt + glare ---------- */
  if (FINE) {
    $$(".service, .scard, .review, .score, .feat, .duo .card, .cat-row button").forEach(el => {
      el.setAttribute("data-tilt3d", "");
      const g = document.createElement("span"); g.className = "glare"; el.appendChild(g);
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--gx", x * 100 + "%"); el.style.setProperty("--gy", y * 100 + "%");
        gsap.to(el, { rotateY: (x - .5) * 16, rotateX: -(y - .5) * 16, transformPerspective: 900, duration: .5, ease: "power2.out" });
      });
      el.addEventListener("pointerleave", () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: 1, ease: "elastic.out(1,.45)" }));
    });
    /* magnetic buttons */
    $$(".pill, .upwork-btn, .ghost").forEach(el => {
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4, ease: "power3.out" });
      });
      el.addEventListener("pointerleave", () => gsap.to(el, { x: 0, y: 0, duration: .8, ease: "elastic.out(1,.4)" }));
    });
  }

  /* ---------- kinetic marquees, sped up by scroll ---------- */
  const tweens = $$(".marquee .track").map((t, i) => {
    t.innerHTML = t.innerHTML.repeat(4);   // copies for a seamless loop
    return i % 2 ? gsap.fromTo(t, { xPercent: -50 }, { xPercent: 0, duration: 26, ease: "none", repeat: -1 })
                 : gsap.to(t, { xPercent: -50, duration: 26, ease: "none", repeat: -1 });
  });
  if (tweens.length) {
    ScrollTrigger.create({
      onUpdate: self => {
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 6);
        tweens.forEach(t => gsap.to(t, { timeScale: boost, duration: .2, overwrite: true, onComplete: () => gsap.to(t, { timeScale: 1, duration: 1 }) }));
      },
    });
    $$(".marquee").forEach((m, i) => gsap.fromTo(m, { rotate: i % 2 ? 4 : -4 }, { rotate: i % 2 ? -1 : 1, ease: "none", scrollTrigger: { trigger: m, start: "top bottom", end: "bottom top", scrub: true } }));
  }

  /* masonry cards on the work page */
  const grid = $("[data-grid]");
  if (grid) new MutationObserver(() => ScrollTrigger.refresh()).observe(grid, { childList: true });
  addEventListener("load", () => ScrollTrigger.refresh());
})();
