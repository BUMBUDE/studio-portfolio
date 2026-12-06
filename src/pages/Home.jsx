import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SITE, UPWORK } from "../data/site";
import { usePlayer } from "../context/Player";
import { FINE, REDUCED, asset, useKeepQuery } from "../lib/util";
import { SplitHeading, usePageMotion } from "../lib/motion";
import { CreditBadge, HeroShell } from "../components/Hero";
import { SPLASH_MS, splashShowing } from "../components/Chrome";
import Icon from "../components/Icons";
import { WorkSlider, Contact, CountUp, FeaturedCard, Footer, Marquees, Pill, Reviews, SectionHead, Services, SocialCards } from "../components/Sections";

export default function Home() {
  const page = useRef(null), screen = useRef(null);
  const keep = useKeepQuery();
  const { openIntro } = usePlayer();
  const [hasVideo, setHasVideo] = useState(__HAS_INTRO__);
  const [delay] = useState(() => (splashShowing() ? SPLASH_MS / 1000 - .2 : .1));
  usePageMotion(page);

  /* hero entrance (plays once, then everything stays put) + gentle pointer tilt on the 16:9 screen */
  useGSAP(() => {
    if (REDUCED) return;
    const once = { ease: "power3.out", clearProps: "transform,opacity" };
    gsap.from(".hero-video", { y: 40, opacity: 0, duration: 1.1, delay: delay + .35, ...once });
    gsap.from(".hero-left > *:not(.hero-title)", { y: 24, opacity: 0, stagger: .08, duration: .9, delay: delay + .5, ...once });
    gsap.from(".hero-bottom > *", { y: 24, opacity: 0, stagger: .1, duration: .9, delay: delay + .7, ...once });
    if (!FINE) return;
    const hero = page.current.querySelector(".hero");
    const move = e => {
      const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      gsap.to(screen.current, { rotateY: x * 6, rotateX: -y * 4, transformPerspective: 1400, duration: .8, ease: "power3.out" });
    };
    const leave = () => gsap.to(screen.current, { rotateY: 0, rotateX: 0, duration: .8, ease: "power3.out" });
    hero.addEventListener("pointermove", move); hero.addEventListener("pointerleave", leave);
    return () => { hero.removeEventListener("pointermove", move); hero.removeEventListener("pointerleave", leave); };
  }, { scope: page });

  return (
    <div className="page" ref={page}>
      <HeroShell kicker={<CreditBadge />} word={SITE.studio} wordLabel="Studio name" delay={delay}>
        <div className="hero-body">
          <div className="hero-left">
            <div className="steps" aria-hidden="true"><span><i />01</span><span><i /></span><span><i /></span></div>
            <SplitHeading className="hero-title" onScroll={false} delay={delay + .4}>AI films that <span>move</span> people</SplitHeading>
            <p className="lede">AI animation, AI UGC ads and cinematic edits, written and directed by {SITE.director}. Made to stop the scroll.</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Pill icon="arrowDR" data-open-intro="" onClick={() => openIntro(hasVideo)}>Watch Intro</Pill>
              <Link className="ghost" to={"/work" + keep}>See the work</Link>
            </div>
          </div>

          {/* 16:9 intro video */}
          <div className="hero-video">
            <div className={`screen${hasVideo ? " has-video" : ""}`} ref={screen}>
              {__HAS_INTRO__ && <video src={asset(SITE.introTeaser)} poster={asset(SITE.introPoster)} muted loop autoPlay playsInline preload="metadata" onLoadedData={() => setHasVideo(true)} />}
              <div className="screen-ph">
                <div className="row"><span className="rec"><i />Intro</span><span>16:9</span></div>
                <h3>Your AI intro plays here<small>DROP public/assets/intro.mp4</small></h3>
              </div>
              <i className="corner c1" /><i className="corner c2" /><i className="corner c3" /><i className="corner c4" />
              <button className="big-play" type="button" aria-label="Play intro video" onClick={() => openIntro(hasVideo)}><Icon name="play" /></button>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <FeaturedCard />
          <div className="spacer" />
          <div className="stats-notch">
            <div><CountUp value={UPWORK.jss} delay={delay + 1} /><span>Job success</span></div>
            <div><CountUp value={UPWORK.rating} delay={delay + 1} /><span>Upwork rating</span></div>
            <div><CountUp value={String(UPWORK.jobs)} delay={delay + 1} /><span>Jobs completed</span></div>
          </div>
        </div>
      </HeroShell>

      <Services />
      <Marquees />

      <section className="panel section">
        <SectionHead kicker="Selected work" title={<>Made for the <span>scroll</span></>}>
          <Pill to={"/work" + keep}>View all work</Pill>
        </SectionHead>
        <WorkSlider />
      </section>

      <Reviews />
      <SocialCards />
      <Contact />
      <Footer />
    </div>
  );
}
