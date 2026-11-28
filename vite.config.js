import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// BASE lets the site live in a sub-folder, e.g. GitHub Pages:
//   BASE=/studio-portfolio/ npm run build
export default defineConfig({
  base: process.env.BASE || "/",
  plugins: [react()],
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
