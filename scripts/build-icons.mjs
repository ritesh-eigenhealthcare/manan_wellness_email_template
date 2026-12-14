// Renders the Material Symbols used in emails to 48x48 PNGs (2x of 24px),
// and recoloured copies of the logo mark.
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
