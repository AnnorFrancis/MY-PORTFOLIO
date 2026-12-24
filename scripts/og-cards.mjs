// Social preview cards (the image WhatsApp, LinkedIn and X show for a link) for
// pages that have no flyer. Pages with a flyer get theirs from scripts/flyers.mjs.
// Run with `node scripts/og-cards.mjs`; the PNGs are committed.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

await mkdir("public/images/og", { recursive: true });
const cards = [
  ["about", "Meet the people", "behind the systems."],
  ["contact", "Your next project", "starts here."],
  ["engineering", "The interface is only", "half the work."],
  ["trendy-norms", "Trendy Norms Hub", "From storefront to stockroom."],
  ["besia", "Bēsia Beauty Studio", "Bookings, deposits, studio."],
  ["perkos", "PerkOS", "Sales keep going offline."],
];
const sans = "Segoe UI, Arial, sans-serif";
const serif = "Georgia, Times New Roman, serif";
for (const [name, line1, line2] of cards) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<rect width="1200" height="630" fill="#F3ECDF"/>
<rect x="0" y="556" width="1200" height="74" fill="#17130E"/>
<rect x="92" y="176" width="1016" height="2" fill="#17130E"/>
<text x="92" y="140" fill="#17130E" font-family="${sans}" font-size="32" font-weight="800">Perkins</text>
<rect x="213" y="136" width="32" height="6" rx="3" fill="#C8472B"/>
<text x="250" y="140" fill="#17130E" font-family="${sans}" font-size="32" font-weight="500">Creatives Tech</text>
<text x="88" y="330" fill="#17130E" font-family="${serif}" font-size="84" letter-spacing="-2">${line1}</text>
<text x="88" y="428" fill="#C8472B" font-family="${serif}" font-size="84" font-style="italic" letter-spacing="-2">${line2}</text>
<text x="92" y="603" fill="#F3ECDF" font-family="${sans}" font-size="26" font-weight="600">perkinscreatives.com · Call 053 871 3916 · Accra, Ghana</text>
</svg>`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(`public/images/og/${name}.png`);
}
await sharp("public/favicon.svg").resize(180).png().toFile("public/apple-touch-icon.png");
console.log("Social cards and touch icon written.");
