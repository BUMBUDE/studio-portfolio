import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SITE, UPWORK } from "../data/site";
import { usePlayer } from "../context/Player";
import { FINE, REDUCED, asset, useKeepQuery } from "../lib/util";
import { SplitHeading, usePageMotion } from "../lib/motion";
import { HeroShell } from "../components/Hero";
import { splashShowing } from "../components/Chrome";
import Icon from "../components/Icons";
import { Carousel3D, Contact, CountUp, FeaturedCard, Footer, Marquees, Pill, Reviews, SectionHead, Services, SocialCards } from "../components/Sections";

export default function Home() {
  const page = useRef(null), screen = useRef(null);
  const keep = useKeepQuery();
  const { openIntro } = usePlayer();
  const [hasVideo, setHasVideo] = useState(false);
  const [delay] = useState(() => (splashShowing() ? 4.1 : .1));
  usePageMotion(page);

  /* hero entrance + scroll-away + pointer tilt on the 16:9 screen */
  useGSAP(() => {
    if (REDUCED) return;
    gsap.from(".hero-video", { y: 90, rotateX: 28, opacity: 0, transformPerspective: 1400, transformOrigin: "50% 100%", duration: 1.4, ease: "expo.out", delay: delay + .35 });
    gsap.from(".hero-left > *:not(.hero-title)", { y: 40, opacity: 0, stagger: .08, duration: 1, ease: "power3.out", delay: delay + .5 });
    gsap.from(".hero-bottom > *", { y: 50, opacity: 0, stagger: .1, duration: 1, ease: "power3.out", delay: delay + .7 });
    const st = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
    gsap.to(".hero .wordmark", { yPercent: 40, opacity: .2, ease: "none", scrollTrigger: st });
    gsap.to(".hero-video", { rotateX: 22, y: -60, scale: .9, transformPerspective: 1200, ease: "none", scrollTrigger: st });
    if (!FINE) return;
    const hero = page.current.querySelector(".hero");
    const move = e => {
      const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      gsap.to(screen.current, { rotateY: x * 16, rotateX: -y * 10, transformPerspective: 1100, duration: .8, ease: "power3.out" });
    };
    const leave = () => gsap.to(screen.current, { rotateY: 0, rotateX: 0, duration: 1.2, ease: "elastic.out(1,.5)" });
    hero.addEventListener("pointermove", move); hero.addEventListener("pointerleave", leave);
    return () => { hero.removeEventListener("pointermove", move); hero.removeEventListener("pointerleave", leave); };
  }, { scope: page });

  return (
    <div className="page" ref={page}>
      <HeroShell kicker={<>Created &amp; written by <b>{SITE.director}</b></>} word={SITE.studio} wordLabel="Studio name" delay={delay}>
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
              <video src={asset(SITE.introVideo)} muted loop autoPlay playsInline preload="metadata" onLoadedData={() => setHasVideo(true)} />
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
        <Carousel3D />
      </section>

      <Reviews />
      <SocialCards />
      <Contact />
      <Footer />
    </div>
  );
}
