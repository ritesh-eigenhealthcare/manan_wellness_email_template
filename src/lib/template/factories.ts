import { role, palette } from "@/lib/design/tokens";
import { newId } from "./ids";
import type {
  Block,
  ButtonBlock,
  DividerBlock,
  HeadingBlock,
  ImageBlock,
  BrandBlock,
  IconBadgeBlock,
  LinkRowBlock,
  Section,
  SectionStyle,
  SpacerBlock,
  StepBlock,
  TextBlock,
  TopbarBlock,
  BlockStyle,
  BlockType,
} from "./types";

// ---- blocks -------------------------------------------------------------

export const heading = (
  text: string,
  level: 1 | 2 | 3 = 2,
  style: BlockStyle = {},
): HeadingBlock => ({ id: newId("blk"), type: "heading", level, text, style: { padBottom: 16, ...style } });

export const text = (html: string, style: BlockStyle = {}): TextBlock => ({
  id: newId("blk"),
  type: "text",
  html,
  style: { padBottom: 16, ...style },
});

export const button = (
  label: string,
  opts: Partial<Omit<ButtonBlock, "id" | "type" | "label">> = {},
): ButtonBlock => ({
  id: newId("blk"),
  type: "button",
  label,
  href: "#",
  variant: "primary",
  arrow: true,
  fullWidth: false,
  style: {},
  ...opts,
});

export const image = (
  src: string,
  alt: string,
  opts: Partial<Omit<ImageBlock, "id" | "type" | "src" | "alt">> = {},
): ImageBlock => ({
  id: newId("blk"),
  type: "image",
  src,
  alt,
  width: 200,
  radius: 0,
  style: {},
  ...opts,
});

export const step = (n: string, bg: string = role.buttonBg): StepBlock => ({
  id: newId("blk"),
  type: "step",
  n,
  size: 40,
  bg,
  style: { padBottom: 16 },
});

export const brand = (
  src: string,
  label: string,
  opts: Partial<Omit<BrandBlock, "id" | "type" | "src" | "label">> = {},
): BrandBlock => ({
  id: newId("blk"),
  type: "brand",
  src,
  alt: label,
  label,
  markWidth: 32,
  style: {},
  ...opts,
});

export const iconBadge = (
  src: string,
  opts: Partial<Omit<IconBadgeBlock, "id" | "type" | "src">> = {},
): IconBadgeBlock => ({
  id: newId("blk"),
  type: "iconbadge",
  src,
  alt: "",
  size: 48,
  iconSize: 24,
  bg: palette.surface.lightActive,
  style: { padBottom: 20 },
  ...opts,
});

export const divider = (): DividerBlock => ({
  id: newId("blk"),
  type: "divider",
  style: { color: role.hairline, padTop: 16, padBottom: 16 },
});

export const spacer = (height = 24): SpacerBlock => ({
  id: newId("blk"),
  type: "spacer",
  height,
  style: {},
});

export const linkRow = (links: LinkRowBlock["links"], style: BlockStyle = {}): LinkRowBlock => ({
  id: newId("blk"),
  type: "linkrow",
  links,
  style: { padBottom: 12, ...style },
});

export const topbar = (textValue: string, linkLabel = "View in browser", linkHref = "#"): TopbarBlock => ({
  id: newId("blk"),
  type: "topbar",
  text: textValue,
  linkLabel,
  linkHref,
  style: {},
});

// ---- sections -----------------------------------------------------------

export const sectionStyle = (over: Partial<SectionStyle> = {}): SectionStyle => ({
  bg: role.cardBg,
  padTop: 32,
  padBottom: 32,
  padX: 40,
  valign: "top",
  ...over,
});

export function section(
  name: string,
  cells: Block[][],
  over: Partial<SectionStyle> = {},
  widths?: number[],
): Section {
  return {
    id: newId("sec"),
    name,
    columns: Math.min(3, Math.max(1, cells.length)) as 1 | 2 | 3,
    widths,
    style: sectionStyle(over),
    cells,
  };
}

// ---- add-menu presets ---------------------------------------------------

export interface BlockPreset {
  type: BlockType;
  label: string;
  make: () => Block;
}

export const blockPresets: BlockPreset[] = [
  { type: "heading", label: "Heading", make: () => heading("New heading", 2) },
  {
    type: "text",
    label: "Paragraph",
    make: () => text("Write something short and clear here."),
  },
  { type: "button", label: "Button", make: () => button("Button label") },
  {
    type: "image",
    label: "Image",
    make: () => image("/images/illustration-manan.png", "Describe the image", { width: 520 }),
  },
  { type: "divider", label: "Divider", make: divider },
  { type: "spacer", label: "Spacer", make: () => spacer(24) },
  {
    type: "linkrow",
    label: "Link row",
    make: () =>
      linkRow([
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
      ]),
  },
  { type: "step", label: "Step number", make: () => step("1") },
  { type: "brand", label: "Logo and name", make: () => brand("/images/manan-mark-green.png", "Manan Wellness") },
  { type: "iconbadge", label: "Icon in circle", make: () => iconBadge("/images/icons/person.png") },
];

