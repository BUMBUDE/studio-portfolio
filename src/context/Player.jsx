import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { CATEGORIES, SITE } from "../data/site";
import { asset, media, ratio } from "../lib/util";
import Icon from "../components/Icons";
import { engagement } from "../lib/insights";

/* Full-screen video player. Shows each piece at its real aspect ratio. */
const Ctx = createContext({ open() {}, openWork() {}, openIntro() {} });

export function PlayerProvider({ children }) {
  const [item, setItem] = useState(null);
  const [failed, setFailed] = useState(false);

  const open = useCallback(v => { setFailed(false); setItem(v); }, []);
  const openWork = useCallback(w => open({ title: w.title, sub: `${CATEGORIES[w.cat]} · ${w.client}`, src: w.src, poster: w.poster, youtube: w.youtube, ratio: w.ratio, h: w.h }), [open]);
  const openIntro = useCallback(hasVideo => open({ title: "Intro", sub: `${SITE.studio} ${SITE.studioSuffix} · Created & written by ${SITE.director}`, src: hasVideo ? SITE.introVideo : "", poster: SITE.introPoster, ratio: "16:9" }), [open]);
  const close = useCallback(() => setItem(null), []);

  useEffect(() => {
    document.body.style.overflow = item ? "hidden" : "";
    if (!item) return;
    const k = e => e.key === "Escape" && close();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [item, close]);

  const r = ratio(item?.ratio);
  const msg = note => (
    <>
      <div className="poster" style={{ "--h": item.h || 0 }} />
      <div className="ph-msg"><h3>{item.title}</h3><p>{item.sub}</p><p style={{ marginTop: 14, fontSize: 12, opacity: .6 }}>{note}</p></div>
    </>
  );

  return (
    <Ctx.Provider value={{ open, openWork, openIntro }}>
      {children}
      <div className={`player${item ? " open" : ""}`} role="dialog" aria-modal="true" aria-label="Video player" onClick={e => e.target === e.currentTarget && close()}>
        {item && (
          <div className="player-box" style={{ "--ar": r.ar, "--arn": r.arn }}>
            {item.youtube ? (
              <iframe src={`https://www.youtube-nocookie.com/embed/${item.youtube}?autoplay=1&rel=0`} title={item.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            ) : item.src && !failed ? (
              <video key={item.src} src={media(item.src)} poster={item.poster ? asset(item.poster) : undefined}
                onPlaying={e => engagement(e, item.title)} onTimeUpdate={e => engagement(e, item.title)}
                onEnded={e => engagement(e, item.title)}
                controls controlsList="nodownload" autoPlay playsInline onError={() => setFailed(true)} />
            ) : msg(failed ? `Couldn’t load ${item.src}. Check the file is in public/.` : "Video not added yet. Set its src or youtube in src/data/site.js.")}
          </div>
        )}
        <button className="player-close" type="button" aria-label="Close video" onClick={close}><Icon name="close" /></button>
      </div>
    </Ctx.Provider>
  );
}
export const usePlayer = () => useContext(Ctx);
