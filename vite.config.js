import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import fs from "node:fs";

// app.js and projects.js live once at the repo root. This plugin copies the
// single source into dist at build time so no duplicate copies are kept in public/.
function copySiteScripts() {
  return {
    name: "copy-site-scripts",
    closeBundle() {
      const outDir = path.resolve(process.cwd(), "dist");
      for (const file of ["app.js", "projects.js"]) {
        fs.copyFileSync(path.resolve(process.cwd(), file), path.join(outDir, file));
      }
    }
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), copySiteScripts()],
  resolve: {
    alias: { "@": path.resolve(process.cwd(), "src") }
  },
  build: { outDir: "dist", emptyOutDir: true }
});
