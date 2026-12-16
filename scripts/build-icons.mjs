// Renders the Material Symbols used in emails to 48x48 PNGs (2x of 24px),
// recoloured copies of the logo mark, the email illustrations and the app icons.
// Run: node scripts/build-icons.mjs
import { readFile, writeFile, mkdir } from "node:fs/promises";
import sharp from "sharp";

const SRC = "node_modules/@material-symbols/svg-400/rounded";
const OUT = "public/images/icons";
const GREEN_NORMAL = "#34A853"; // DESIGN.md: feature icons
const GREEN_DARK = "#277E3E"; // DESIGN.md: icons on secondary buttons

const icons = [
  { name: "person", color: GREEN_NORMAL },
  { name: "calendar-month", file: "calendar_month", color: GREEN_NORMAL },
  { name: "folder-shared", file: "folder_shared", color: GREEN_NORMAL },
  { name: "chat-dark", file: "chat", color: GREEN_DARK },
  { name: "chat", color: GREEN_NORMAL },
  { name: "mic", color: GREEN_NORMAL },
  { name: "description", color: GREEN_NORMAL },
  { name: "videocam", color: GREEN_NORMAL },
];

await mkdir(OUT, { recursive: true });
for (const { name, file = name, color } of icons) {
  const svg = (await readFile(`${SRC}/${file}-fill.svg`, "utf8")).replace(
    /<path /,
    `<path fill="${color}" `,
  );
  const png = await sharp(Buffer.from(svg), { density: 384 })
    .resize(48, 48)
    .png()
    .toBuffer();
  await writeFile(`${OUT}/${name}.png`, png);
  console.log(`wrote ${OUT}/${name}.png`);
}

// Recoloured copies of the logo mark (alpha kept) for the email header and footer.
const marks = [
  { name: "manan-mark-green", color: GREEN_NORMAL },
  { name: "manan-mark-grey", color: "#7C7D7F" }, // DESIGN.md meta grey
];
const logo = await readFile("assets/manan-logo.png");
const { width, height } = await sharp(logo).metadata();
for (const { name, color } of marks) {
  const png = await sharp({ create: { width, height, channels: 4, background: color } })
    .composite([{ input: logo, blend: "dest-in" }])
    .png()
    .toBuffer();
  await writeFile(`public/images/${name}.png`, png);
  console.log(`wrote public/images/${name}.png`);
}

// Illustrations: email clients do not show SVG, so each one is exported as a PNG at 2x.
const illustrations = [
  { from: "onboarding", to: "illustration-onboarding" },
  { from: "video-consultations", to: "feature-video" },
  { from: "ai-scribe", to: "feature-scribe" },
  { from: "follow-up-scheduling", to: "feature-scheduling" },
  { from: "health-records", to: "feature-records" },
];
for (const { from, to } of illustrations) {
  await sharp(`assets/illustrations/${from}.svg`, { density: 144 }) // 72 is 1x
    .png()
    .toFile(`public/images/${to}.png`);
  console.log(`wrote public/images/${to}.png`);
}

// Browser tab and home-screen icons: the white mark on a rounded Green Normal square.
// Next.js picks these up from src/app (favicon.ico, icon.png, apple-icon.png).
async function appIcon(size, radiusRatio) {
  const markW = Math.max(2, Math.round(size * 0.78));
  const scaled = await sharp(logo).resize({ width: markW, kernel: "lanczos3" }).png().toBuffer();
  const sm = await sharp(scaled).metadata();
  const white = await sharp({ create: { width: sm.width, height: sm.height, channels: 4, background: "#FFFFFF" } })
    .composite([{ input: scaled, blend: "dest-in" }])
    .png()
    .toBuffer();
  const mark = await sharp(white).metadata();
  const r = Math.round(size * radiusRatio);
  const bg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="${GREEN_NORMAL}"/></svg>`,
  );
  return sharp(bg, { density: 72 })
    .resize(size, size)
    .composite([{ input: white, left: Math.round((size - mark.width) / 2), top: Math.round((size - mark.height) / 2) }])
    .png()
    .toBuffer();
}
await writeFile("src/app/icon.png", await appIcon(192, 0.22));
await writeFile("src/app/apple-icon.png", await appIcon(180, 0)); // iOS rounds the corners itself
// favicon.ico: three PNG images (16, 32, 48) in one ICO container.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => appIcon(s, 0.22)));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((s, i) => {
  const o = 6 + 16 * i;
  head[o] = s;
  head[o + 1] = s;
  head.writeUInt16LE(1, o + 4);
  head.writeUInt16LE(32, o + 6);
  head.writeUInt32LE(pngs[i].length, o + 8);
  head.writeUInt32LE(offset, o + 12);
  offset += pngs[i].length;
});
await writeFile("src/app/favicon.ico", Buffer.concat([head, ...pngs]));
console.log("wrote src/app/{icon.png,apple-icon.png,favicon.ico}");
