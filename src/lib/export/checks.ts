import { contrastRatio } from "@/lib/design/contrast";
import { role } from "@/lib/design/tokens";
import { plainText } from "@/lib/email/sanitize";
import { resolveImageUrl } from "@/lib/email/resolve-image-url";
import type { Block, Template } from "@/lib/template/types";

export type Severity = "error" | "warning";

export interface Issue {
  id: string;
  severity: Severity;
  message: string;
  /** Block or section id to jump to. */
  targetId?: string;
}

const ICON_MAX = 48;

const PLACEHOLDER = /\[[^\]\n]{2,}\]/;
const GMAIL_CLIP = 102 * 1024; // Gmail clips around 102 KB; DESIGN.md asks for under 100 KB

function* blocks(t: Template): Generator<{ block: Block; sectionId: string }> {
  for (const s of t.sections) for (const cell of s.cells) for (const block of cell) yield { block, sectionId: s.id };
}

function badHref(href: string): boolean {
  const h = href.trim();
  return h === "" || h === "#";
}

/** Pre-export checks. `html` is the exported document. */
export function runChecks(t: Template, html: string): Issue[] {
  const issues: Issue[] = [];
  let hasUnsubscribe = false;
  let localImages = 0;

  for (const { block: b } of blocks(t)) {
    switch (b.type) {
      case "heading":
        if (PLACEHOLDER.test(b.text))
          issues.push({ id: `ph-${b.id}`, severity: "warning", message: `Placeholder left in heading: “${b.text}”`, targetId: b.id });
        break;
      case "text": {
        const txt = plainText(b.html);
        if (PLACEHOLDER.test(txt))
          issues.push({
            id: `ph-${b.id}`,
            severity: "warning",
            message: `Placeholder left in text: “${txt.match(PLACEHOLDER)![0]}”`,
            targetId: b.id,
          });
        for (const m of b.html.matchAll(/<a\b[^>]*href\s*=\s*["']([^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
          if (/unsubscribe/i.test(plainText(m[2]))) hasUnsubscribe = true;
          if (badHref(m[1]))
            issues.push({
              id: `href-${b.id}-${m[2]}`,
              severity: "warning",
              message: `Link “${plainText(m[2])}” has no destination yet`,
              targetId: b.id,
            });
        }
        break;
      }
      case "button": {
        if (badHref(b.href))
          issues.push({ id: `href-${b.id}`, severity: "warning", message: `Button “${b.label}” has no link`, targetId: b.id });
        if (PLACEHOLDER.test(b.label))
          issues.push({ id: `ph-${b.id}`, severity: "warning", message: `Placeholder left in button: “${b.label}”`, targetId: b.id });
        if (b.variant === "primary") {
          const ratio = contrastRatio(role.buttonText, b.accent ?? role.buttonBg);
          if (ratio !== null && ratio < 4.5)
            issues.push({ id: `contrast-${b.id}`, severity: "warning", message: `Button “${b.label}” text contrast is ${ratio.toFixed(2)}:1 (needs 4.5:1)`, targetId: b.id });
        }
        break;
      }
      case "image":
      case "brand":
      case "iconbadge": {
        const publicUrl = b.type === "image" ? b.publicUrl : undefined;
        const r = resolveImageUrl(b.src, publicUrl, t.settings.imageBaseUrl);
        if (!r.public) {
          if (b.src.startsWith("/")) localImages++;
          else
            issues.push({
              id: `img-${b.id}`,
              severity: "error",
              message: b.src.startsWith("idb:")
                ? "An uploaded image has no public URL. Email clients can't load it."
                : `Image address “${b.src}” must start with https://`,
              targetId: b.id,
            });
        }
        const width = b.type === "image" ? b.width : b.type === "brand" ? b.markWidth : b.iconSize;
        const decorative = b.type === "iconbadge" || (width <= ICON_MAX && b.alt === "");
        if (!b.alt.trim() && !decorative)
          issues.push({ id: `alt-${b.id}`, severity: "warning", message: "Image has no alt text", targetId: b.id });
        break;
      }
      case "linkrow":
        for (const l of b.links) {
          if (/unsubscribe/i.test(l.label)) hasUnsubscribe = true;
          if (badHref(l.href))
            issues.push({ id: `href-${b.id}-${l.label}`, severity: "warning", message: `Link “${l.label}” has no destination yet`, targetId: b.id });
        }
        break;
      case "topbar":
        if (b.linkLabel.trim() && badHref(b.linkHref))
          issues.push({ id: `href-${b.id}`, severity: "warning", message: `“${b.linkLabel}” has no destination yet`, targetId: b.id });
        break;
      default:
        break;
    }
  }

  if (localImages > 0)
    issues.unshift({
      id: "local-images",
      severity: "error",
      message: `${localImages} image${localImages === 1 ? " uses a local file" : "s use local files"} that email clients can't load. Set the hosted image base URL below.`,
    });
  if (!hasUnsubscribe)
    issues.push({ id: "unsubscribe", severity: "warning", message: "No unsubscribe link. Your email platform can add one when you send to a list." });
  if (!t.settings.preheader.trim())
    issues.push({ id: "preheader", severity: "warning", message: "No preheader text set (Template settings)" });
  const bytes = new TextEncoder().encode(html).length;
  if (bytes > GMAIL_CLIP)
    issues.push({ id: "size", severity: "error", message: `HTML is ${(bytes / 1024).toFixed(0)} KB. Gmail clips emails over about 102 KB.` });
  else if (bytes > 100 * 1024)
    issues.push({ id: "size", severity: "warning", message: `HTML is ${(bytes / 1024).toFixed(0)} KB, close to Gmail's clipping limit` });

  return issues;
}
