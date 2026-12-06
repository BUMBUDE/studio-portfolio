import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { SITE } from "../data/site";
import { useKeepQuery } from "../lib/util";
import Icon from "./Icons";

/* Frosted-glass top bar: search · page pills · hire button · profile chip.
   Sticks to the top of the screen and floats over the hero. */
export default function TopBar() {
  const keep = useKeepQuery();
  const nav = useNavigate();
  const { pathname, search } = useLocation();
  const [q, setQ] = useState(() => new URLSearchParams(search).get("q") || "");
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const chip = useRef(null), input = useRef(null);

  useEffect(() => {
    const on = () => setScrolled(scrollY > 40);
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!menu) return;
    const close = e => { if (!chip.current?.contains(e.target)) setMenu(false); };
    const esc = e => e.key === "Escape" && setMenu(false);
    document.addEventListener("click", close); addEventListener("keydown", esc);
    return () => { document.removeEventListener("click", close); removeEventListener("keydown", esc); };
  }, [menu]);
  useEffect(() => { setMenu(false); setSearchOpen(false); }, [pathname]);
  useEffect(() => { if (searchOpen) input.current?.focus(); }, [searchOpen]);

  const submit = e => {
    e.preventDefault();
    const p = new URLSearchParams(keep.slice(1));
    if (q.trim()) p.set("q", q.trim());
    nav(`/work${p.toString() ? "?" + p : ""}`);
    input.current?.blur();
  };
  const link = to => to + keep;

  return (
    <div className="topbar-wrap">
      <header className={`topbar${scrolled ? " scrolled" : ""}${searchOpen ? " searching" : ""}`}>
        {/* studio × director lockup: the two names working hand in hand */}
        <Link to={link("/")} className="tb-brand" aria-label={`${SITE.studio} × ${SITE.director}, home`}>
          <span className="tb-mark">{SITE.studio[0]}</span>
          <span className="tb-studio">{SITE.studio}</span>
          <span className="tb-x" aria-hidden="true">×</span>
          <span className="tb-kaen">{SITE.director}</span>
        </Link>

        <nav className="tb-links" aria-label="Main">
          <NavLink to={link("/")} end>Home</NavLink>
          <NavLink to={link("/work")}>Work</NavLink>
          <NavLink to={link("/about")}>About</NavLink>
          <Link to={link("/") + "#reviews"}>Reviews</Link>
          <a href="#contact">Contact</a>
        </nav>

        <div className="tb-right">
          <form className="tb-search" role="search" onSubmit={submit}>
            <button type="button" className="tb-search-btn" aria-label="Search work" onClick={() => setSearchOpen(o => !o)}><Icon name="search" /></button>
            <Icon name="search" className="tb-search-ico" />
            <input ref={input} type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search work" aria-label="Search work"
              onBlur={() => setTimeout(() => setSearchOpen(false), 150)} />
          </form>
          {SITE.upwork && <a className="tb-icon" href={SITE.upwork} target="_blank" rel="noopener" aria-label="Hire on Upwork, available for work" title="Available for work · Hire on Upwork">
            <Icon name="upwork" /><i className="tb-dot" />
          </a>}
          <div className="tb-chip-wrap" ref={chip}>
            <button type="button" className="tb-chip" aria-haspopup="menu" aria-expanded={menu} onClick={() => setMenu(m => !m)}>
              <span className="tb-avatar">{SITE.director[0]}</span>
              <span className="tb-name"><b>{SITE.director}</b><small>Director · Writer</small></span>
              <span className="tb-caret"><Icon name="chevron" /></span>
            </button>
            {menu && (
              <div className="tb-menu" role="menu">
                <Link role="menuitem" to={link("/about")}>About {SITE.director}</Link>
                <Link role="menuitem" to={link("/work")}>See the work</Link>
                {SITE.upwork && <a role="menuitem" href={SITE.upwork} target="_blank" rel="noopener">Hire on Upwork ↗</a>}
                <a role="menuitem" href="#contact" onClick={() => setMenu(false)}>Contact</a>
              </div>
            )}
          </div>
        </div>
      </header>
    </div>
  );
}
