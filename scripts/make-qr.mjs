// Makes a printable QR code for the website.
//   npm run qr -- https://your-site.com
// Writes qr-codes/website.svg (give it to the printer).
import { mkdirSync, writeFileSync } from "node:fs";
import { qrSvg } from "../src/lib/qr.js";

const base = (process.argv[2] || "").replace(/\/+$/, "");
if (!/^https?:\/\//.test(base)) {
  console.error("Please give your website address, e.g.  npm run qr -- https://varun-radhika.vercel.app");
  process.exit(1);
}
const out = new URL("../qr-codes/", import.meta.url);
mkdirSync(out, { recursive: true });
writeFileSync(new URL("website.svg", out), qrSvg(base, { scale: 8 }));
console.log("Wrote qr-codes/website.svg");
