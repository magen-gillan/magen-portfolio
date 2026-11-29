import fs from "node:fs";
import path from "node:path";

const dist = path.resolve(process.cwd(), "dist");
const required = ["index.html", "app.js", "projects.js"];
const missing = required.filter((f) => !fs.existsSync(path.join(dist, f)));

const assetsDir = path.join(dist, "assets");
const assets = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
if (!assets.some((f) => f.endsWith(".js"))) missing.push("assets/*.js (React bundle)");
if (!assets.some((f) => f.endsWith(".css"))) missing.push("assets/*.css (bundled styles)");
for (const img of ["magen-player.jpg", "magen-download.jpg", "magen-audio.jpg", "magen-wallpaper.jpg", "alisha-poster.webp", "magen-logo.svg"]) {
  if (!assets.includes(img)) missing.push(`assets/${img}`);
}
const html = fs.existsSync(path.join(dist, "index.html")) ? fs.readFileSync(path.join(dist, "index.html"), "utf8") : "";
for (const needle of ["projects.js", "app.js", "landing-hero-copy", "faq-section"]) {
  if (!html.includes(needle)) missing.push(`index.html content: ${needle}`);
}
if (missing.length) {
  console.error("verify-dist FAILED, missing:", missing.join(", "));
  process.exit(1);
}
console.log(`verify-dist OK: ${required.join(", ")} and ${assets.length} asset files present.`);
