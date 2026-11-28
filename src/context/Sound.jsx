import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { asset, isCompare, ls } from "../lib/util";

/* UI sounds from Documents/Claude-SFX (Pixabay licence, see public/assets/sfx/CREDITS.md).
   Off until the visitor turns them on — browsers block sound before a click anyway. */
const SFX = { click: "assets/sfx/click-soft.mp3", whoosh: "assets/sfx/whoosh-short.mp3", glitch: "assets/sfx/glitch-1.mp3", pop: "assets/sfx/pop.mp3" };
const Ctx = createContext({ on: false, toggle() {}, play() {} });

export function SoundProvider({ children }) {
  const [on, setOn] = useState(() => !isCompare() && ls.get("bs-sound") === "on");
  const onRef = useRef(on);
  onRef.current = on;

  const play = useCallback((name, vol = .4) => {
    if (!onRef.current) return;
    const a = new Audio(asset(SFX[name]));
    a.volume = vol; a.preservesPitch = false; a.playbackRate = .9 + Math.random() * .2;
    a.play().catch(() => {});
  }, []);

  const toggle = useCallback(() => {
    setOn(v => { ls.set("bs-sound", v ? "off" : "on"); onRef.current = !v; return !v; });
    setTimeout(() => play("pop", .5), 0);
  }, [play]);

  /* soft click on every link / button outside the side menu */
  useEffect(() => {
    const h = e => { if (e.target.closest("a, button") && !e.target.closest(".rail, .pal-pop")) play("click", .35); };
    document.addEventListener("click", h);
    return () => document.removeEventListener("click", h);
  }, [play]);

  return <Ctx.Provider value={{ on, toggle, play }}>{children}</Ctx.Provider>;
}
export const useSound = () => useContext(Ctx);
