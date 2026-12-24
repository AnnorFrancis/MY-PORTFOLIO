// One picture per service, cut from that service's own flyer so the picture
// always shows the service it labels. Writes public/images/bg/svc-*.webp.
// Run `node scripts/service-photos.mjs "<folder with the 2160x2700 flyer originals>"`
// for the sharpest result; with no folder it uses the 1600x2000 copies in
// public/images/flyers. Crop boxes are given on the 1600x2000 grid.
import sharp from "sharp";

const originals = process.argv[2];
const crops = {
  "svc-ai": ["ai-chatbots", "03-ai-chatbots", 630, 232, 900, 610],
  "svc-pos": ["business-systems", "02-business-systems-pos", 850, 1000, 650, 400],
  "svc-web": ["digital-solutions", "01-websites-digital-solutions", 830, 420, 650, 500],
  "svc-custom": ["executive-digital-solutions", "08-executive-digital-solutions", 560, 830, 960, 540],
  "svc-mobile": ["mobile-apps", "04-mobile-apps", 80, 450, 600, 400],
  "svc-payroll": ["payroll-staff-systems", "05-payroll-company-systems", 560, 700, 950, 495],
  "svc-forex": ["forex-traders", "07-forex-traders", 180, 200, 1260, 560],
  "svc-ads": ["meta-ads-content", "06-meta-ugc-ads-content", 770, 290, 710, 565],
};
for (const [key, [web, original, l, t, w, h]] of Object.entries(crops)) {
  const file = originals ? `${originals}/${original}.jpg` : `public/images/flyers/${web}.jpg`;
  const meta = await sharp(file).metadata();
  const k = meta.width / 1600;
  const box = { left: Math.round(l * k), top: Math.round(t * k), width: Math.round(w * k), height: Math.round(h * k) };
  const buf = await sharp(file).extract(box).toBuffer();
  for (const size of [800, 1400, 2000]) {
    await sharp(buf).resize({ width: Math.min(size, box.width) }).webp({ quality: 82 }).toFile(`public/images/bg/${key}-${size}.webp`);
  }
  console.log(key, box.width + "x" + box.height);
}
