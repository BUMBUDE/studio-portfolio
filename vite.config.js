import { defineConfig } from "vite";
import { resolve } from "node:path";
import { cpSync, existsSync } from "node:fs";

const root = import.meta.dirname;

// js/main.js and js/fx.js are plain (non-module) scripts, and the videos and
// sounds are loaded by path at runtime, so Vite can't see them. Copy them
// into the build as-is so the built site works exactly like the dev one.
const copyStatic = () => ({
  name: "copy-static",
  closeBundle() {
    for (const dir of ["js", "assets"]) {
      if (existsSync(resolve(root, dir))) cpSync(resolve(root, dir), resolve(root, "dist", dir), { recursive: true });
    }
  },
});

// Multi-page static site: every HTML page is its own entry.
export default defineConfig({
  base: "./",   // relative paths, so the build works in any folder (e.g. GitHub Pages)
  server: { port: 5173 },
  plugins: [copyStatic()],
  build: {
    outDir: "dist",
    assetsDir: "build",
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        work: resolve(root, "work.html"),
        about: resolve(root, "about.html"),
        palettes: resolve(root, "palettes.html"),
      },
    },
  },
});
