import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server.js";
import App from "./App";
export function render(path) {
  return renderToStaticMarkup(<StaticRouter location={path}><App /></StaticRouter>);
}
