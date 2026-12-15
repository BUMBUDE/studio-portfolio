import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CATEGORIES, MARQUEES, REVIEWS, SERVICES, SITE, SOCIAL_CARDS, UPWORK, WORKS } from "../data/site";
import { usePlayer } from "../context/Player";
import { FINE, REDUCED, asset, media, ratio, useKeepQuery, ytThumb } from "../lib/util";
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
  }, { scope: ref });
  return (
    <div ref={ref} className="marquee-wrap" aria-hidden="true">
      {MARQUEES.map((words, i) => (
        <div key={i} className={`marquee${i % 2 ? " alt" : ""}`}>
          <div className="track">
            {[0, 1, 2, 3].map(copy => (
              <span key={copy}>
                {words.map((w, j) => <b key={j} className={w.startsWith("*") ? "outline" : undefined} style={{ fontWeight: "inherit" }}>{w.replace(/^\*/, "")}<i>{i % 2 ? "●" : "✦"}</i></b>)}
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
  const [preview, setPreview] = useState(false);
  const r = ratio(w.posterRatio || w.ratio);
  return (
    <button className="vcard" type="button" data-poster-ratio={w.posterRatio}
      style={{ "--ar": r.ar, "--arn": r.arn, "--h": w.h || 0, animationDelay: `${index * 50}ms`, ...style }}
      onMouseEnter={() => FINE && !REDUCED && setPreview(true)} onMouseLeave={() => setPreview(false)}
      onClick={() => { setPreview(false); openWork(w); }}>
      <div className="poster" />
      {w.youtube ? <img src={ytThumb(w.youtube)} alt="" loading="lazy" />
        : w.src ? <>
            {w.poster && <img src={asset(w.poster)} alt="" loading="lazy" decoding="async" />}
            {/* Silent preview, created only while a mouse is over the card. Don't give it a
                poster: video posters ignore lazy loading and would all download at once. */}
            {preview && <video src={media(w.src)} autoPlay muted loop playsInline />}
          </> : null}
      <span className="chip">{CATEGORIES[w.cat]}</span><span className="ratio">{w.ratio}</span>
      <span className="p"><Icon name="play" /></span>
      <div className="meta"><h4>{w.title}</h4><span>{w.client}</span></div>
    </button>
  );
}

/* ---------- work slider: one tidy row, every card the same height, swipe / drag / arrows ---------- */
export function WorkSlider({ works = WORKS }) {
  const track = useRef(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: 0 });
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const t = track.current; if (!t) return;
    setEdge({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth > t.scrollWidth - 8 });
  };
  useEffect(() => { update(); addEventListener("resize", update); return () => removeEventListener("resize", update); }, []);

  const step = d => {
    const t = track.current, card = t.querySelector(".vcard");
    t.scrollBy({ left: d * ((card?.offsetWidth || 300) + 16), behavior: "smooth" });
  };
  /* mouse drag (touch already swipes natively) */
  const onDown = e => { if (e.pointerType !== "mouse") return; Object.assign(drag.current, { down: true, x: e.clientX, left: track.current.scrollLeft, moved: 0 }); };
  const onMove = e => {
    const d = drag.current; if (!d.down) return;
    const dx = e.clientX - d.x; d.moved = Math.abs(dx);
    if (d.moved > 4) track.current.classList.add("dragging");
    track.current.scrollLeft = d.left - dx;
  };
  const onUp = () => { drag.current.down = false; track.current.classList.remove("dragging"); };

  return (
    <div className="slider">
      <div className={`slider-track${edge.start ? " at-start" : ""}${edge.end ? " at-end" : ""}`} ref={track}
        onScroll={update} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={onUp}
        onClickCapture={e => { if (drag.current.moved > 6) { e.stopPropagation(); e.preventDefault(); drag.current.moved = 0; } }}>
        {works.map((w, i) => <VideoCard key={w.title + i} w={w} />)}
      </div>
      <div className="slider-nav">
        <button className="round" type="button" aria-label="Previous" disabled={edge.start} onClick={() => step(-1)}><Icon name="arrowL" /></button>
        <span>Swipe or drag · tap to play</span>
        <button className="round solid" type="button" aria-label="Next" disabled={edge.end} onClick={() => step(1)}><Icon name="arrowR" /></button>
      </div>
    </div>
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
        <a className="review more" href={SITE.upwork || "#contact"} {...(SITE.upwork ? { target: "_blank", rel: "noopener" } : {})}>
          <h3>{SITE.upwork ? <>Read all {UPWORK.reviews} reviews on Upwork</> : <>Want to be the next 5-star review?</>}</h3>
          <p>{SITE.upwork ? "Full feedback history, job details and ratings, straight from the source." : "Tell me about your project and I’ll reply with ideas, a timeline and pricing."}</p>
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
        {SOCIAL_CARDS.filter(c => c.key !== "upwork" || SITE.upwork).map(c => {
          const href = c.key === "whatsapp" ? (SITE.whatsapp && `https://wa.me/${SITE.whatsapp}`) : SITE[c.key];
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
  const [status, setStatus] = useState("idle");
  const busy = status === "sending";
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const body = JSON.stringify(Object.fromEntries(new FormData(form)));
    setStatus("sending");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" }, body, signal: controller.signal
      });
      if (response.status === 400) return setStatus("invalid");
      if (response.status === 429) return setStatus("limited");
      if (!response.ok || (await response.json()).ok !== true) throw new Error();
      form.reset();
      setStatus("sent");
    } catch { setStatus("failed"); }
    finally { clearTimeout(timeout); }
  }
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
      <form className="project-enquiry" method="POST" action="/api/contact" onSubmit={submit}
        onChange={() => { if (!busy && status !== "idle") setStatus("idle"); }}>
        <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
        <label>Your name<input readOnly={busy} name="name" autoComplete="name" maxLength={100} required /></label>
        <label>Your email<input readOnly={busy} name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        <label>Tell me about your project<textarea readOnly={busy} name="message" rows={4} maxLength={5000} required /></label>
        <button className="social primary" type="submit" disabled={busy}>{busy ? "Sending…" : "Send message"} <Icon name="mail" /></button>
        <small role="status">
          {status === "sent" && "Thanks! Your message was sent. I’ll reply by email."}
          {status === "invalid" && "Please check your name, email and message."}
          {status === "limited" && "Please wait a minute before trying again."}
          {status === "failed" && "I couldn’t confirm your message was sent. Your text is still here. "}
          {(status === "failed" || status === "limited") && <> Email me directly at <a style={{textDecoration:"underline"}} href={`mailto:${SITE.email}`}>{SITE.email}</a>.</>}
        </small>
      </form>
      <div className="socials">
        {links.filter(s => s.key !== "upwork" || s.href).map(s => s.href ? (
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
        {w.youtube ? <img src={ytThumb(w.youtube)} alt="" /> : w.poster ? <img src={asset(w.poster)} alt="" /> : <div className="poster" style={{ "--h": w.h || 0 }} />}
      </button>
      <Glare />
    </article>
  );
}
