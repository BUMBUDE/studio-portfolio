import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { CYCLE_MS, PALETTES } from "../data/site";
import { ls } from "../lib/util";

/* Palette state: auto-cycles through every palette, or stays fixed.
   ?palette=… in the URL pins one (used by the compare page). */
const Ctx = createContext(null);

export function PaletteProvider({ children }) {
  const pinned = !import.meta.env.SSR && new URLSearchParams(location.search).get("palette");
  /* the colours menu is gone, so the site always auto-cycles (only ?palette=… pins one) */
  const [mode, setModeState] = useState(() => (pinned ? "fixed" : "auto"));
  const [current, setCurrent] = useState(() => {
    const p = pinned || (!import.meta.env.SSR && document.documentElement.dataset.palette) || "zodiac";
    return PALETTES.some(x => x.id === p) ? p : "zodiac";
  });
  const [theme, setTheme] = useState(() => (!import.meta.env.SSR && document.documentElement.dataset.theme) || "light");
  const active = useRef(null);
  // Change all inherited colours once, then fade between the two rendered views.
  useEffect(() => {
    const root = document.documentElement;
    const existing = root.dataset.palette || "zodiac";
    if (existing === current && (root.dataset.theme || "light") === theme) return;
    const apply = () => {
      if (current === "zodiac") delete root.dataset.palette;
      else root.dataset.palette = current;
      root.dataset.theme = theme;
    };
    if (!document.startViewTransition || new URLSearchParams(location.search).has("still") || document.hidden ||
        matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }
    root.classList.add("palette-fade");
    const fade = document.startViewTransition(apply);
    const skip = () => fade.skipTransition();
    const cleanup = () => {
      window.removeEventListener("scroll", skip);
      window.removeEventListener("pointerdown", skip);
      if (active.current === fade) {
        root.classList.remove("palette-fade");
        active.current = null;
      }
    };
    active.current = fade;
    window.addEventListener("scroll", skip, { passive: true });
    window.addEventListener("pointerdown", skip);
    fade.finished.then(cleanup, cleanup);
    return () => { skip(); cleanup(); };
  }, [current, theme]);

  // No frame-by-frame timer. Defer changes during scrolling or playback.
  useEffect(() => {
    if (mode !== "auto" || new URLSearchParams(location.search).has("still")) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer, lastScroll = -Infinity, lastY = window.scrollY;
    const scroll = () => { lastScroll = performance.now(); lastY = window.scrollY; };
    const advance = () => {
      if (document.hidden || motion.matches) return;
      if (window.scrollY !== lastY) scroll();
      if (performance.now() - lastScroll < 400 || document.querySelector(".player.open, .splash")) {
        timer = setTimeout(advance, 600);
        return;
      }
      setCurrent(c => PALETTES[(PALETTES.findIndex(p => p.id === c) + 1) % PALETTES.length].id);
      timer = setTimeout(advance, CYCLE_MS);
    };
    const reset = () => {
      clearTimeout(timer);
      if (!document.hidden && !motion.matches) timer = setTimeout(advance, CYCLE_MS);
    };
    reset();
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", reset);
    motion.addEventListener("change", reset);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", reset);
      motion.removeEventListener("change", reset);
    };
  }, [mode]);

  const choose = useCallback(id => { setModeState("fixed"); setCurrent(id); ls.set("bs-palette", id); }, []);
  const toggleAuto = useCallback(() => {
    setModeState(m => { const n = m === "auto" ? "fixed" : "auto"; ls.set("bs-palette", n === "auto" ? "auto" : current); return n; });
  }, [current]);
  const toggleTheme = useCallback(() => setTheme(t => { const n = t === "dark" ? "light" : "dark"; ls.set("bs-theme", n); return n; }), []);

  return <Ctx.Provider value={{ current, mode, choose, toggleAuto, theme, toggleTheme }}>{children}</Ctx.Provider>;
}
export const usePalette = () => useContext(Ctx);
