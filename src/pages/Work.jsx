import { useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { metadata, pages } from "../data/search";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATEGORIES, SITE, WORKS } from "../data/site";
import { SplitHeading, usePageMotion } from "../lib/motion";
import { HeroShell } from "../components/Hero";
import { Contact, Footer, VideoCard } from "../components/Sections";

const KEYS = ["all", ...Object.keys(CATEGORIES)];
const JUMPS = [["ai-animation", "AI", "Animation"], ["ai-ugc", "AI", "UGC"], ["ai-video", "AI", "Video"], ["saas", "SaaS", "Motion Graphics"], ["ugc", "Edited", "UGC"], ["youtube", "Long-form", "YouTube"]];

export default function Work() {
  const page = useRef(null), filtersRef = useRef(null);
  const { hash, search, pathname } = useLocation();
  const info = metadata(pathname);
  const nav = useNavigate();
  const fromHash = hash.slice(1);
  const cat = info.cat || (KEYS.includes(fromHash) ? fromHash : "all");
  usePageMotion(page);

  useEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 300); return () => clearTimeout(t); }, [cat]);

  const dest = k => (pages["/work/"+k] ? "/work/"+k : "/work") + search + (k === "youtube" ? "#youtube" : "#projects");
  /* ?q=… comes from the search box in the top bar */
  const q = (new URLSearchParams(search).get("q") || "").trim();
  const matches = w => !q || `${w.title} ${w.client} ${CATEGORIES[w.cat]}`.toLowerCase().includes(q.toLowerCase());
  const list = (cat === "all" ? WORKS : WORKS.filter(w => w.cat === cat)).filter(matches);
  const clearSearch = () => { const p = new URLSearchParams(search); p.delete("q"); nav({ search: p.toString() ? "?" + p : "", hash }, { replace: true }); };
  useEffect(() => { if (q) setTimeout(() => filtersRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 200); }, [q]);

  return (
    <div className="page" ref={page}>
      <HeroShell sub kicker={`${SITE.studio} ${SITE.studioSuffix} · Portfolio`} word="The Work">
        <div className="sub-body">
          <div>
            <SplitHeading key={pathname} className="hero-title" onScroll={false} delay={.4}>{info.cat ? info.heading : <>Every <span>format</span>, every platform</>}</SplitHeading>
            <p className="lede" style={{ marginTop: 14 }}>{info.description}</p>
          </div>
          <div className="cat-row">
            {JUMPS.map(([k, small, big]) => (
              <Link key={k} className="glass" to={dest(k)}><small>{small}</small><b>{big}</b><span className="glare" /></Link>
            ))}
          </div>
        </div>
      </HeroShell>

      <section className="panel section">
        <div className="filters" id="projects" ref={filtersRef}>
          {KEYS.map(k => (
            <button key={k} type="button" aria-pressed={cat === k} onClick={() => nav(dest(k))}>
              {k === "all" ? "All work" : CATEGORIES[k]}<span className="n">{k === "all" ? WORKS.length : WORKS.filter(w => w.cat === k).length}</span>
            </button>
          ))}
        </div>
        {q && (
          <div className="search-note">
            <span>{list.length} result{list.length === 1 ? "" : "s"} for “{q}”</span>
            <button type="button" className="ghost" onClick={clearSearch}>Clear search</button>
          </div>
        )}
        {q && !list.length && <p className="empty-note">Nothing matches that yet. Try another word, or clear the search to see everything.</p>}
        <div className="masonry" key={cat + q}>
          {list.map((w, i) => <VideoCard key={w.title + i} w={w} index={i} />)}
        </div>
        {import.meta.env.SSR && <noscript><h2>Watch the videos</h2>
          {list.filter(w => w.src).map(w => <p key={w.src}><a href={"/" + w.src}>{w.title}</a></p>)}
        </noscript>}
      </section>

      <Contact kicker="Like what you see?" title={<>Your video <span>is next.</span></>} sub="Send a quick message and I’ll come back with ideas, a timeline and pricing." />
      <Footer />
    </div>
  );
}
