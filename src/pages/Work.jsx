import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATEGORIES, SITE, WORKS } from "../data/site";
import { SplitHeading, usePageMotion } from "../lib/motion";
import { HeroShell } from "../components/Hero";
import { Contact, Footer, VideoCard } from "../components/Sections";

const KEYS = ["all", ...Object.keys(CATEGORIES)];
const JUMPS = [["ai-animation", "AI", "Animation"], ["ai-ugc", "AI", "UGC"], ["ai-video", "AI", "Video"], ["ugc", "Edited", "UGC"], ["youtube", "Long-form", "YouTube"]];

export default function Work() {
  const page = useRef(null), filtersRef = useRef(null);
  const { hash, search } = useLocation();
  const nav = useNavigate();
  const fromHash = hash.slice(1);
  const [cat, setCat] = useState(KEYS.includes(fromHash) ? fromHash : "all");
  usePageMotion(page);

  useEffect(() => { if (KEYS.includes(fromHash)) setCat(fromHash); }, [fromHash]);
  useEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 300); return () => clearTimeout(t); }, [cat]);

  const pick = (k, scroll = false) => {
    setCat(k);
    nav({ search, hash: k === "all" ? "" : k }, { replace: true });
    if (scroll) filtersRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const list = cat === "all" ? WORKS : WORKS.filter(w => w.cat === cat);

  return (
    <div className="page" ref={page}>
      <HeroShell sub kicker={`${SITE.studio} ${SITE.studioSuffix} · Portfolio`} word="The Work">
        <div className="sub-body">
          <div>
            <SplitHeading className="hero-title" onScroll={false} delay={.4}>Every <span>format</span>, every platform</SplitHeading>
            <p className="lede" style={{ marginTop: 14 }}>Landscape, vertical and classic 4:3. Tap any piece to watch it at its real size.</p>
          </div>
          <div className="cat-row">
            {JUMPS.map(([k, small, big]) => (
              <button key={k} className="glass" type="button" onClick={() => pick(k, true)}><small>{small}</small><b>{big}</b><span className="glare" /></button>
            ))}
          </div>
        </div>
      </HeroShell>

      <section className="panel section">
        <div className="filters" ref={filtersRef}>
          {KEYS.map(k => (
            <button key={k} type="button" aria-pressed={cat === k} onClick={() => pick(k)}>
              {k === "all" ? "All work" : CATEGORIES[k]}<span className="n">{k === "all" ? WORKS.length : WORKS.filter(w => w.cat === k).length}</span>
            </button>
          ))}
        </div>
        <div className="masonry" key={cat}>
          {list.map((w, i) => <VideoCard key={w.title + i} w={w} index={i} />)}
        </div>
      </section>

      <Contact kicker="Like what you see?" title={<>Your video <span>is next.</span></>} sub="Send a quick message and I’ll come back with ideas, a timeline and pricing." />
      <Footer />
    </div>
  );
}
