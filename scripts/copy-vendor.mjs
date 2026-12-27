// Menyalin aset vendor (GSAP, ScrollTrigger) dan font variable ke folder assets.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const files = [
  ["node_modules/gsap/dist/gsap.min.js", "assets/vendor/gsap.min.js"],
  ["node_modules/gsap/dist/ScrollTrigger.min.js", "assets/vendor/ScrollTrigger.min.js"],
  [
    "node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
    "assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  ],
  [
    "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
    "assets/fonts/inter-latin-wght-normal.woff2",
  ],
];

for (const [from, to] of files) {
  const dest = resolve(root, to);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(resolve(root, from), dest);
  console.log(`copied ${to}`);
}

mkdirSync(resolve(root, "assets/css"), { recursive: true });
mkdirSync(resolve(root, "assets/js"), { recursive: true });
