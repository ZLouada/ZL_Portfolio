import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/inter/index.css";
import "./index.css";
import App from "./App";
const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (root.hasChildNodes() && ["/", "/index.html"].includes(location.pathname)) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
