/* Line icons used across the site */
const P = {
  arrowR: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowL: <path d="M19 12H5M11 6l-6 6 6 6" />,
  arrowUR: <path d="M7 17L17 7M8 7h9v9" />,
  arrowDR: <path d="M7 7l10 10M17 8v9H8" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></>,
  chevron: <path d="M7 10l5 5 5-5" />,
  home: <path d="M3.5 10.5L12 4l8.5 6.5V20a1 1 0 0 1-1 1H15v-6H9v6H4.5a1 1 0 0 1-1-1z" />,
  work: <><rect x="4" y="4" width="6.5" height="6.5" rx="1.6" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" /></>,
  about: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  star: <path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9l-5.3 2.7 1-5.8-4.2-4.1 5.9-.9z" />,
  chat: <path d="M20.5 12a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.1-4.2A8.5 8.5 0 1 1 20.5 12z" />,
  playCircle: <><circle cx="12" cy="12" r="9" /><path d="M10 8.5v7l5.5-3.5z" fill="currentColor" /></>,
  moon: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />,
  snd: <><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /></>,
  mute: <><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" /><path d="M16 9.5l5 5M21 9.5l-5 5" /></>,
  phone: <><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></>,
  camera: <><rect x="3" y="6" width="13" height="12" rx="2.5" /><path d="M16 10l5-3v10l-5-3" /></>,
  cut: <><circle cx="6" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" /><path d="M8 7.5L20 18M8 16.5L20 6" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 7l8 6 8-6" /></>,
  whatsapp: <><path d="M20.5 12a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.1-4.2A8.5 8.5 0 1 1 20.5 12z" /><path d="M9 8.5c0 3.5 2.8 6.5 6.5 6.5l1-1.6-2-1-1 .8a4 4 0 0 1-2.2-2.2l.8-1-1-2z" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".8" fill="currentColor" /></>,
  upwork: <path d="M3 6v6a4 4 0 0 0 8 0V6M11 10c1 4 3 7 6 7a3.5 3.5 0 0 0 0-7c-2.5 0-4 2-5 5l-1.5 6" />,
};
const F = {
  play: <path d="M8 5.5v13a.6.6 0 0 0 .9.5l10.4-6.5a.6.6 0 0 0 0-1L8.9 5a.6.6 0 0 0-.9.5z" />,
  tiktok: <path d="M16.2 2.5c.4 2.7 2 4.3 4.5 4.5v3.3a7.8 7.8 0 0 1-4.5-1.4v6.4a6 6 0 1 1-6-6h.6v3.4a2.7 2.7 0 1 0 2.1 2.6V2.5z" />,
  x: <path d="M17.8 2.5h3.3l-7.2 8.2 8.4 10.8h-6.6l-5.2-6.7-5.9 6.7H1.3l7.7-8.8L1 2.5h6.8l4.7 6.1zm-1.2 17.1h1.8L6.6 4.3h-2z" />,
  linkedin: <path d="M5 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM3.2 9.3h3.6V21H3.2zM9.2 9.3h3.5v1.6c.5-.9 1.8-1.9 3.6-1.9 3.8 0 4.5 2.5 4.5 5.7V21h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9.2z" />,
};

export default function Icon({ name, className = "" }) {
  const filled = name in F;
  return (
    <svg className={`ico${filled ? " fill" : ""} ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      {filled ? F[name] : P[name]}
    </svg>
  );
}
