import { build } from "vite";
import react from "@vitejs/plugin-react";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { metadata, origin, pages, schema, tags } from "../src/data/search.js";

process.env.NODE_ENV = "production";
await build({
  configFile: false, plugins: [react()], publicDir: false,
  define: { __HAS_INTRO__: JSON.stringify(existsSync("public/assets/intro.mp4")) },
  ssr: { noExternal: ["gsap","@gsap/react"] },
  build: { ssr: "src/render.jsx", outDir: "node_modules/.kaen-static", rollupOptions: { output: { entryFileNames:"render.mjs" } } }
});
const { render } = await import("../node_modules/.kaen-static/render.mjs");
const template = readFileSync("dist/index.html","utf8");
const escape = s => s.replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;");
mkdirSync("dist/work",{recursive:true});
for (const path of [...Object.keys(pages), "/palettes"]) {
  const {title,url} = metadata(path);
  const head = [
    '<title>'+escape(title)+'</title>',
    '<link rel="canonical" href="'+url+'">',
    ...Object.entries(tags(path)).map(([key,value])=>'<meta '+(key.startsWith("og:")?"property":"name")+'="'+key+'" content="'+escape(value)+'">'),
    '<script type="application/ld+json" id="studio-schema">'+JSON.stringify(schema(path)).replaceAll("<","\\u003c")+'</script>'
  ].join("\n");
  const body = path === "/palettes" ? "" : render(path);
  const html = template.replace(/<title>[\s\S]*?<meta name="description"[^>]*>/,()=>head)
    .replace('<div id="root"></div>',()=>'<div id="root">'+body+'</div>');
  if (!html.includes('studio-schema') || (body && !html.includes('<h1'))) throw Error(path);
  writeFileSync(path === "/" ? "dist/index.html" : "dist"+path+".html",html);
}
writeFileSync("dist/robots.txt","User-agent: *\nAllow: /\nSitemap: "+origin+"/sitemap.xml\n");
writeFileSync("dist/sitemap.xml",'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
  Object.keys(pages).map(path=>'<url><loc>'+origin+path+'</loc></url>').join("\n")+'\n</urlset>');
writeFileSync("dist/404.html",'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found | Bumbude Studios</title><meta name="robots" content="noindex"><body style="background:#151519;color:white;font:20px system-ui;padding:10vw"><h1>Page not found</h1><a style="color:white" href="/work">Explore the portfolio</a></body></html>');
