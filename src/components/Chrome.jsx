import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE } from "../data/site";
import { REDUCED, isCompare, ls } from "../lib/util";

gsap.registerPlugin(ScrollTrigger);

export const SPLASH_MS = 5200;

/* Netflix-style opening title — once per browser session, home page only */
export function Splash() {
  const [state, setState] = useState(() =>
    ls.get("bs-splash", "sessionStorage") || REDUCED || isCompare() ? "gone" : "show");
  useEffect(() => {
    if (state !== "show") return;
    const t = setTimeout(close, SPLASH_MS);   // long enough for the Kaen credit to land and be read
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
        <p className="splash-credit">
          <span className="splash-credit-label">Created &amp; Written by</span>
          <em>{SITE.director}</em>
        </p>
      </div>
      <button className="splash-skip" type="button">Skip intro</button>
    </div>
  );
}
export const splashShowing = () => !import.meta.env.SSR && !!document.querySelector(".splash:not(.done)");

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
      const t = setTimeout(() => (document.getElementById(hash.slice(1)) || (pathname === "/work" && document.getElementById("projects")))?.scrollIntoView?.({ behavior: "smooth" }), 120);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  useEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 400); return () => clearTimeout(t); }, [pathname]);
  return null;
}

/* Keeps the browser's own Save / Download / Share menus off the projects:
   no right-click or press-and-hold menu, and no dragging a file out.
   Only covers videos and previews, so normal links keep their menus.
   (The player also hides Chrome's Download button; see Player.jsx.) */
const PROTECTED = "video, .vcard, .player-box, .screen, .feat .thumb";
export function MediaGuard() {
  useEffect(() => {
    const block = e => { if (e.target instanceof Element && e.target.closest(PROTECTED)) e.preventDefault(); };
    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    return () => { document.removeEventListener("contextmenu", block); document.removeEventListener("dragstart", block); };
  }, []);
  return null;
}
