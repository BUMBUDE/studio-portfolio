import { useRef } from "react";
import { SITE, TIMELINE, TOOLS } from "../data/site";
import { Glare, SplitHeading, usePageMotion } from "../lib/motion";
import { HeroShell } from "../components/Hero";
import { Contact, Footer, Reviews, SectionHead, SocialCards } from "../components/Sections";

export default function About() {
  const page = useRef(null);
  usePageMotion(page);
  const studio = `${SITE.studio} ${SITE.studioSuffix}`;

  return (
    <div className="page" ref={page}>
      <HeroShell sub kicker="The studio · The storyteller" word="About">
        <div className="sub-body" style={{ marginBottom: 30 }}>
          <SplitHeading className="hero-title" onScroll={false} delay={.4}>Two names, <span>one vision</span></SplitHeading>
          <p className="lede">{studio} is the production house. {SITE.director} is the creative voice behind every frame.</p>
        </div>
        <div className="duo">
          <article className="card glass">
            <span className="role">The production house</span>
            <h3>{studio}</h3>
            <p>Handles production: AI generation, animation, editing, motion graphics, sound and delivery. You send a brief, get a first cut fast, and receive organised files at the end.</p>
            <Glare />
          </article>
          <article className="card glass-red">
            <span className="role">Director · Creative director · Writer</span>
            <h3>{SITE.director}</h3>
            <p>Handles the story: concepts, scripts, hooks and art direction. Pacing and tone are matched to each brand, high-energy for viral shorts and slower and story-driven for long-form.</p>
            <Glare />
          </article>
        </div>
      </HeroShell>

      <section className="panel section">
        <SectionHead kicker="History" title={<>The <span>journey</span> so far</>}>
          <p>From e-learning edits to AI films. Every Upwork contract has ended with 5 stars.</p>
        </SectionHead>
        <div className="timeline">
          {TIMELINE.map(t => (
            <div key={t.title} className="tl-item">
              <span className="yr">{t.yr}</span>
              <div><h4>{t.title}</h4><p>{t.text}</p></div>
              <span className={`badge${t.live ? " live" : ""}`}>{t.badge}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel section">
        <SectionHead kicker="Toolkit" title={<>What’s in the <span>kit</span></>} />
        <div className="tools">
          {TOOLS.ai.map(t => <span key={t} className="ai">{t}</span>)}
          {TOOLS.edit.map(t => <span key={t}>{t}</span>)}
        </div>
      </section>

      <Reviews title={<>What clients <span>say</span></>} note="" />
      <SocialCards />
      <Contact kicker="Say hello" title={<>Let’s make something <span>worth watching.</span></>} sub="Email, WhatsApp or DM. Use whichever is easiest for you." />
      <Footer />
    </div>
  );
}
