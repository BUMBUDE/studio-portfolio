/* =========================================================
   SITE CONTENT — edit everything here
   ---------------------------------------------------------
   • studio: the big name. Change it here and it updates
     everywhere (splash, giant wordmark, footer, titles).
   • Any link left as "" shows as a dimmed "Soon" button.
   • Files in /public are served from the site root, so
     public/assets/intro.mp4 is "assets/intro.mp4" here.
   ========================================================= */
export const SITE = {
  studio: "Bumbude",          // working name, still to be decided
  studioSuffix: "Studios",
  director: "Kaen",
  email: "bumbudeofficial@gmail.com",
  whatsapp: "",               // digits only, international format, e.g. "2348012345678"
  instagram: "https://www.instagram.com/kaen0_01",
  tiktok: "https://www.tiktok.com/@kaen0_02",
  x: "https://x.com/Kaen0_01",
  linkedin: "",
  upwork: "",  // Upwork links are hidden on purpose. Paste the profile link here to show them again.
  /* Where the work videos live. "" = public/assets/work/ in this project.
     Once R2 is connected: "https://media.kaenofficial.com" (no slash at the end). */
  mediaBase: "",
  introTeaser: "assets/intro-teaser.mp4",  // short silent loop for the home-page screen
  introPoster: "assets/intro.webp",
  introVideo: "assets/intro.mp4",  // 16:9 AI intro → put the file at public/assets/intro.mp4
};

/* Real Upwork numbers (pulled 28 Nov 2026) */
export const UPWORK = { rating: "5.0", jss: "100%", jobs: 7, reviews: 6, badge: "Top Rated" };

export const CATEGORIES = {
  "ai-animation": "AI Animation",
  "ai-ugc": "AI UGC",
  "ai-video": "AI Video",
  "saas": "SaaS Motion Graphics",
  "ugc": "UGC & Short-form",
  "youtube": "YouTube & Long-form",
};

/* Work. ratio: "16:9" | "9:16" | "4:3" | "1:1" …
   Use ONE of: youtube: "VIDEO_ID"  or  src: "assets/work/file.mp4" (file in public/assets/work/)
   Items marked sample: true are placeholders — replace them. */
