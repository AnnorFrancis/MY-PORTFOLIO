import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? "mpa" : "spa",
  plugins: [react()],
  server: { port: 5173 },
  // The manifest tells scripts/prerender.mjs which script file each page needs.
  // Styles stay in one file here because prerender builds each page's own
  // styles and writes them into the page itself.
  build: { target: "es2020", cssMinify: true, cssCodeSplit: false, manifest: true },
  test: { include: ["tests/**/*.test.js"] },
}));
