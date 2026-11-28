import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CATEGORIES, MARQUEES, REVIEWS, SERVICES, SITE, SOCIAL_CARDS, UPWORK, WORKS } from "../data/site";
import { usePlayer } from "../context/Player";
import { useSound } from "../context/Sound";
import { REDUCED, asset, ratio, useKeepQuery, ytThumb } from "../lib/util";
import { Glare, SplitHeading } from "../lib/motion";
import Icon from "./Icons";

/* ---------- section header ---------- */
export function SectionHead({ kicker, title, children }) {
  return (
    <div className="section-head">
      <div><p className="kicker">{kicker}</p><SplitHeading>{title}</SplitHeading></div>
      {children}
    </div>
  );
}

/* ---------- arrow pill button ---------- */
export function Pill({ to, href, onClick, children, icon = "arrowR", ...rest }) {
  const inner = <>{children} <span className="pill-ico"><Icon name={icon} /></span></>;
  if (to) return <Link className="pill" to={to} {...rest}>{inner}</Link>;
  if (href) return <a className="pill" href={href} {...rest}>{inner}</a>;
  return <button className="pill" type="button" onClick={onClick} {...rest}>{inner}</button>;
}

/* ---------- services ---------- */
export function Services() {
  const keep = useKeepQuery();
  return (
    <section className="panel section" id="services">
      <SectionHead kicker="What I make" title={<>One studio, <span>every</span> format</>}>
        <p>16:9, 9:16, 4:3. Everything from fully AI-generated films to edited creator content, written, directed and finished in-house.</p>
      </SectionHead>
      <div className="services">
        {SERVICES.map(s => (
          <Link key={s.n} className="service" to={`/work${keep}#${s.cat}`}>
            <span className="num">{s.n}</span><span className="go"><Icon name="arrowUR" /></span>
            <span className="s-ico"><Icon name={s.icon} /></span>
            <h3>{s.title}</h3><p>{s.text}</p><Glare />
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------- kinetic marquee bands (speed up with scroll) ---------- */
export function Marquees() {
  const ref = useRef(null);
  useGSAP(() => {
    if (REDUCED) return;
    const tweens = gsap.utils.toArray(".marquee .track", ref.current).map((t, i) =>
      i % 2 ? gsap.fromTo(t, { xPercent: -50 }, { xPercent: 0, duration: 26, ease: "none", repeat: -1 })
            : gsap.to(t, { xPercent: -50, duration: 26, ease: "none", repeat: -1 }));
    ScrollTrigger.create({
      onUpdate: self => {
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 6);
        tweens.forEach(t => gsap.to(t, { timeScale: boost, duration: .2, overwrite: true, onComplete: () => gsap.to(t, { timeScale: 1, duration: 1 }) }));
      },
    });
    gsap.utils.toArray(".marquee", ref.current).forEach((m, i) =>
      gsap.fromTo(m, { rotate: i % 2 ? 4 : -4 }, { rotate: i % 2 ? -1 : 1, ease: "none", scrollTrigger: { trigger: m, start: "top bottom", end: "bottom top", scrub: true } }));
  }, { scope: ref });
  return (
    <div ref={ref} aria-hidden="true">
      {MARQUEES.map((words, i) => (
        <div key={i} className={`marquee${i % 2 ? " alt" : ""}`}>
          <div className="track">
            {[0, 1, 2, 3].map(copy => (
              <span key={copy}>
                {words.map((w, j) => <b key={j} className={w.startsWith("*") ? "outline" : undefined} style={{ fontWeight: "inherit" }}>{w.replace(/^\*/, "")}<i style={{ marginLeft: 34 }}>{i % 2 ? "●" : "✦"}</i></b>)}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- video card (any ratio) ---------- */
export function VideoCard({ w, index = 0, style }) {
  const { openWork } = usePlayer();
  const vid = useRef(null);
  const r = ratio(w.ratio);
  return (
    <button className="vcard" type="button"
      style={{ "--ar": r.ar, "--arn": r.arn, "--h": w.h || 0, animationDelay: `${index * 50}ms`, ...style }}
      onMouseEnter={() => vid.current?.play().catch(() => {})} onMouseLeave={() => vid.current?.pause()}
      onClick={() => openWork(w)}>
      <div className="poster" />
      {w.youtube ? <img src={ytThumb(w.youtube)} alt="" loading="lazy" />
        : w.src ? <video ref={vid} src={asset(w.src)} muted loop playsInline preload="metadata" /> : null}
      <span className="chip">{CATEGORIES[w.cat]}</span><span className="ratio">{w.ratio}</span>
      <span className="p"><Icon name="play" /></span>
      <div className="meta"><h4>{w.title}</h4><span>{w.client}</span></div>
    </button>
  );
}

/* ---------- 3D rotating work carousel ---------- */
export function Carousel3D({ works = WORKS }) {
  const host = useRef(null), ring = useRef(null);
  const st = useRef({ rot: 0, vel: 0, R: 400, dragging: false, hovering: false, moved: 0, lastX: 0 });
  const { play } = useSound();

  useEffect(() => {
    const s = st.current, cards = [...ring.current.children], n = cards.length, step = 360 / n;
    const layout = () => {
      const total = cards.reduce((a, c) => a + c.offsetWidth + 60, 0) * 1.15;
      s.R = Math.max(total / (2 * Math.PI), innerWidth < 900 ? 260 : 460);
      cards.forEach((c, i) => { const p = `rotateY(${i * step}deg) translateZ(${s.R}px)`; c.style.setProperty("--place", p); c.style.transform = p; });
    };
    layout(); addEventListener("resize", layout);
    let raf;
    const tick = () => {
      if (!s.dragging) { s.rot += (s.hovering || REDUCED ? 0 : -0.06) + s.vel; s.vel *= .93; }
      ring.current.style.transform = `translateZ(${-s.R}px) rotateY(${s.rot}deg)`;
      cards.forEach((c, i) => { const a = (((i * step + s.rot) % 360) + 540) % 360 - 180; c.classList.toggle("far", Math.abs(a) > 80); });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const move = e => { if (!s.dragging) return; const d = e.clientX - s.lastX; s.lastX = e.clientX; s.rot += d * .22; s.vel = d * .22; s.moved += Math.abs(d); };
    const up = () => { if (s.dragging && s.moved > 30) play("whoosh", .3); s.dragging = false; };
    addEventListener("pointermove", move); addEventListener("pointerup", up);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", layout); removeEventListener("pointermove", move); removeEventListener("pointerup", up); };
  }, [works, play]);

  const spin = d => {
    play("whoosh", .35);
    const s = st.current, o = { v: s.rot };
    gsap.to(o, { v: s.rot + d * (360 / works.length), duration: .9, ease: "power3.out", onUpdate: () => (s.rot = o.v) });
  };

  return (
    <>
      <div className="carousel3d" ref={host}
        onPointerEnter={() => (st.current.hovering = true)} onPointerLeave={() => (st.current.hovering = false)}
        onPointerDown={e => Object.assign(st.current, { dragging: true, moved: 0, lastX: e.clientX, vel: 0 })}
        onClickCapture={e => { if (st.current.moved > 6) { e.stopPropagation(); e.preventDefault(); } }}>
        <div className="ring" ref={ring}>
          {works.map((w, i) => <VideoCard key={w.title + i} w={w} style={{ animation: "none" }} />)}
        </div>
      </div>
      <div className="carousel-nav">
        <button className="round" type="button" aria-label="Spin left" onClick={() => spin(1)}><Icon name="arrowL" /></button>
        <span>Drag to spin · tap to play</span>
        <button className="round solid" type="button" aria-label="Spin right" onClick={() => spin(-1)}><Icon name="arrowR" /></button>
      </div>
    </>
  );
}

/* ---------- Upwork reviews ---------- */
export function Reviews({ kicker = "Client feedback", title = <>Every review: <span>5 stars</span></>, note = "From real clients on Upwork. Repeat clients keep coming back." }) {
  return (
    <section className="panel section" id="reviews">
      <SectionHead kicker={kicker} title={title}>{note && <p>{note}</p>}</SectionHead>
      <div className="rev-grid">
        <div className="score">
          <span className="verified">✓ Verified on Upwork</span>
          <div><div className="big">{UPWORK.rating}</div><div className="stars">★★★★★</div></div>
          <ul>
            <li><span>Client reviews</span><b>{UPWORK.reviews} · all 5★</b></li>
            <li><span>Job Success Score</span><b>{UPWORK.jss}</b></li>
            <li><span>Jobs completed</span><b>{UPWORK.jobs}</b></li>
            <li><span>Badge</span><b>{UPWORK.badge}</b></li>
          </ul>
          <Glare />
        </div>
        {REVIEWS.map(r => (
          <article key={r.text} className="review">
            <div className="stars">★★★★★</div>
            <blockquote>“{r.text}”</blockquote>
            <footer><span className="av">{r.who[0]}</span><div>{r.who}<small>{r.what}</small></div></footer>
            <Glare />
          </article>
        ))}
        <a className="review more" href={SITE.upwork} target="_blank" rel="noopener">
          <h3>Read all {UPWORK.reviews} reviews on Upwork</h3>
          <p>Full feedback history, job details and ratings, straight from the source.</p>
          <span className="round"><Icon name="arrowUR" /></span>
          <Glare />
        </a>
      </div>
    </section>
  );
}

/* ---------- social cards ---------- */
export function SocialCards() {
  return (
    <section className="panel section" id="socials">
      <SectionHead kicker="Follow the studio" title={<>Find me <span>online</span></>}>
        <p>New drops, experiments and behind-the-scenes, straight from the studio.</p>
      </SectionHead>
      <div className="social-cards">
        {SOCIAL_CARDS.map(c => {
          const href = SITE[c.key];
          const cls = `scard${c.key === "upwork" ? " upwork" : ""}${href ? "" : " soon"}`;
          const body = <>
            <div className="top"><Icon name={c.key} /><span className="arrow">{href ? <Icon name="arrowUR" /> : "Soon"}</span></div>
            <div><h3>{c.label}</h3><span>{c.note}</span></div><Glare />
          </>;
          return href ? <a key={c.key} className={cls} href={href} target="_blank" rel="noopener">{body}</a>
            : <div key={c.key} className={cls} aria-disabled="true">{body}</div>;
        })}
      </div>
    </section>
  );
}

/* ---------- contact band ---------- */
export function Contact({ kicker = "Let’s work together", title = <>Got a story? <span>Let’s film it.</span></>, sub = "Tell me about your brand, product or idea. I’ll reply with ideas for your first video." }) {
  const links = [
    { key: "mail", label: "Email me", href: SITE.email && `mailto:${SITE.email}`, primary: true },
    { key: "whatsapp", label: "WhatsApp", href: SITE.whatsapp && `https://wa.me/${SITE.whatsapp}` },
    { key: "instagram", label: "Instagram", href: SITE.instagram },
    { key: "tiktok", label: "TikTok", href: SITE.tiktok },
    { key: "x", label: "X", href: SITE.x },
    { key: "linkedin", label: "LinkedIn", href: SITE.linkedin },
    { key: "upwork", label: "Upwork", href: SITE.upwork },
  ];
  return (
    <section className="panel section contact" id="contact">
      <p className="kicker">{kicker}</p>
      <SplitHeading>{title}</SplitHeading>
      <p className="sub">{sub}</p>
      <div className="socials">
        {links.map(s => s.href ? (
          <a key={s.key} className={`social${s.primary ? " primary" : ""}`} href={s.href} {...(s.key === "mail" ? {} : { target: "_blank", rel: "noopener" })}><Icon name={s.key} /><span>{s.label}</span></a>
        ) : (
          <span key={s.key} className={`social soon${s.primary ? " primary" : ""}`} aria-disabled="true"><Icon name={s.key} /><span>{s.label}</span><span className="soon-tag">Soon</span></span>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-foot">
      <span>© {new Date().getFullYear()} {SITE.studio} {SITE.studioSuffix}</span>
      <span>Created &amp; written by <b>{SITE.director}</b></span>
    </footer>
  );
}

/* ---------- count-up number ---------- */
export function CountUp({ value, delay = 1 }) {
  const ref = useRef(null);
  useGSAP(() => {
    const raw = String(value), num = parseFloat(raw);
    if (REDUCED || isNaN(num)) return;
    const dec = (raw.split(".")[1] || "").replace(/\D/g, "").length, suf = raw.replace(/[\d.]/g, ""), o = { v: 0 };
    gsap.to(o, { v: num, duration: 2, ease: "power2.out", delay, onUpdate: () => ref.current && (ref.current.textContent = o.v.toFixed(dec) + suf) });
  }, { scope: ref });
  return <b ref={ref}>{value}</b>;
}

/* ---------- featured project card ---------- */
export function FeaturedCard() {
  const { openWork } = usePlayer();
  const real = WORKS.filter(w => !w.sample);
  const list = (real.length ? real : WORKS).slice(0, 5);
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (REDUCED || hover) return;
    const t = setInterval(() => setI(x => (x + 1) % list.length), 5000);
    return () => clearInterval(t);
  }, [hover, list.length]);
  const w = list[i];
  const go = d => setI(x => (x + d + list.length) % list.length);
  return (
    <article className="glass-red feat" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div>
        <div className="t"><span>{CATEGORIES[w.cat]}</span><span>{String(i + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}</span></div>
        <h3>{w.title}</h3>
        <p>{w.client} · {w.ratio}</p>
        <div className="ctrl">
          <button className="open" type="button" onClick={() => openWork(w)}>Watch project</button>
          <button className="round" type="button" aria-label="Previous project" onClick={() => go(-1)}><Icon name="arrowL" /></button>
          <button className="round solid" type="button" aria-label="Next project" onClick={() => go(1)}><Icon name="arrowR" /></button>
        </div>
      </div>
      <button className="thumb" type="button" aria-label="Play featured project" onClick={() => openWork(w)}>
        {w.youtube ? <img src={ytThumb(w.youtube)} alt="" /> : <div className="poster" style={{ "--h": w.h || 0 }} />}
      </button>
      <Glare />
    </article>
  );
}
