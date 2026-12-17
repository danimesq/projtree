import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // GitHub Pages serves this project from /projtree/, not the domain root.
  base: "/projtree/",
  plugins: [react()],
});
