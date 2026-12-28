import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SITE } from "./data/site";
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

const TITLES = { "/": "", "/work": "Work · ", "/about": "About · ", "/palettes": "Palette compare · " };

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { document.title = (TITLES[pathname] ?? "") + `${SITE.studio} ${SITE.studioSuffix}`; }, [pathname]);

  /* the compare page is a plain tool page: no menus or splash */
  if (pathname === "/palettes") return <Palettes />;

  return (
    <PaletteProvider>
        <PlayerProvider>
          {pathname === "/" && <Splash />}
          <MediaGuard />
          <Insights />
          <ScrollManager />
          <ScrollProgress />
          <TopBar />
          <Rail />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </PlayerProvider>
    </PaletteProvider>
  );
}
