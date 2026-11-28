import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SITE } from "./data/site";
import { SoundProvider } from "./context/Sound";
import { PaletteProvider } from "./context/Palette";
import { PlayerProvider } from "./context/Player";
import Rail from "./components/Rail";
import { Cursor, ScrollManager, ScrollProgress, Splash } from "./components/Chrome";
import Home from "./pages/Home";
import Work from "./pages/Work";
import About from "./pages/About";
import Palettes from "./pages/Palettes";

const TITLES = { "/": "", "/work": "Work · ", "/about": "About · ", "/palettes": "Palette compare · " };

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { document.title = (TITLES[pathname] ?? "") + `${SITE.studio} ${SITE.studioSuffix}`; }, [pathname]);

  /* the compare page is a plain tool page: no side menu, cursor or splash */
  if (pathname === "/palettes") return <Palettes />;

  return (
    <SoundProvider>
      <PaletteProvider>
        <PlayerProvider>
          {pathname === "/" && <Splash />}
          <ScrollManager />
          <ScrollProgress />
          <Cursor />
          <Rail />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </PlayerProvider>
      </PaletteProvider>
    </SoundProvider>
  );
}
