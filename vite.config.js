import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// For GitHub Pages, uncomment the base line and use your repo name.
export default defineConfig({
  plugins: [react()],
  // base: "/memory-match/",
});
