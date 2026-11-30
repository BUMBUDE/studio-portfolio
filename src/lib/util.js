import { useLocation } from "react-router-dom";
import { SITE } from "../data/site";

export const ls = {
  get(k, area = "localStorage") { try { return window[area].getItem(k); } catch { return null; } },
  set(k, v, area = "localStorage") { try { window[area].setItem(k, v); } catch { /* ignore */ } },
};

export const ratio = r => {
  const [w, h] = (r || "16:9").split(":").map(Number);
  return { ar: `${w}/${h}`, arn: +(w / h).toFixed(4) };
};

export const ytThumb = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/* public/ files, respecting the deploy base path */
export const asset = p => (p && !/^https?:/.test(p) ? import.meta.env.BASE_URL + p.replace(/^\//, "") : p);

/* motion off when the visitor asks for less motion, or with ?still in the URL (handy for checking layouts) */
export const REDUCED = typeof matchMedia !== "undefined" &&
  (matchMedia("(prefers-reduced-motion: reduce)").matches || new URLSearchParams(location.search).has("still"));
export const FINE = typeof matchMedia !== "undefined" && matchMedia("(pointer: fine)").matches;

/* ?palette=…&compare=1 (used by the compare page) sticks while you click around */
export function useKeepQuery() {
  const { search } = useLocation();
  const q = new URLSearchParams(search), k = new URLSearchParams();
  ["palette", "compare"].forEach(x => q.has(x) && k.set(x, q.get(x)));
  const s = k.toString();
  return s ? `?${s}` : "";
}
export const isCompare = () => new URLSearchParams(location.search).has("compare");

/* Work videos: from R2 when SITE.mediaBase is set, otherwise from public/.
   Preview images and the intro always stay in the project. */
export const media = p => (SITE.mediaBase && p?.startsWith("assets/work/") ? `${SITE.mediaBase}/${p.slice("assets/".length)}` : asset(p));
