import type { FontKey } from "@/lib/design/tokens";

export type Align = "left" | "center" | "right";

/** Per-block style overrides. Anything unset falls back to the DESIGN.md default for the block. */
export interface BlockStyle {
  color?: string;
  size?: number;
  weight?: number;
  align?: Align;
  lineHeight?: number;
  letterSpacing?: number;
  padTop?: number;
  padBottom?: number;
}

interface BlockBase {
  id: string;
  style: BlockStyle;
}

export interface HeadingBlock extends BlockBase {
  type: "heading";
  level: 1 | 2 | 3;
  /** Plain text. */
  text: string;
}

export interface TextBlock extends BlockBase {
  type: "text";
  /** Limited inline HTML: b, strong, i, em, a[href], br. Sanitised on render. */
  html: string;
}

export interface ButtonBlock extends BlockBase {
  type: "button";
  label: string;
  href: string;
  variant: "primary" | "secondary";
  arrow: boolean;
  /** Leading icon image (e.g. chat). Not shown in Outlook. */
  icon?: string;
  /** Fill the column width instead of hugging the label. */
  fullWidth: boolean;
}

export interface ImageBlock extends BlockBase {
  type: "image";
  /** Local asset path ("/images/x.png"), "idb:<id>" for an upload, or an https URL. */
  src: string;
  /** Public https URL used in the exported email (needed for uploads). */
  publicUrl?: string;
  alt: string;
  /** Rendered width in px (never wider than its column). */
  width: number;
  radius: number;
  href?: string;
}

export interface StepBlock extends BlockBase {
  type: "step";
  /** The number shown in the circle. */
  n: string;
  size: number;
  bg: string;
}

export interface DividerBlock extends BlockBase {
  type: "divider";
}

export interface SpacerBlock extends BlockBase {
  type: "spacer";
  height: number;
}

export interface LinkRowBlock extends BlockBase {
  type: "linkrow";
  links: { label: string; href: string }[];
}

export interface TopbarBlock extends BlockBase {
  type: "topbar";
  text: string;
  linkLabel: string;
  linkHref: string;
}

export type Block =
  | HeadingBlock
  | TextBlock
  | ButtonBlock
  | ImageBlock
  | StepBlock
  | DividerBlock
  | SpacerBlock
  | LinkRowBlock
  | TopbarBlock;

export type BlockType = Block["type"];

export interface SectionStyle {
  bg: string;
  padTop: number;
  padBottom: number;
  padX: number;
  valign: "top" | "middle";
}

export interface Section {
  id: string;
  name: string;
  columns: 1 | 2 | 3;
  /** Optional column widths in percent (must sum to 100). Equal when omitted. */
  widths?: number[];
  style: SectionStyle;
  /** One block list per column. Stacks to one column on mobile. */
  cells: Block[][];
}

export interface TemplateSettings {
  pageBg: string;
  font: FontKey;
  preheader: string;
  title: string;
  lang: string;
  /** Public base URL for local assets, e.g. https://cdn.example.com (no trailing slash needed). */
  imageBaseUrl: string;
}

export interface Template {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  settings: TemplateSettings;
  sections: Section[];
}

export type TemplateMeta = Pick<Template, "id" | "name" | "createdAt" | "updatedAt">;

export type Selection =
  | { kind: "section"; id: string }
  | { kind: "block"; id: string }
  | null;
