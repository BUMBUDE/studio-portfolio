import { Children, cloneElement, isValidElement, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FINE, REDUCED } from "./util";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Page-wide motion. Kept calm on purpose: content fades up a little ONCE as it
   arrives, then is left exactly where the layout puts it (no scaling, folding or
   scroll-linked movement that could push boxes over each other). Desktop adds a
   gentle hover tilt and magnetic buttons. */
export function usePageMotion(scope, deps = []) {
  useGSAP(() => {
    if (REDUCED) return;
    const settle = { ease: "power2.out", clearProps: "transform,opacity" };
    gsap.utils.toArray(".page > .panel:not(.hero)").forEach(p => {
      gsap.from(p, { y: 32, opacity: 0, duration: .8, ...settle, scrollTrigger: { trigger: p, start: "top 94%", once: true } });
    });
    ScrollTrigger.batch(".services > *, .social-cards > *, .rev-grid > *, .tl-item, .tools span", {
      start: "top 95%", once: true,
      onEnter: els => gsap.from(els, { y: 18, opacity: 0, stagger: .06, duration: .6, ...settle }),
    });

    if (!FINE) return;
    const off = [];
    const on = (el, ev, fn) => { el.addEventListener(ev, fn); off.push(() => el.removeEventListener(ev, fn)); };
    gsap.utils.toArray(".service, .scard, .review, .score, .feat, .duo .card, .cat-row button").forEach(el => {
      el.setAttribute("data-tilt3d", "");
      on(el, "pointermove", e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--gx", x * 100 + "%"); el.style.setProperty("--gy", y * 100 + "%");
        gsap.to(el, { rotateY: (x - .5) * 7, rotateX: -(y - .5) * 7, transformPerspective: 1200, duration: .5, ease: "power2.out" });
      });
      on(el, "pointerleave", () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: .6, ease: "power3.out" }));
    });
    gsap.utils.toArray(".pill, .upwork-btn, .ghost").forEach(el => {
      on(el, "pointermove", e => { const r = el.getBoundingClientRect(); gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * .15, y: (e.clientY - r.top - r.height / 2) * .2, duration: .4, ease: "power3.out" }); });
      on(el, "pointerleave", () => gsap.to(el, { x: 0, y: 0, duration: .5, ease: "power3.out" }));
    });
    return () => off.forEach(f => f());
  }, { scope, dependencies: deps, revertOnUpdate: true });
}

/* Headline that reveals word by word (accent words keep their colour) */
function splitNode(node, key = "k") {
  if (typeof node === "string") {
    return node.split(/(\s+)/).filter(Boolean).map((part, i) =>
      /^\s+$/.test(part) ? part : <span className="w" key={`${key}-${i}`}><span>{part}</span></span>);
  }
  if (isValidElement(node) && node.type !== "br") {
    return cloneElement(node, { key }, ...Children.toArray(node.props.children).flatMap((c, i) => splitNode(c, `${key}-${i}`)));
  }
  return node;
}
export function SplitHeading({ as: Tag = "h2", className = "h2", children, delay = 0, onScroll = true }) {
  const ref = useRef(null);
  useGSAP(() => {
    if (REDUCED) return;
    gsap.from(ref.current.querySelectorAll(".w > span"), {
      yPercent: 105, duration: .8, stagger: .05, ease: "power3.out", delay, clearProps: "transform",
      scrollTrigger: onScroll ? { trigger: ref.current, start: "top 92%", once: true } : undefined,
    });
  }, { scope: ref });
  return <Tag ref={ref} className={`${className} split`}>{Children.toArray(children).flatMap((c, i) => splitNode(c, `s${i}`))}</Tag>;
}

/* Glare highlight to drop inside tilt cards */
export const Glare = () => <span className="glare" aria-hidden="true" />;
