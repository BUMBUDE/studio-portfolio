import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { metadata, tags, schema } from "./data/search";
import { PaletteProvider } from "./context/Palette";
import { Insights } from "./lib/insights";
import { PlayerProvider } from "./context/Player";
import Rail from "./components/Rail";
import { MediaGuard, ScrollManager, ScrollProgress, Splash } from "./components/Chrome";
import TopBar from "./components/TopBar";
import Home from "./pages/Home";
import Work from "./pages/Work";
import About from "./pages/About";
import Palettes from "./pages/Palettes";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = pathname === "/palettes" ? "Palette compare | Bumbude Studios" : metadata(pathname).title;
    for (const [key,value] of Object.entries(tags(pathname))) {
      const attr = key.startsWith("og:") ? "property" : "name";
      document.head.querySelector(`meta[${attr}="${key}"]`)?.setAttribute("content", value);
    }
    document.head.querySelector('link[rel="canonical"]')?.setAttribute("href",metadata(pathname).url);
    const graph = document.getElementById("studio-schema");
    if (graph) graph.textContent = JSON.stringify(schema(pathname));
  }, [pathname]);

  /* the compare page is a plain tool page: no menus or splash */
  if (pathname === "/palettes") return <Palettes />;

  return (
    <PaletteProvider>
        <PlayerProvider>
          {pathname === "/" && !import.meta.env.SSR && <Splash />}
          <MediaGuard />
          {!import.meta.env.SSR && <Insights />}
          <ScrollManager />
          <ScrollProgress />
          <TopBar />
          <Rail />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work/:category?" element={<Work />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </PlayerProvider>
    </PaletteProvider>
  );
}
