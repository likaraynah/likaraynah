import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const pagesBase = process.env.GITHUB_PAGES === "true" ? "/likaraynah/" : "/";

export default defineConfig({
  base: pagesBase,
  plugins: [react()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