export interface SectionPreset {
  label: string;
  description: string;
  make: () => Section;
}

export const sectionPresets: SectionPreset[] = [
  {
    label: "Text",
    description: "Heading and paragraph",
    make: () =>
      section("Text", [[heading("Section heading", 2), text("Write something short and clear here.")]], {
        padTop: 32,
        padBottom: 16,
      }),
  },
  {
    label: "Hero",
    description: "Logo, headline, lead and button",
    make: () =>
      section(
        "Hero",
        [
          [
            image("/images/manan-logo.png", "Manan Wellness", { width: 70, style: { padBottom: 40 } }),
            heading("Headline that says what this email is", 1),
            text("One or two sentences on what the reader gets.", {
              size: 18,
              lineHeight: 1.5,
              padBottom: 32,
            }),
            button("Primary action"),
          ],
        ],
        { padTop: 48, padBottom: 48 },
      ),
  },
  {
    label: "Full-width image",
    description: "Illustration band",
    make: () =>
      section(
        "Illustration",
        [[image("/images/illustration-manan.png", "Illustration of two speech bubbles", { width: 600, style: { align: "center" } })]],
        { bg: role.illustrationBg, padTop: 0, padBottom: 0, padX: 0 },
      ),
  },
  {
    label: "3 columns",
    description: "Icon, title and text, three across",
    make: () =>
      section(
        "Features",
        [0, 1, 2].map((i) => [
          image("/images/icons/person.png", "", { width: 24, style: { padBottom: 16 } }),
          heading(`Feature ${i + 1}`, 3, { padBottom: 8 }),
          text("One short sentence.", { size: 15, lineHeight: 1.5, padBottom: 0 }),
        ]),
        { padTop: 16, padBottom: 48 },
      ),
  },
  {
    label: "Numbered steps",
    description: "Green band with three steps",
    make: () =>
      section(
        "Steps",
        [1, 2, 3].map((n) => [
          step(String(n)),
          heading(`Step ${n}`, 3, { padBottom: 8 }),
          text("One short sentence.", { size: 15, lineHeight: 1.5, padBottom: 0 }),
        ]),
        { bg: role.band, padTop: 32, padBottom: 48 },
      ),
  },
  {
    label: "Two buttons",
    description: "Primary and secondary side by side",
    make: () =>
      section(
        "Call to action",
        [
          [button("Primary action", { fullWidth: true })],
          [button("Secondary action", { variant: "secondary", arrow: false, fullWidth: true })],
        ],
        { padTop: 16, padBottom: 32 },
      ),
  },
  {
    label: "Signature",
    description: "Sender block and confidentiality line",
    make: () =>
      section(
        "Signature",
        [
          [
            text("Warm regards,", { color: role.heading, padBottom: 4 }),
            text("<b>[Sender name]</b>", { color: role.heading, padBottom: 4 }),
            text("[Role], Manan Wellness", { padBottom: 4 }),
            text("[Phone or WhatsApp number]", { padBottom: 24 }),
            text("<b>Patient information on Manan is kept confidential.</b>", {
              size: 14,
              color: role.heading,
              padBottom: 0,
            }),
          ],
        ],
        { padTop: 32, padBottom: 48 },
      ),
  },
  {
    label: "Footer",
    description: "Logo, address, legal links, unsubscribe",
    make: () =>
      section(
        "Footer",
        [
          [
            image("/images/manan-mark-grey.png", "Manan Wellness", { width: 40, style: { padBottom: 16 } }),
            text("[Postal address of the clinic or company]", { size: 12, color: role.meta, lineHeight: 1.5, padBottom: 8 }),
            linkRow(
              [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
              ],
              { size: 12 },
            ),
            text(
              `You're receiving this because [reason]. <a href="#">Unsubscribe</a>`,
              { size: 12, color: role.meta, lineHeight: 1.5, padBottom: 0 },
            ),
          ],
        ],
        { bg: role.footerBg, padTop: 32, padBottom: 40 },
      ),
  },
  {
    label: "Divider",
    description: "Thin line between sections",
    make: () => section("Divider", [[divider()]], { padTop: 0, padBottom: 0 }),
  },
  {
    label: "Spacer",
    description: "Empty space",
    make: () => section("Spacer", [[spacer(32)]], { padTop: 0, padBottom: 0 }),
  },
];

export const GREEN_DARKER = palette.green.darker;