export const WORKS = [
  /* ---- real work (web copies made with scripts/encode-video.sh) ----
     Order here = order on the site. AI videos first, London Kaen M leading. */
  { title: "London Kaen M", cat: "ai-video", client: "AI film", ratio: "4:3", src: "assets/work/london-kaen-m.mp4", poster: "assets/work/london-kaen-m.webp" },
  { title: "Raycast SaaS Video", cat: "saas", client: "SaaS product film · motion graphics", ratio: "16:9", src: "assets/work/raycast-saas.mp4", poster: "assets/work/raycast-saas.webp" },
  { title: "Figma SaaS Video", cat: "saas", client: "SaaS product film · motion graphics", ratio: "16:9", src: "assets/work/figma-saas.mp4", poster: "assets/work/figma-saas.webp" },
  { title: "Discord SaaS Video", cat: "saas", client: "SaaS product film · motion graphics", ratio: "16:9", src: "assets/work/discord-saas.mp4", poster: "assets/work/discord-saas.webp" },
  { title: "Duemo SaaS Video", cat: "saas", client: "SaaS product film · motion graphics", ratio: "16:9", src: "assets/work/duemo.mp4", poster: "assets/work/duemo.webp" },
  { title: "Shazam SaaS Video", cat: "saas", client: "SaaS product film · motion graphics", ratio: "16:9", src: "assets/work/shazam-saas.mp4", poster: "assets/work/shazam-saas.webp" },
  { title: "Ripplo SaaS Video", cat: "saas", client: "SaaS product film · motion graphics", ratio: "16:9", src: "assets/work/ripllo-saas.mp4", poster: "assets/work/ripllo-saas.webp" },
  { title: "Keke Trailer HD", cat: "ai-video", client: "AI trailer", ratio: "16:9", src: "assets/work/keke-trailer-hd.mp4", poster: "assets/work/keke-trailer-hd.webp" },
  { title: "Kaen Taxi", cat: "ai-video", client: "AI commercial film", ratio: "16:9", src: "assets/work/kaen-taxi.mp4", poster: "assets/work/kaen-taxi.webp" },
  { title: "Conte Short", cat: "ugc", client: "Creator tips talking-head edit · motion graphics", ratio: "9:16", src: "assets/work/conte-short.mp4", poster: "assets/work/conte-short.webp" },
  { title: "TH Short", cat: "ugc", client: "Talking-head edit · motion graphics", ratio: "9:16", src: "assets/work/th-short.mp4", poster: "assets/work/th-short.webp" },
  { title: "Keke 15", cat: "ai-video", client: "AI short", ratio: "9:16", src: "assets/work/keke-15.mp4", poster: "assets/work/keke-15.webp" },
  { title: "Podcast Short", cat: "ugc", client: "Podcast talking-head edit · motion graphics", ratio: "9:16", src: "assets/work/podcast-short.mp4", poster: "assets/work/podcast-short.webp" },
  { title: "Jazzy's B", cat: "ai-video", client: "AI commercial video", ratio: "16:9", src: "assets/work/jazzys-b.mp4", poster: "assets/work/jazzys-b.webp" },
  { title: "Poke SaaS Video", cat: "saas", client: "SaaS spec ad · motion graphics", ratio: "16:9", src: "assets/work/poke-saas-video.mp4", poster: "assets/work/poke-saas-video.webp" },
  { title: "Piggyvest SaaS Video", cat: "saas", client: "SaaS spec ad · motion graphics", ratio: "16:9", src: "assets/work/piggyvest-saas.mp4", poster: "assets/work/piggyvest-saas.webp" },
  { title: "Keke Cake and Chaos", cat: "ai-animation", client: "AI animated short film", ratio: "16:9", src: "assets/work/keke-cake-and-chaos.mp4", poster: "assets/work/keke-cake-and-chaos.webp" },
  /* UGC, in Kaen's chosen order */
  { title: "Social Daddy", cat: "ugc", client: "UGC · narration", ratio: "9:16", src: "assets/work/social-daddy.mp4", poster: "assets/work/social-daddy.webp" },
  { title: "Body 1", cat: "ugc", client: "UGC · narration", ratio: "9:16", src: "assets/work/body-1.mp4", poster: "assets/work/body-1.webp" },
  { title: "Tovan", cat: "ugc", client: "UGC · narration", ratio: "9:16", src: "assets/work/tovan.mp4", poster: "assets/work/tovan.webp" },
  { title: "Test 102Q", cat: "ugc", client: "UGC · narration", ratio: "9:16", src: "assets/work/test-102q.mp4", poster: "assets/work/test-102q.webp" },
  { title: "Donn", cat: "ugc", client: "UGC · narration", ratio: "9:16", src: "assets/work/donn.mp4", poster: "assets/work/donn.webp" },
  { title: "Social Media Edits", cat: "ugc", client: "Short-form edits", ratio: "9:16", src: "assets/work/social-media-edits.mp4", poster: "assets/work/social-media-edits.webp" },
  { title: "Promo Ad Edits", cat: "ugc", client: "Promo ad edit", ratio: "9:16", src: "assets/work/promo-ad-edits.mp4", poster: "assets/work/promo-ad-edits.webp" },
  { title: "Aidan Test", cat: "ugc", client: "UGC · narration", ratio: "9:16", src: "assets/work/aidan-test.mp4", poster: "assets/work/aidan-test.webp" },
  { title: "JO 12–13", cat: "ugc", client: "UGC · narration", ratio: "9:16", src: "assets/work/jo-12-13.mp4", poster: "assets/work/jo-12-13.webp" },

  /* ---- placeholders for categories with no real work yet (delete as you add real ones) ---- */
  { title: "Rhode Pocket Blush", cat: "ai-ugc", client: "Car makeup vlog · 25s · Spec ad", ratio: "9:16", src: "assets/work/rhode-pocket-blush.mp4", poster: "assets/work/rhode-pocket-blush.jpg", posterRatio: "4:3" },
  { title: "Whipped Body Butter", cat: "ai-ugc", client: "Texture demo · 18s · Spec ad", ratio: "9:16", src: "assets/work/whipped-body-butter.mp4", poster: "assets/work/whipped-body-butter.jpg", posterRatio: "4:3" },
  { title: "Strawberry PB&J", cat: "ai-ugc", client: "Snack taste test · 20s · Spec ad", ratio: "9:16", src: "assets/work/strawberry-pbj.mp4", poster: "assets/work/strawberry-pbj.jpg", posterRatio: "4:3" },
  { title: "Rosemary Mint Hair Oil", cat: "ai-ugc", client: "Unboxing & scalp routine · 20s · Spec ad", ratio: "9:16", src: "assets/work/rosemary-mint-oil.mp4", poster: "assets/work/rosemary-mint-oil.jpg", posterRatio: "4:3" },
  { title: "Shearbutter UGC", cat: "ai-ugc", client: "Short-form skincare ad", ratio: "9:16", src: "assets/work/shearbutter-ugc.mp4", poster: "assets/work/shearbutter-cover.jpg", posterRatio: "4:3" },
  { title: "YouTube Edit (sample)", cat: "youtube", client: "Add your long-form edit", ratio: "16:9", h: 16, sample: true },
];

