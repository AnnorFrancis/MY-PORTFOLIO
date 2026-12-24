import React, { startTransition } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./fonts.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/components.css";
import App from "./App";
import { resolvePage } from "./routes";

const root = document.getElementById("root");
const path = window.location.pathname;

resolvePage(path)
  .then(({ element, minimal }) => {
    const app = (
      <React.StrictMode>
        <App path={path} page={element} minimal={minimal} />
      </React.StrictMode>
    );
    // Built pages arrive as finished HTML. Waking them up as a transition lets
    // the browser paint pictures between slices of that work.
    if (root.hasChildNodes()) startTransition(() => hydrateRoot(root, app));
    else createRoot(root).render(app);
    try {
      window.sessionStorage.removeItem("page-reload");
    } catch {
      // Storage is blocked: nothing to clear.
    }
  })
  .catch(() => {
    // The page's own script did not arrive, usually because the site was
    // updated while this tab was open. Fetch the fresh page once. If that fails
    // too, show the page as plain content instead of leaving parts hidden.
    try {
      if (!window.sessionStorage.getItem("page-reload")) {
        window.sessionStorage.setItem("page-reload", "1");
        window.location.reload();
        return;
      }
    } catch {
      // Storage is blocked: fall through to the plain page.
    }
    document.documentElement.classList.remove("js");
  });

// Visitor counts, real-user speed and enquiry clicks (Vercel Web Analytics and
// Speed Insights). Off unless the build sets VITE_ANALYTICS=on, because both
// must first be enabled in the Vercel project.
if (import.meta.env.VITE_ANALYTICS === "on") import("./analytics.js");
