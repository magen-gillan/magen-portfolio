// Verifies the root-served site: GitHub Pages serves this repository's root,
// so every local reference in index.html / projects.js must resolve to a real
// file in the repo, the JS must parse, FAQ answers must be present in the
// static HTML, and the EN/AR dictionaries must expose the same keys.
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];
const check = (ok, message) => { if (!ok) failures.push(message); };

// 1. JavaScript syntax
for (const file of ["app.js", "projects.js"]) {
  try { execFileSync(process.execPath, ["--check", join(root, file)]); }
  catch { failures.push(`${file} fails node --check`); }
}

const html = readFileSync(join(root, "index.html"), "utf8");
const projects = readFileSync(join(root, "projects.js"), "utf8");
const app = readFileSync(join(root, "app.js"), "utf8");

// 2. Local references in index.html (src/href that are not external/anchors)
for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  const ref = match[1];
  if (/^(https?:|#|data:|mailto:)/.test(ref)) continue;
  const path = ref.replace(/^\.\//, "").split("#")[0];
  check(existsSync(join(root, path)), `index.html references missing file: ${ref}`);
}

// 3. Card image paths in projects.js must exist (this is the check whose
//    absence let a broken build pass silently before)
for (const match of projects.matchAll(/mediaPath:\s*"([^"]+)"/g)) {
  check(existsSync(join(root, match[1])), `projects.js mediaPath missing file: ${match[1]}`);
}

// 4. Social preview images (absolute URLs on this site) must exist locally
for (const match of html.matchAll(/magen-portfolio\/([^"]+\.(?:webp|jpg|png|svg))/g)) {
  check(existsSync(join(root, match[1])), `social image missing file: ${match[1]}`);
}

// 5. FAQ answers must be present in the static HTML, not only filled by JS
for (let i = 1; i <= 6; i += 1) {
  const pattern = new RegExp(`data-i18n="faq${i}A">\\s*\\S`);
  check(pattern.test(html), `faq${i}A answer is empty in static HTML`);
}

// 6. No leftover reference to the removed React/Vite entry
check(!html.includes("src/main.jsx"), "index.html still references src/main.jsx");
check(!html.includes("/src/"), "index.html still references /src/ paths");

// 7. EN/AR dictionary key parity and no duplicated keys inside one dictionary.
//    The COPY literal is plain data, so it can be evaluated directly; the
//    duplicate scan runs on the raw text of each language block.
const copyLiteral = app.slice(app.indexOf("const COPY ="), app.indexOf("\n  };", app.indexOf("const COPY =")) + 5);
const COPY = new Function(`return (${copyLiteral.replace("const COPY =", "").replace(/;\s*$/, "")})`)();
check(COPY && COPY.en && COPY.ar, "could not parse the COPY dictionaries in app.js");
if (COPY && COPY.en && COPY.ar) {
  const enKeys = Object.keys(COPY.en);
  const arKeys = Object.keys(COPY.ar);
  const missingInAr = enKeys.filter((key) => !arKeys.includes(key));
  const missingInEn = arKeys.filter((key) => !enKeys.includes(key));
  check(missingInAr.length === 0, `keys missing in AR: ${missingInAr.join(", ")}`);
  check(missingInEn.length === 0, `keys missing in EN: ${missingInEn.join(", ")}`);
  const blockOf = (lang) => {
    const start = copyLiteral.indexOf(`\n    ${lang}: {`);
    const rest = copyLiteral.slice(start);
    const next = rest.slice(10).search(/\n    (en|ar): \{/);
    return next === -1 ? rest : rest.slice(0, next + 10);
  };
  for (const lang of ["en", "ar"]) {
    const rawKeys = [...blockOf(lang).matchAll(/([A-Za-z][A-Za-z0-9]*):\s*"/g)].map((m) => m[1]);
    const dupes = [...new Set(rawKeys.filter((key, i) => rawKeys.indexOf(key) !== i))];
    check(dupes.length === 0, `duplicate ${lang.toUpperCase()} keys: ${dupes.join(", ")}`);
  }
  // 8. Every data-i18n key used in the HTML exists in the dictionaries
  for (const match of html.matchAll(/data-i18n="([^"]+)"/g)) {
    check(Object.hasOwn(COPY.en, match[1]), `data-i18n key missing from dictionary: ${match[1]}`);
  }
}

if (failures.length) {
  console.error("verify-site FAILED:");
  failures.forEach((failure) => console.error(` - ${failure}`));
  process.exit(1);
}
console.log("verify-site OK: root-served references, media paths, FAQ, and EN/AR keys all check out.");
