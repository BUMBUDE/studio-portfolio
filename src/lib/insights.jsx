import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const key = "kaen-analytics";
const disabled = import.meta.env.SSR || navigator.globalPrivacyControl || navigator.doNotTrack === "1";
const pages = { "/": "Home", "/work": "Work", "/about": "About" };
let choice = null, previous;
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved?.expires > Date.now()) choice = saved;
  else if (saved) localStorage.removeItem(key);
} catch {}
const page = () => pages[location.pathname] || (location.pathname.startsWith("/work/") ? "Work" : "Home");

function record(kind, label = page()) {
  if (disabled || !choice?.id || choice.expires <= Date.now()) return;
  try {
    const host = document.referrer && new URL(document.referrer).hostname;
    const source = host && host !== location.hostname ? host : "direct";
    const body = JSON.stringify({ id: crypto.randomUUID(), visitor: choice.id, kind, label, source });
    fetch("https://insights.kaenofficial-studio.workers.dev/event", {
      method: "POST", credentials: "omit", referrerPolicy: "no-referrer", body, keepalive: true
    }).catch(() => {});
  } catch {}
}

const sessions = new WeakMap();
export function engagement(event, title) {
  const video = event.currentTarget;
  if (!choice?.id) return;
  let state = sessions.get(video);
  if (event.type === "playing" && !state) {
    state = { half: false };
    sessions.set(video, state);
    record("play", title);
  }
  if (!state) return;
  if (event.type === "timeupdate" && !state.half && video.duration > 0) {
    let seconds = 0;
    for (let i = 0; i < video.played.length; i++) seconds += video.played.end(i) - video.played.start(i);
    if (seconds >= video.duration / 2) { state.half = true; record("half", title); }
  }
  if (event.type === "ended") { record("end", title); sessions.delete(video); }
}

export function Insights() {
  const { pathname } = useLocation();
  const [visible, show] = useState(!choice);
  useEffect(() => {
    if (choice?.id && previous !== pathname) { previous = pathname; record("page"); }
  }, [pathname]);
  useEffect(() => {
    const edit = () => show(true);
    const click = e => { if (e.target.closest?.('a[href^="mailto:"]')) record("email"); };
    const submit = e => { if (e.target.matches(".project-enquiry")) record("form"); };
    window.addEventListener("analytics-options", edit);
    document.addEventListener("click", click);
    document.addEventListener("submit", submit);
    return () => {
      window.removeEventListener("analytics-options", edit);
      document.removeEventListener("click", click);
      document.removeEventListener("submit", submit);
    };
  }, []);
  function decide(yes) {
    const id = yes && !disabled ? choice?.id || crypto.randomUUID() : null;
    choice = { id, expires: Date.now() + 90 * 86400000 };
    try { localStorage.setItem(key, JSON.stringify(choice)); } catch {}
    if (!id) previous = undefined;
    else if (previous !== pathname) { previous = pathname; record("page"); }
    show(false);
  }
  if (!visible) return null;
  return <aside className="analytics-choice" aria-label="Analytics preferences">
    {disabled ? <p>Your browser privacy settings keep analytics off.</p> : <>
      <strong>Help improve this portfolio?</strong>
      <p>Allow a random browser ID and 90 days of analytics on Cloudflare for pages, videos, contact actions, country, device and referring site. Change your choice in the footer.</p>
      <button onClick={() => decide(true)}>Allow</button>
    </>}
    <button onClick={() => decide(false)}>{disabled ? "Close" : "Decline"}</button>
  </aside>;
}
