import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { CYCLE_MS, PALETTES } from "../data/site";
import { ls } from "../lib/util";
import { useSound } from "./Sound";

/* Palette state: auto-cycles through every palette, or stays fixed.
   ?palette=… in the URL pins one (used by the compare page). */
const Ctx = createContext(null);

export function PaletteProvider({ children }) {
  const { play } = useSound();
  const pinned = new URLSearchParams(location.search).get("palette");
  const [mode, setModeState] = useState(() => (pinned ? "fixed" : ls.get("bs-palette") === "auto" || !ls.get("bs-palette") ? "auto" : "fixed"));
  const [current, setCurrent] = useState(() => {
    const p = pinned || document.documentElement.dataset.palette || "zodiac";
    return PALETTES.some(x => x.id === p) ? p : "zodiac";
  });
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  const [tick, setTick] = useState(0);          // increments on each change → glitch triggers
  const progress = useRef(0);                    // 0..1 of the current cycle, read by the popover bar
  const first = useRef(null);
  if (first.current === null) first.current = current;

  /* write to <html> — the CSS @property transitions do the fade */
  useEffect(() => {
    const r = document.documentElement;
    if (current === "zodiac") delete r.dataset.palette; else r.dataset.palette = current;
    if (first.current === current) return;   // first render (and React dev double-run): no glitch
    first.current = current;
    setTick(t => t + 1);
    play("glitch", .18);
  }, [current, play]);

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  /* auto-cycle clock (pauses when the tab is hidden) */
  useEffect(() => {
    if (mode !== "auto") { progress.current = 0; return; }
    let raf, last = performance.now(), elapsed = 0;
    const loop = now => {
      const dt = Math.min(now - last, 100); last = now;
      if (!document.hidden) {
        elapsed += dt;
        if (elapsed >= CYCLE_MS) {
          elapsed = 0;
          setCurrent(c => PALETTES[(PALETTES.findIndex(p => p.id === c) + 1) % PALETTES.length].id);
        }
        progress.current = elapsed / CYCLE_MS;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [mode]);

  const choose = useCallback(id => { setModeState("fixed"); setCurrent(id); ls.set("bs-palette", id); }, []);
  const toggleAuto = useCallback(() => {
    setModeState(m => { const n = m === "auto" ? "fixed" : "auto"; ls.set("bs-palette", n === "auto" ? "auto" : current); return n; });
  }, [current]);
  const toggleTheme = useCallback(() => setTheme(t => { const n = t === "dark" ? "light" : "dark"; ls.set("bs-theme", n); return n; }), []);

  return <Ctx.Provider value={{ current, mode, choose, toggleAuto, progress, tick, theme, toggleTheme }}>{children}</Ctx.Provider>;
}
export const usePalette = () => useContext(Ctx);