/* Real quotes from your Upwork feedback. Add the rest as you copy them over. */
export const REVIEWS = [
  { text: "He owned the editing process... felt much more like a real documentary than a basic faceless YouTube edit.", who: "YouTube documentary client", what: "Faceless documentary channel" },
  { text: "Great communication, always delivered on time, and followed instructions well.", who: "Repeat Upwork client", what: "Short-form & YouTube edits" },
];

export const SOCIAL_CARDS = [
  { key: "instagram", label: "Instagram", note: "Reels, behind the scenes" },
  { key: "tiktok", label: "TikTok", note: "AI shorts & experiments" },
  { key: "x", label: "X", note: "Process threads & drops" },
  { key: "whatsapp", label: "WhatsApp", note: "Message me directly" },
  { key: "upwork", label: "Upwork", note: `${UPWORK.badge} · ${UPWORK.jss} Job Success` },
];

export const SERVICES = [
  { n: "01", cat: "ai-animation", title: "AI Animation", text: "Characters, worlds and story-driven animated shorts.", icon: "star" },
  { n: "02", cat: "ai-ugc", title: "AI UGC", text: "Product ads for skincare, beauty and e-commerce that feel like real creator content.", icon: "phone" },
  { n: "03", cat: "ai-video", title: "AI Video", text: "Cinematic spec ads, trailers and music visuals, made with Seedance, Kling and Higgsfield.", icon: "camera" },
  { n: "04", cat: "ugc", title: "UGC & Edits", text: "Shorts, Reels, TikToks and documentary YouTube edits, with strong hooks and tight pacing.", icon: "cut" },
];

export const TIMELINE = [
  { yr: "2023", title: "Senior Video Editor, e-learning", text: "Produced course modules, tutorials and explainer videos, using animation, screen recordings and motion graphics to make complex topics clear.", badge: "Jan – Sep 2023" },
  { yr: "Media agency", title: "Creative Video Lead", text: "Led promo videos, social reels, ads and corporate pieces: colour, sound design and motion graphics, delivered on tight deadlines.", badge: "Agency" },
  { yr: "2024 – 2025", title: "Creative Video Editor, Propilot", text: "Short- and long-form edits for social and branded storytelling, with custom transitions, animated text and platform-ready exports.", badge: "Dec 2024 – Mar 2025" },
  { yr: "2025", title: "SilkPro product campaign", text: "Lead motion designer and scriptwriter: wrote ad scripts and built animated product showcases for TikTok, Instagram and YouTube Shorts.", badge: "Mar – Jul 2025" },
  { yr: "2025 – 2026", title: "Faceless YouTube & Shorts: repeat client", text: "Began with a kinetic-typography documentary channel and turned into four back-to-back contracts covering Shorts batches and long-form documentary edits.", badge: "Oct 2025 – Sep 2026" },
  { yr: "2026", title: "Short-form editor for a marketing agency", text: "Joined an agency editing team producing high-retention Reels and TikToks in Premiere Pro and After Effects.", badge: "Feb – May 2026" },
  { yr: "Now", title: "Social videos for Living Legacy By Design", text: "Ongoing social-media video production. Also now Top Rated on Upwork, with a 100% Job Success Score.", badge: "● Active", live: true },
];

export const TOOLS = {
  ai: ["Seedance 2.5", "Seedance 2.0", "Kling", "Higgsfield", "Magnific", "OpenArt"],
  edit: ["Premiere Pro", "After Effects", "CapCut", "Canva"],
};

/* Colour palettes the site cycles through (the colours themselves live in src/styles/style.css) */
export const PALETTES = [
  { id: "zodiac", name: "Zodiac Red", chips: ["#0b0b0d", "#ff2b2b", "#e3e3e6"] },
  { id: "newsprint", name: "Newsprint", chips: ["#F5EBDA", "#253FA4", "#E8463F"] },
  { id: "snowfall", name: "Snowfall", chips: ["#101D49", "#F7EB4F", "#82B0DB"] },
  { id: "freezing", name: "Freezing Blue", chips: ["#054960", "#FCFCFC", "#3E4044"] },
  { id: "tangerine", name: "Tangerine", chips: ["#123448", "#FF781F", "#DCEFF4"] },
];
export const CYCLE_MS = 9000;   // how long each palette stays on screen

export const MARQUEES = [
  ["AI Animation", "*AI UGC", "AI Film", "*UGC Edits", "YouTube"],
  [`Created & written by Kaen`, "*16:9", "9:16", "*4:3", "Every format"],
];
