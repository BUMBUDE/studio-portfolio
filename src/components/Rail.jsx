import { Link, NavLink, useNavigate } from "react-router-dom";
import { SITE } from "../data/site";
import { usePalette } from "../context/Palette";
import { useKeepQuery } from "../lib/util";
import Icon from "./Icons";

/* Fixed side menu (bottom dock on phones) */
export default function Rail() {
  const keep = useKeepQuery();
  const nav = useNavigate();
  const pal = usePalette();

  const intro = () => {
    const b = document.querySelector("[data-open-intro]");
    if (b) b.click(); else nav("/" + keep);
  };

  return (
    <nav className="rail" aria-label="Side menu">
      <NavLink to={"/" + keep} end data-tip="Home"><Icon name="home" /></NavLink>
      <NavLink to={"/work" + keep} data-tip="Work"><Icon name="work" /></NavLink>
      <NavLink to={"/about" + keep} data-tip="About"><Icon name="about" /></NavLink>
      <Link to={"/" + keep + "#reviews"} data-tip="Reviews"><Icon name="star" /></Link>
      <a href="#contact" data-tip="Contact"><Icon name="chat" /></a>
      <span className="sep" />
      <span className="me" title={SITE.director}><span>{SITE.director[0]}</span></span>
      <span className="sep" />
      <button type="button" data-tip="Watch intro" onClick={intro}><Icon name="playCircle" /></button>
      <button type="button" data-tip="Page background" onClick={pal.toggleTheme}><Icon name="moon" /></button>
    </nav>
  );
}
