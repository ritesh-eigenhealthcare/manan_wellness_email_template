import { plainText } from "@/lib/email/sanitize";
import type { Block } from "./types";

export const BLOCK_NAMES: Record<Block["type"], string> = {
  heading: "Heading",
  text: "Text",
  button: "Button",
  image: "Image",
  step: "Step number",
  brand: "Logo",
  iconbadge: "Icon",
  divider: "Divider",
  spacer: "Spacer",
  linkrow: "Links",
  topbar: "Top bar",
};

/** Short label for the layers list. */
export function describeBlock(b: Block): string {
  const clip = (s: string) => (s.length > 34 ? `${s.slice(0, 33)}…` : s);
  switch (b.type) {
    case "heading":
      return clip(b.text);
    case "text":
      return clip(plainText(b.html));
    case "button":
      return clip(b.label);
    case "image":
      return clip(b.alt || b.src.split("/").pop() || "Image");
    case "step":
      return `Step ${b.n}`;
    case "brand":
      return clip(b.label);
    case "iconbadge":
      return clip(b.src.split("/").pop() ?? "");
    case "linkrow":
      return clip(b.links.map((l) => l.label).join(", "));
    case "topbar":
      return clip(b.text);
    case "spacer":
      return `${b.height}px`;
    default:
      return "";
  }
}
