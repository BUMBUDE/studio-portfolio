import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SITE } from "../data/site";
import { usePalette } from "../context/Palette";
import { REDUCED } from "../lib/util";

/* Giant blocky name: fitted to the width, letters flip up in 3D, glitches on every palette change */
export function Wordmark({ text, delay = .1, label }) {
  const el = useRef(null), inner = useRef(null);
  const { tick } = usePalette();
  const chars = useMemo(() => [...text], [text]);

  useLayoutEffect(() => {
    const fit = () => { const h = el.current, i = inner.current; if (!h || !i) return; h.style.fontSize = "100px"; h.style.fontSize = Math.min(100 * h.clientWidth / i.offsetWidth, 420) + "px"; };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(el.current);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [text]);

  useGSAP(() => {
    if (REDUCED) return;
    gsap.set(el.current, { perspective: 900 });
    gsap.from(el.current.querySelectorAll(".ch"), { yPercent: 90, rotateX: -95, opacity: 0, transformOrigin: "50% 100% -60px", stagger: .07, duration: 1.3, ease: "expo.out", delay });
  }, { scope: el, dependencies: [text] });

  useEffect(() => {
    if (!tick || !el.current) return;
    const w = el.current;
    w.classList.remove("glitch"); void w.offsetWidth; w.classList.add("glitch");
    const t = setTimeout(() => w.classList.remove("glitch"), 520);
    return () => clearTimeout(t);
  }, [tick]);

  return (
    <h1 className="wordmark" ref={el} data-text={text} aria-label={label || text}>
      <span ref={inner} style={{ display: "inline-block" }}>
        {chars.map((c, i) => <span key={i} className="ch" style={REDUCED ? undefined : { animation: "none" }}>{c === " " ? " " : c}</span>)}
      </span>
    </h1>
  );
}

/* Bold "Created & written by Kaen" credit shown at the top of the home hero */
export function CreditBadge() {
  return (
    <span className="credit-badge">
      <span className="credit-avatar" aria-hidden="true">{SITE.director[0]}</span>
      <span className="credit-text"><span className="credit-label">Created &amp; written by</span><b className="credit-name">{SITE.director}</b></span>
    </span>
  );
}

/* The 3D scene is the heaviest script on the site and purely decorative, so it is
   fetched once the page has loaded and the browser is idle. If it fails to
   download, the rest of the page carries on without it. */
function LazyScene({ quiet }) {
  const [Scene, setScene] = useState(null);
  useEffect(() => {
    let live = true, idle, timer;
    const load = () => import("./ThreeScene").then(m => live && setScene(() => m.default)).catch(() => {});
    const whenIdle = () => {
      if (!live) return;
      if ("requestIdleCallback" in window) idle = requestIdleCallback(load, { timeout: 2000 });
      else timer = setTimeout(load, 300);
    };
    if (document.readyState === "complete") whenIdle();
    else addEventListener("load", whenIdle, { once: true });
    return () => {
      live = false;
      removeEventListener("load", whenIdle);
      clearTimeout(timer);
      if (idle) cancelIdleCallback(idle);
    };
  }, []);
  return Scene ? <Scene quiet={quiet} /> : null;
}

/* Background effects layer */
function FX({ quiet }) {
  const dust = useMemo(() => Array.from({ length: 22 }, (_, i) => ({ left: Math.random() * 100, dur: 8 + Math.random() * 12, delay: -Math.random() * 20, i })), []);
  return (
    <div className="fx" aria-hidden="true">
      <LazyScene quiet={quiet} />
      <div className="glow g1" /><div className="glow g2" />
      <div className="floor" /><div className="scan" />
      <div className="dust">{dust.map(d => <span key={d.i} style={{ left: d.left + "%", animationDuration: d.dur + "s", animationDelay: d.delay + "s" }} />)}</div>
      <div className="grain" />
    </div>
  );
}

/* Shared hero frame: kicker + giant name (the glass top bar floats above it) */
export function HeroShell({ sub = false, kicker, word, wordLabel, delay, children }) {
  return (
    <header className={`panel hero${sub ? " sub" : ""}`}>
      <FX quiet={sub} />
      <p className="kicker hero-kicker">{kicker}</p>
      <Wordmark text={word} label={wordLabel} delay={delay} />
      {children}
    </header>
  );
}
