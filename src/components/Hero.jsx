import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { NavLink } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SITE } from "../data/site";
import { usePalette } from "../context/Palette";
import { REDUCED, useKeepQuery } from "../lib/util";
import ThreeScene from "./ThreeScene";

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

/* Background effects layer */
function FX({ quiet }) {
  const dust = useMemo(() => Array.from({ length: 22 }, (_, i) => ({ left: Math.random() * 100, dur: 8 + Math.random() * 12, delay: -Math.random() * 20, i })), []);
  return (
    <div className="fx" aria-hidden="true">
      <ThreeScene quiet={quiet} />
      <div className="glow g1" /><div className="glow g2" />
      <div className="floor" /><div className="scan" />
      <div className="dust">{dust.map(d => <span key={d.i} style={{ left: d.left + "%", animationDuration: d.dur + "s", animationDelay: d.delay + "s" }} />)}</div>
      <div className="grain" />
    </div>
  );
}

/* Shared hero frame: notch menu, kicker, Upwork button, giant name */
export function HeroShell({ sub = false, kicker, word, wordLabel, delay, children }) {
  const keep = useKeepQuery();
  return (
    <header className={`panel hero${sub ? " sub" : ""}`}>
      <FX quiet={sub} />
      <div className="hero-top">
        <p className="kicker">{kicker}</p>
        <nav className="notch-nav" aria-label="Main">
          <NavLink to={"/" + keep} end>Home</NavLink>
          <NavLink to={"/work" + keep}>Work</NavLink>
          <NavLink to={"/about" + keep}>About</NavLink>
          <a href="#contact">Contact</a>
        </nav>
        <div className="top-right">
          <div className="lights" aria-hidden="true"><i /><i /><i /></div>
          <a className="upwork-btn magnetic" href={SITE.upwork} target="_blank" rel="noopener">Hire on Upwork</a>
        </div>
      </div>
      <Wordmark text={word} label={wordLabel} delay={delay} />
      {children}
    </header>
  );
}
