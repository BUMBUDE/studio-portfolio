import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Is there an intro video yet? Saves visitors a failed request until there is.
// (Restart `npm run dev` after adding the file.)
const hasIntro = existsSync(fileURLToPath(new URL("./public/assets/intro.mp4", import.meta.url)));

// BASE lets the site live in a sub-folder, e.g. GitHub Pages:
//   BASE=/studio-portfolio/ npm run build
export default defineConfig({
  base: process.env.BASE || "/",
  plugins: [react()],
  define: { __HAS_INTRO__: JSON.stringify(hasIntro) },
  server: { port: 5173 },
  build: {
    outDir: "dist",
    assetsDir: "build",
    chunkSizeWarningLimit: 700,   // three.js alone is ~600 kB (≈150 kB gzipped)
    rollupOptions: {
      output: {
        manualChunks: { three: ["three"], gsap: ["gsap", "@gsap/react"], react: ["react", "react-dom", "react-router-dom"] },
      },
    },
  },
});
