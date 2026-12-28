import { SITE, WORKS } from "./site.js";

export const origin = "https://kaenofficial.com";
export const pages = {
  "/": ["AI Video Production, UGC Ads & Animation", "Kaen writes and directs AI films, creator-style product ads and animated shorts at Bumbude Studios. Watch the portfolio or send a project brief.", null, "rhode-pocket-blush"],
  "/work": ["Video Portfolio | AI Ads, Films & Motion Graphics", "Explore Kaen’s AI UGC ads, short films, SaaS motion graphics and creator edits. Filter the portfolio by format and watch each project in full.", null, "raycast-saas"],
  "/about": ["About Kaen, AI Video Creator & Director", "Meet Kaen, the creative director behind Bumbude Studios. See how scripts, AI production, editing and sound come together in the studio’s work.", null, "keke-cake-and-chaos"],
  "/work/ai-ugc": ["AI UGC Ads for Beauty, Skincare & Food", "Watch creator-style product demos, unboxings and taste tests. These independent AI concepts show how a product looks, feels and fits into a routine.", "ai-ugc", "rhode-pocket-blush"],
  "/work/saas": ["SaaS Product Videos & Motion Graphics", "See how Kaen uses interface animation and motion graphics to explain software features in product films for apps including Raycast, Figma and Discord.", "saas", "raycast-saas"],
  "/work/ai-animation": ["AI Animation & Short Films", "Watch Keke, Cake & Chaos, an animated short by Kaen. A wedding cake delivery goes sideways when a goat joins the ride in a yellow keke.", "ai-animation", "keke-cake-and-chaos"],
  "/work/ai-video": ["AI Commercials & Film Trailers", "Explore cinematic AI video by Kaen, from the streets of London to the runaway keke in the trailer for Keke, Cake & Chaos.", "ai-video", "keke-trailer-hd"],
  "/work/ugc": ["Short-Form Video Editing for Reels & TikTok", "Watch creator edits, podcast clips and talking-head videos. Kaen combines tight cuts, captions and motion graphics for vertical social video.", "ugc", "conte-short"]
};
export function metadata(path) {
  const [heading,description,cat,slug] = pages[path] || pages["/"];
  const image = origin + "/" + WORKS.find(w => w.src === "assets/work/" + slug + ".mp4").poster;
  const title = heading + " | Bumbude Studios";
  const url = origin + path;
  return {title, description, image, url, cat, heading};
}
export function tags(path) {
  const {title,description,image,url} = metadata(path);
  return {description, "og:type":"website", "og:site_name":"Bumbude Studios", "og:title":title,
    "og:description":description, "og:image":image, "og:url":url, "twitter:card":"summary_large_image",
    "twitter:title":title, "twitter:description":description, "twitter:image":image,
    robots:pages[path] ? "index,follow,max-image-preview:large" : "noindex"};
}
export function schema(path) {
  const {title,description,url,cat} = metadata(path);
  const studio = {"@type":"Organization","@id":origin+"/#studio",name:"Bumbude Studios",url:origin+"/",
    sameAs:[SITE.instagram,SITE.tiktok,SITE.x].filter(Boolean)};
  const page = {"@type":path==="/about"?"AboutPage":path.startsWith("/work")?"CollectionPage":"WebPage",
    name:title,url,description,publisher:{"@id":studio["@id"]}};
  if(cat) page.mainEntity={"@type":"ItemList",itemListElement:WORKS.filter(w=>w.cat===cat&&w.src).map((w,i)=>({
    "@type":"ListItem",position:i+1,name:w.title,url:origin+"/"+w.src
  }))};
  return {"@context":"https://schema.org","@graph":[studio,page]};
}
