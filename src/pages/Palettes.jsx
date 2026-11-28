import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PALETTES } from "../data/site";
import { ls } from "../lib/util";
import "../styles/palettes.css";

/* Compare every palette side by side, live, in desktop or phone size */
const SIZES = { desktop: [1440, 900], phone: [390, 844] };
const PAGES = [["", "Home"], ["work", "Work"], ["about", "About"]];
const base = import.meta.env.BASE_URL;

export default function Palettes() {
  const [device, setDevice] = useState("desktop");
  const [page, setPage] = useState("");
  const [sync, setSync] = useState(false);
  const [picked, setPicked] = useState(() => ls.get("bs-palette"));
  const grid = useRef(null), syncRef = useRef(sync);
  syncRef.current = sync;

  useEffect(() => {
    const prev = document.documentElement.dataset.palette;
    document.documentElement.classList.add("cmp-page");
    return () => { document.documentElement.classList.remove("cmp-page"); if (prev) document.documentElement.dataset.palette = prev; };
  }, []);

  const fit = () => {
    const [w, h] = SIZES[device];
    grid.current?.querySelectorAll(".frame").forEach(fr => {
      const s = fr.clientWidth / w, f = fr.querySelector("iframe");
      fr.style.height = h * s + "px";
      Object.assign(f.style, { width: w + "px", height: h + "px", transform: `scale(${s})` });
    });
  };
  useLayoutEffect(() => { fit(); addEventListener("resize", fit); return () => removeEventListener("resize", fit); });

  /* optional synced scrolling between the four previews */
  const lock = useRef(false);
  const hook = f => {
    try {
      f.contentWindow.addEventListener("scroll", () => {
        if (!syncRef.current || lock.current) return;
        const d = f.contentDocument.documentElement, ratio = f.contentWindow.scrollY / Math.max(1, d.scrollHeight - f.contentWindow.innerHeight);
        lock.current = true;
        grid.current.querySelectorAll("iframe").forEach(o => { if (o !== f) { const od = o.contentDocument.documentElement; o.contentWindow.scrollTo(0, ratio * (od.scrollHeight - o.contentWindow.innerHeight)); } });
        requestAnimationFrame(() => (lock.current = false));
      });
    } catch { /* ignore */ }
  };
  const pick = id => { setPicked(id); ls.set("bs-palette", id); };

  return (
    <div className="cmp">
      <header>
        <div><h1>Palette compare</h1><p>Every palette running live, side by side. Scroll inside any preview.</p></div>
        <div className="controls">
          <div className="seg">{Object.keys(SIZES).map(d => <button key={d} type="button" aria-pressed={device === d} onClick={() => setDevice(d)}>{d[0].toUpperCase() + d.slice(1)}</button>)}</div>
          <div className="seg">{PAGES.map(([p, n]) => <button key={n} type="button" aria-pressed={page === p} onClick={() => setPage(p)}>{n}</button>)}</div>
          <button type="button" className="seg sync" onClick={() => setSync(s => !s)}>Scroll all together: {sync ? "on" : "off"}</button>
        </div>
      </header>
      <main ref={grid} className={device === "phone" ? "phone" : ""}>
        {PALETTES.map(p => (
          <section key={p.id} className={`cell${picked === p.id ? " picked" : ""}`}>
            <div className="meta"><h2>{p.name}</h2>
              <div className="sw">{p.chips.map(c => <span key={c} title={c}><i style={{ background: c }} /><b>{c}</b></span>)}</div>
            </div>
            <div className="frame"><iframe key={page + device} src={`${base}${page}?palette=${p.id}&compare=1`} title={`${p.name} preview`} onLoad={e => hook(e.currentTarget)} /></div>
            <div className="actions">
              <button type="button" className="pick" onClick={() => pick(p.id)}>{picked === p.id ? "✓ Picked" : "Pick this one"}</button>
              <a href={`${base}${page}?palette=${p.id}`} target="_blank" rel="noopener">Open full size ↗</a>
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
