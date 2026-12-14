// Renders the Material Symbols used in emails to 48x48 PNGs (2x of 24px).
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
