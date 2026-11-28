import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE } from "../data/site";
import { FINE, REDUCED, isCompare, ls } from "../lib/util";

gsap.registerPlugin(ScrollTrigger);

/* Netflix-style opening title — once per browser session, home page only */
export function Splash() {
  const [state, setState] = useState(() =>
    ls.get("bs-splash", "sessionStorage") || REDUCED || isCompare() ? "gone" : "show");
  useEffect(() => {
    if (state !== "show") return;
    const t = setTimeout(close, 4300);
    return () => clearTimeout(t);
  }, [state]);
  function close() {
    ls.set("bs-splash", "1", "sessionStorage");
    setState("done");
    setTimeout(() => setState("gone"), 1100);
  }
  if (state === "gone") return null;
  return (
    <div className={`splash${state === "done" ? " done" : ""}`} aria-hidden="true" onClick={close}>
      <div className="splash-inner">
        <h1 className="splash-title">{SITE.studio}</h1>
        <p className="splash-sub">{SITE.studioSuffix}</p>
        <div className="splash-line" />
        <p className="splash-credit">Created &amp; Written by <em>{SITE.director}</em></p>
      </div>
      <button className="splash-skip" type="button">Skip intro</button>
    </div>
  );
}
export const splashShowing = () => !!document.querySelector(".splash:not(.done)");

/* Custom cursor ring + dot (desktop only) */
export function Cursor() {
  const ring = useRef(null), dot = useRef(null);
  useEffect(() => {
    if (!FINE || REDUCED || isCompare()) return;
    const rx = gsap.quickTo(ring.current, "x", { duration: .45, ease: "power3" }), ry = gsap.quickTo(ring.current, "y", { duration: .45, ease: "power3" });
    const dx = gsap.quickTo(dot.current, "x", { duration: .08 }), dy = gsap.quickTo(dot.current, "y", { duration: .08 });
    const move = e => { ring.current.classList.add("on"); dot.current.classList.add("on"); rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY); };
    const leave = () => { ring.current.classList.remove("on"); dot.current.classList.remove("on"); };
    const over = e => ring.current.classList.toggle("big", !!e.target.closest(".vcard, .carousel3d, .screen"));
    addEventListener("pointermove", move); document.addEventListener("pointerleave", leave); document.addEventListener("pointerover", over);
    return () => { removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); document.removeEventListener("pointerover", over); };
  }, []);
  if (!FINE) return null;
  return <><div className="cursor" ref={ring} /><div className="cursor-dot" ref={dot} /></>;
}

/* Thin progress bar along the top */
export function ScrollProgress() {
  const el = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => {
    if (REDUCED) return;
    const t = gsap.to(el.current, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: .3 } });
    return () => { t.scrollTrigger?.kill(); t.kill(); };
  }, [pathname]);
  return <div className="progress" ref={el} />;
}

/* Scroll to top on page change, or to #section when the link has one */
export function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }), 120);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  useEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 400); return () => clearTimeout(t); }, [pathname]);
  return null;
}
