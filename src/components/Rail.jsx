import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { PALETTES, SITE } from "../data/site";
import { usePalette } from "../context/Palette";
import { useSound } from "../context/Sound";
import { useKeepQuery } from "../lib/util";
import Icon from "./Icons";

/* Fixed side menu (bottom dock on phones) + colour-palette popover */
export default function Rail() {
  const keep = useKeepQuery();
  const nav = useNavigate();
  const pal = usePalette();
  const snd = useSound();
  const [open, setOpen] = useState(false);
  const popRef = useRef(null), barRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = e => { if (!popRef.current?.contains(e.target) && !e.target.closest('[data-rail="palette"]')) setOpen(false); };
    const esc = e => e.key === "Escape" && setOpen(false);
    document.addEventListener("click", close); addEventListener("keydown", esc);
    return () => { document.removeEventListener("click", close); removeEventListener("keydown", esc); };
  }, [open]);

  /* progress bar for the auto-cycle */
  useEffect(() => {
    let raf;
    const loop = () => { if (barRef.current) barRef.current.style.width = pal.progress.current * 100 + "%"; raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [pal.progress]);

  const intro = () => {
    const b = document.querySelector("[data-open-intro]");
    if (b) b.click(); else nav("/" + keep);
  };

  return (
    <>
      <nav className="rail" aria-label="Side menu">
        <NavLink to={"/" + keep} end data-tip="Home"><Icon name="home" /></NavLink>
        <NavLink to={"/work" + keep} data-tip="Work"><Icon name="work" /></NavLink>
        <NavLink to={"/about" + keep} data-tip="About"><Icon name="about" /></NavLink>
        <Link to={"/" + keep + "#reviews"} className="hide-sm" data-tip="Reviews"><Icon name="star" /></Link>
        <a href="#contact" data-tip="Contact"><Icon name="chat" /></a>
        <span className="sep" />
        <span className="me" title={SITE.director}><span>{SITE.director[0]}</span></span>
        <span className="sep" />
        <button type="button" className="hide-sm" data-tip="Watch intro" onClick={intro}><Icon name="playCircle" /></button>
        <button type="button" data-rail="palette" data-tip="Colours" aria-expanded={open} onClick={() => { setOpen(o => !o); snd.play("click", .5); }}><span className="swatch-dot" /></button>
        <button type="button" data-tip="Page background" onClick={() => { pal.toggleTheme(); snd.play("click", .5); }}><Icon name="moon" /></button>
        <button type="button" data-tip="Sound" aria-pressed={snd.on} onClick={snd.toggle}><Icon name={snd.on ? "snd" : "mute"} /></button>
      </nav>

      <div className={`pal-pop${open ? " open" : ""}`} role="dialog" aria-label="Colour palettes" ref={popRef}>
        <h4>Colour palette</h4>
        <button type="button" className="auto" aria-pressed={pal.mode === "auto"} onClick={() => { pal.toggleAuto(); snd.play("click", .5); }}>
          <span>Auto-cycle all palettes</span><span className="tog" />
        </button>
        <div className="pal-bar"><i ref={barRef} /></div>
        {PALETTES.map(p => (
          <button key={p.id} type="button" aria-pressed={pal.mode !== "auto" && pal.current === p.id} onClick={() => pal.choose(p.id)}>
            <span className="chips">{p.chips.map(c => <i key={c} style={{ background: c }} />)}</span>{p.name}
          </button>
        ))}
      </div>
    </>
  );
}
