import sharp from "sharp";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");

const icon = (size, pad, bg) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="${size}" height="${size}">
  <rect x="0" y="0" width="36" height="36" fill="${bg}"/>
  <rect x="${1 + pad}" y="${1 + pad}" width="${34 - pad * 2}" height="${34 - pad * 2}" rx="5" fill="#0a1c2b"/>
  <path d="M11 ${26 - pad * 0.4}V${10.5 + pad * 0.4}l14 ${15 - pad * 0.8}V${10.5 + pad * 0.4}" fill="none" stroke="#d07a4f" stroke-width="2.6" stroke-linecap="square"/>
  <circle cx="25" cy="${10.5 + pad * 0.4}" r="2" fill="#f7f4ee"/>
</svg>`;

await sharp(Buffer.from(icon(512, 0, "#0a1c2b"))).png().toFile(resolve(root, "public/logo-mark.png"));
await sharp(Buffer.from(icon(180, 0, "#0a1c2b"))).png().toFile(resolve(root, "public/apple-touch-icon.png"));
console.log("icons written");
