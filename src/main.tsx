import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/inter/index.css";
import "@fontsource/anton/latin-400.css";
import "./index.css";
import "./store.css";
import "./hero.css";
import "./home.css";
import "./motion.css";
import App from "./App";
const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App pathname={location.pathname} />
  </StrictMode>
);

const route =
  location.pathname.replace(/\/index\.html$/, "/").replace(/\/$/, "") || "/";
if (root.dataset.route === route) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
