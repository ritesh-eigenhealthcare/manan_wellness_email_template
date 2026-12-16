import {
  CONTAINER_WIDTH,
  MOBILE_BREAKPOINT,
  MOBILE_PAD_X,
  fontStacks,
  role,
  type,
} from "@/lib/design/tokens";
import { sectionWidths } from "@/lib/template/ops";
import type {
  Block,
  BrandBlock,
  ButtonBlock,
  HeadingBlock,
  IconBadgeBlock,
  ImageBlock,
  Section,
  Template,
} from "@/lib/template/types";
import { escapeAttr, escapeHtml } from "./escape";
import { resolveImageUrl } from "./resolve-image-url";
import { isSafeHref, sanitizeInline } from "./sanitize";

export type RenderMode = "canvas" | "export";

export interface RenderOptions {
  mode: RenderMode;
  /** Canvas only: id of the selected section or block (draws the selection outline). */
  selectedId?: string | null;
  /** Canvas only: maps a block's `src` (e.g. "idb:abc") to something the iframe can load. */
  resolveSrc?: (src: string) => string;
}

interface Ctx extends RenderOptions {
  font: string;
  baseUrl: string;
  /** Width in px available to the block (for images). */
  avail: number;
}

const GUTTER = 16;
const LINK = role.link;

// ---- small helpers ------------------------------------------------------

const px = (n: number) => `${Math.round(n * 100) / 100}px`;

function css(rules: Record<string, string | number | undefined | false>): string {
  return Object.entries(rules)
    .filter(([, v]) => v !== undefined && v !== false && v !== "")
    .map(([k, v]) => `${k}:${v}`)
    .join(";");
}

const isCanvas = (c: Ctx) => c.mode === "canvas";

function blockAttrs(c: Ctx, b: Block): string {
  if (!isCanvas(c)) return "";
  const sel = c.selectedId === b.id ? ` data-selected="true"` : "";
  return ` data-block-id="${b.id}"${sel}`;
}

/** Marks an element as inline-editable in the canvas. */
function editable(c: Ctx, kind: "plain" | "html", field: string): string {
  return isCanvas(c)
    ? ` data-editable="${kind}" data-field="${field}" contenteditable="true" spellcheck="false"`
    : "";
}

function cellPadding(b: Block): string {
  return `${px(b.style.padTop ?? 0)} 0 ${px(b.style.padBottom ?? 0)} 0`;
}

function lh(size: number, ratio: number): string {
  return px(Math.round(size * ratio));
}

// ---- blocks -------------------------------------------------------------

function renderHeading(b: HeadingBlock, c: Ctx): string {
  const base = b.level === 1 ? type.h1 : b.level === 2 ? type.h2 : type.h3;
  const size = b.style.size ?? base.size;
  const weight = b.style.weight ?? base.weight;
  const align = b.style.align ?? "left";
  const ratio = b.style.lineHeight ?? base.lineHeight;
  const spacing = b.style.letterSpacing ?? base.letterSpacing;
  const color = b.style.color ?? base.color;
  const tag = `h${b.level}`;
  // Large headings step down on mobile (see headCss).
  const mobile = size >= 40 ? ` class="h-xl"` : size >= 33 ? ` class="h-lg"` : "";
  return `<tr><td${blockAttrs(c, b)} align="${align}" style="${css({
    padding: cellPadding(b),
    "text-align": align,
  })}"><${tag}${mobile}${editable(c, "plain", "text")} style="${css({
    margin: 0,
    "font-family": c.font,
    "font-size": px(size),
    "line-height": lh(size, ratio),
    "font-weight": weight,
    "letter-spacing": spacing ? `${spacing}em` : undefined,
    color,
    "text-align": align,
  })}">${escapeHtml(b.text)}</${tag}></td></tr>`;
}

function renderText(b: Extract<Block, { type: "text" }>, c: Ctx): string {
  const size = b.style.size ?? type.body.size;
  const weight = b.style.weight ?? type.body.weight;
  const align = b.style.align ?? "left";
  const ratio = b.style.lineHeight ?? type.body.lineHeight;
  const color = b.style.color ?? type.body.color;
  const spacing = b.style.letterSpacing;
  return `<tr><td${blockAttrs(c, b)} align="${align}" style="${css({
    padding: cellPadding(b),
    "text-align": align,
  })}"><div${editable(c, "html", "html")} style="${css({
    "font-family": c.font,
    "font-size": px(size),
    "line-height": lh(size, ratio),
    "font-weight": weight,
    "letter-spacing": spacing ? `${spacing}em` : undefined,
    "text-transform": b.style.uppercase ? "uppercase" : undefined,
    color,
    "text-align": align,
  })}">${sanitizeInline(b.html, LINK)}</div></td></tr>`;
}

/** Rough label width so the Outlook VML button is wide enough. */
function vmlWidth(label: string, arrow: boolean, size: number): number {
  return Math.round(label.length * size * 0.56 + 64 + (arrow ? 22 : 0));
}

function renderButton(b: ButtonBlock, c: Ctx): string {
  const primary = b.variant === "primary";
  const accent = b.accent ?? (primary ? role.buttonBg : LINK);
  const bg = primary ? accent : "#FFFFFF";
  const fg = primary ? role.buttonText : accent;
  const size = b.style.size ?? 16;
  const weight = b.style.weight ?? 500;
  const align = b.style.align ?? "left";
  const href = isSafeHref(b.href) ? b.href : "#";
  const border = primary ? undefined : `1.5px solid ${accent}`;
  const padV = (primary ? 14 : 12.5) - (b.compact ? 4 : 0);
  const padH = b.compact ? 24 : 28;
  const full = b.fullWidth;
  const arrow = b.arrow ? `<span style="padding-left:8px;">&rarr;</span>` : "";
  const icon =
    b.icon && !isCanvas(c)
      ? `<img src="${escapeAttr(resolveImageUrl(b.icon, undefined, c.baseUrl).url)}" width="18" height="18" alt="" style="display:inline-block;vertical-align:middle;border:0;margin-right:8px;">`
      : b.icon
        ? `<img src="${escapeAttr(c.resolveSrc?.(b.icon) ?? b.icon)}" width="18" height="18" alt="" style="display:inline-block;vertical-align:middle;border:0;margin-right:8px;">`
        : "";
  const label = `<span${editable(c, "plain", "label")}>${escapeHtml(b.label)}</span>`;
  const anchor = `<a href="${escapeAttr(href)}" target="_blank" style="${css({
    display: "block",
    padding: `${padV}px ${padH}px`,
    "font-family": c.font,
    "font-size": px(size),
    "font-weight": weight,
    "line-height": "20px",
    color: fg,
    "text-decoration": "none",
    "text-align": "center",
    "border-radius": "999px",
  })}">${icon}${label}${arrow}</a>`;

  const vml = isCanvas(c)
    ? ""
    : `<!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${escapeAttr(href)}" style="height:${b.compact ? 40 : 48}px;v-text-anchor:middle;width:${full ? 240 : vmlWidth(b.label, b.arrow, size)}px;" arcsize="50%" strokecolor="${accent}" strokeweight="${primary ? "0" : "1.5pt"}" fillcolor="${bg}"><w:anchorlock/><center style="color:${fg};font-family:Arial,Helvetica,sans-serif;font-size:${size}px;font-weight:bold;">${escapeHtml(b.label)}${b.arrow ? " &rarr;" : ""}</center></v:roundrect><![endif]--><!--[if !mso]><!-- -->`;
  const vmlEnd = isCanvas(c) ? "" : `<!--<![endif]-->`;

  const tableAlign = full ? "" : align === "left" ? "" : ` align="${align}"`;
  return `<tr><td${blockAttrs(c, b)} align="${align}" style="${css({ padding: cellPadding(b) })}"><table role="presentation" cellpadding="0" cellspacing="0" border="0"${full ? ` width="100%"` : ""}${tableAlign} style="${css({
    "border-collapse": "separate",
    margin: !full && align === "center" ? "0 auto" : undefined,
  })}"><tr><td align="center" bgcolor="${bg}" style="${css({
    "background-color": bg,
    "border-radius": "999px",
    border,
  })}">${vml}${anchor}${vmlEnd}</td></tr></table></td></tr>`;
}

function renderImage(b: ImageBlock, c: Ctx): string {
  const align = b.style.align ?? "left";
  const width = Math.max(1, Math.min(b.width, c.avail));
  const src = isCanvas(c)
    ? (c.resolveSrc?.(b.src) ?? b.src)
    : resolveImageUrl(b.src, b.publicUrl, c.baseUrl).url;
  const img = `<img src="${escapeAttr(src)}" alt="${escapeAttr(b.alt)}" width="${width}" style="${css({
    display: "block",
    border: 0,
    outline: "none",
    "text-decoration": "none",
    width: px(width),
    "max-width": "100%",
    height: "auto",
    "border-radius": b.radius ? px(b.radius) : undefined,
    margin: align === "center" ? "0 auto" : align === "right" ? "0 0 0 auto" : undefined,
  })}">`;
  const href = b.href && isSafeHref(b.href) ? b.href : "";
  const inner = href ? `<a href="${escapeAttr(href)}" target="_blank">${img}</a>` : img;
  return `<tr><td${blockAttrs(c, b)} align="${align}" style="${css({
    padding: cellPadding(b),
    "font-size": 0,
    "line-height": 0,
  })}">${inner}</td></tr>`;
}

function renderStep(b: Extract<Block, { type: "step" }>, c: Ctx): string {
  const s = b.size;
  const align = b.style.align ?? "left";
  return `<tr><td${blockAttrs(c, b)} align="${align}" style="${css({ padding: cellPadding(b) })}"><table role="presentation" cellpadding="0" cellspacing="0" border="0"${align === "left" ? "" : ` align="${align}"`}><tr><td align="center" valign="middle" width="${s}" height="${s}" bgcolor="${b.bg}" style="${css({
    width: px(s),
    height: px(s),
    "border-radius": px(s / 2),
    "background-color": b.bg,
    color: b.style.color ?? "#FFFFFF",
    "font-family": c.font,
    "font-size": px(b.style.size ?? 16),
    "font-weight": 600,
    "line-height": px(s),
    "text-align": "center",
  })}"><span${editable(c, "plain", "n")}>${escapeHtml(b.n)}</span></td></tr></table></td></tr>`;
}

function imageSrc(c: Ctx, src: string, publicUrl?: string): string {
  return isCanvas(c)
    ? (c.resolveSrc?.(src) ?? src)
    : resolveImageUrl(src, publicUrl, c.baseUrl).url;
}

function renderBrand(b: BrandBlock, c: Ctx): string {
  const align = b.style.align ?? "center";
  const size = b.style.size ?? 16;
  const color = b.style.color ?? role.heading;
  const mark = `<img src="${escapeAttr(imageSrc(c, b.src))}" alt="${escapeAttr(b.alt)}" width="${b.markWidth}" style="${css({
    display: "block",
    border: 0,
    width: px(b.markWidth),
    height: "auto",
  })}">`;
  return `<tr><td${blockAttrs(c, b)} align="${align}" style="${css({ padding: cellPadding(b) })}"><table role="presentation" cellpadding="0" cellspacing="0" border="0"${align === "left" ? "" : ` align="${align}"`} style="${css({ margin: align === "center" ? "0 auto" : undefined })}"><tr><td valign="middle" style="font-size:0;line-height:0;padding-right:8px;">${mark}</td><td valign="middle" style="${css({
    "font-family": c.font,
    "font-size": px(size),
    "line-height": lh(size, 1.3),
    "font-weight": b.style.weight ?? 600,
    color,
  })}"><span${editable(c, "plain", "label")}>${escapeHtml(b.label)}</span></td></tr></table></td></tr>`;
}

function renderIconBadge(b: IconBadgeBlock, c: Ctx): string {
  const align = b.style.align ?? "left";
  const s = b.size;
  const icon = `<img src="${escapeAttr(imageSrc(c, b.src))}" alt="${escapeAttr(b.alt)}" width="${b.iconSize}" height="${b.iconSize}" style="${css({
    display: "block",
    border: 0,
    margin: "0 auto",
    width: px(b.iconSize),
    height: px(b.iconSize),
  })}">`;
  return `<tr><td${blockAttrs(c, b)} align="${align}" style="${css({ padding: cellPadding(b) })}"><table role="presentation" cellpadding="0" cellspacing="0" border="0"${align === "left" ? "" : ` align="${align}"`}><tr><td align="center" valign="middle" width="${s}" height="${s}" bgcolor="${b.bg}" style="${css({
    width: px(s),
    height: px(s),
    "border-radius": px(s / 2),
    "background-color": b.bg,
    "font-size": 0,
    "line-height": 0,
    "text-align": "center",
  })}">${icon}</td></tr></table></td></tr>`;
}

function renderDivider(b: Extract<Block, { type: "divider" }>, c: Ctx): string {
  const color = b.style.color ?? role.hairline;
  return `<tr><td${blockAttrs(c, b)} style="${css({ padding: cellPadding(b) })}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td height="1" style="${css({
    height: "1px",
    "font-size": 0,
    "line-height": 0,
    "border-top": `1px solid ${color}`,
  })}">&nbsp;</td></tr></table></td></tr>`;
}

function renderSpacer(b: Extract<Block, { type: "spacer" }>, c: Ctx): string {
  return `<tr><td${blockAttrs(c, b)} height="${b.height}" style="${css({
    height: px(b.height),
    "font-size": px(b.height),
    "line-height": px(b.height),
  })}">&nbsp;</td></tr>`;
}

function renderLinkRow(b: Extract<Block, { type: "linkrow" }>, c: Ctx): string {
  const size = b.style.size ?? 12;
  const align = b.style.align ?? "left";
  const links = b.links
    .map(
      (l) =>
        `<a href="${escapeAttr(isSafeHref(l.href) ? l.href : "#")}" target="_blank" style="color:${LINK};text-decoration:underline;">${escapeHtml(l.label)}</a>`,
    )
    .join(` <span style="color:${role.meta};">&middot;</span> `);
  return `<tr><td${blockAttrs(c, b)} align="${align}" style="${css({
    padding: cellPadding(b),
    "text-align": align,
    "font-family": c.font,
    "font-size": px(size),
    "line-height": lh(size, 1.5),
  })}">${links}</td></tr>`;
}

function renderTopbar(b: Extract<Block, { type: "topbar" }>, c: Ctx): string {
  const size = b.style.size ?? type.meta.size;
  const color = b.style.color ?? role.meta;
  const font = css({
    "font-family": c.font,
    "font-size": px(size),
    "line-height": lh(size, 1.4),
    color,
  });
  if (!b.linkLabel.trim()) {
    const align = b.style.align ?? "center";
    return `<tr><td${blockAttrs(c, b)} align="${align}" style="${css({ padding: cellPadding(b), "text-align": align })}"><div style="${font};text-align:${align};"><span${editable(c, "plain", "text")}>${escapeHtml(b.text)}</span></div></td></tr>`;
  }
  return `<tr><td${blockAttrs(c, b)} style="${css({ padding: cellPadding(b) })}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="left" valign="top" style="${font}"><span${editable(c, "plain", "text")}>${escapeHtml(b.text)}</span></td><td align="right" valign="top" style="${font};white-space:nowrap;padding-left:16px;"><a href="${escapeAttr(isSafeHref(b.linkHref) ? b.linkHref : "#")}" target="_blank" style="color:${color};text-decoration:underline;"><span${editable(c, "plain", "linkLabel")}>${escapeHtml(b.linkLabel)}</span></a></td></tr></table></td></tr>`;
}

function renderBlock(b: Block, c: Ctx): string {
  switch (b.type) {
    case "heading":
      return renderHeading(b, c);
    case "text":
      return renderText(b, c);
    case "button":
      return renderButton(b, c);
    case "image":
      return renderImage(b, c);
    case "step":
      return renderStep(b, c);
    case "brand":
      return renderBrand(b, c);
    case "iconbadge":
      return renderIconBadge(b, c);
    case "divider":
      return renderDivider(b, c);
    case "spacer":
      return renderSpacer(b, c);
    case "linkrow":
      return renderLinkRow(b, c);
    case "topbar":
      return renderTopbar(b, c);
  }
}

// ---- sections -----------------------------------------------------------

function renderSection(s: Section, base: Ctx): string {
  const n = s.cells.length;
  const widths = sectionWidths(s);
  const inner = CONTAINER_WIDTH - 2 * s.style.padX;
  const gap = s.style.gap ?? GUTTER;
  const cells = s.cells
    .map((blocks, i) => {
      const before = n > 1 && i > 0 ? gap / 2 : 0;
      const after = n > 1 && i < n - 1 ? gap / 2 : 0;
      // In a reversed section the earlier column sits on the right, so the gap swaps sides.
      const [padL, padR] = s.style.reverse ? [after, before] : [before, after];
      const avail = Math.floor((inner * widths[i]) / 100 - padL - padR);
      const ctx: Ctx = { ...base, avail };
      const rows = blocks.length
        ? blocks.map((b) => renderBlock(b, ctx)).join("")
        : isCanvas(base)
          ? `<tr><td data-empty-cell="${s.id}" style="padding:16px;border:1px dashed #C0E4CA;color:#7C7D7F;font:12px/1.4 sans-serif;text-align:center;">Empty column. Use “Add” to place content here.</td></tr>`
          : `<tr><td style="font-size:0;line-height:0;">&nbsp;</td></tr>`;
      const center = s.style.mobileCenter ? " stack-center" : "";
      const cls = n > 1 ? ` class="stack${i === n - 1 ? " stack-last" : ""}${center}"` : "";
      const dir = s.style.reverse ? ` dir="ltr"` : "";
      return `<td${cls}${dir} width="${Math.round(widths[i] * 100) / 100}%" valign="${s.style.valign}" style="${css({
        "padding-left": padL ? px(padL) : undefined,
        "padding-right": padR ? px(padR) : undefined,
        "vertical-align": s.style.valign,
      })}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}</table></td>`;
    })
    .join("");
  const sel =
    isCanvas(base) && base.selectedId === s.id ? ` data-selected="true"` : "";
  const secAttr = isCanvas(base) ? ` data-section-id="${s.id}"${sel}` : "";
  const pxClass = s.style.padX > MOBILE_PAD_X ? ` class="px"` : "";
  const rt = s.style.radiusTop ?? 0;
  const rb = s.style.radiusBottom ?? 0;
  return `<tr><td${secAttr}${pxClass} bgcolor="${s.style.bg}" style="${css({
    "background-color": s.style.bg,
    "border-radius": rt || rb ? `${px(rt)} ${px(rt)} ${px(rb)} ${px(rb)}` : undefined,
    padding: `${px(s.style.padTop)} ${px(s.style.padX)} ${px(s.style.padBottom)} ${px(s.style.padX)}`,
  })}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"${s.style.reverse ? ` dir="rtl"` : ""}><tr>${cells}</tr></table></td></tr>`;
}

// ---- document -----------------------------------------------------------

function headCss(canvas: boolean): string {
  const base = `
body{margin:0;padding:0;width:100%!important;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;}
table{border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;}
img{border:0;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic;}
a{text-decoration:underline;}
@media only screen and (max-width:${MOBILE_BREAKPOINT}px){
.container{width:100%!important;}
.px{padding-left:${MOBILE_PAD_X}px!important;padding-right:${MOBILE_PAD_X}px!important;}
.stack{display:block!important;width:100%!important;max-width:100%!important;padding-left:0!important;padding-right:0!important;padding-bottom:24px!important;}
.stack-last{padding-bottom:0!important;}
.stack-center td table{float:none!important;margin:0 auto!important;}
.h-xl{font-size:32px!important;line-height:38px!important;}
.h-lg{font-size:28px!important;line-height:34px!important;}
}`;
  if (!canvas) return base;
  return (
    base +
    `
[data-block-id]{cursor:default;}
[data-block-id]:hover{outline:1px dashed ${role.icon};outline-offset:-1px;}
[data-section-id]:hover{box-shadow:inset 0 0 0 1px #C0E4CA;}
[data-selected="true"]{outline:2px solid ${role.buttonBg}!important;outline-offset:-2px;}
[data-section-id][data-selected="true"]{outline:2px solid ${role.buttonBg}!important;outline-offset:-2px;}
[data-editable]{outline:none;cursor:text;}
[data-editable]:focus{background:rgba(52,168,83,.10);}
a{cursor:default;}`
  );
}

export function renderEmail(t: Template, opts: RenderOptions): string {
  const { settings } = t;
  const font = fontStacks[settings.font]?.css ?? fontStacks.inter.css;
  const canvas = opts.mode === "canvas";
  const ctx: Ctx = {
    ...opts,
    font: font.replace(/"/g, "'"),
    baseUrl: settings.imageBaseUrl,
    avail: CONTAINER_WIDTH,
  };
  const sections = t.sections.map((s) => renderSection(s, ctx)).join("\n");
  const preheader = settings.preheader.trim()
    ? `<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">${escapeHtml(settings.preheader)}${"&zwnj;&nbsp;".repeat(40)}</div>`
    : "";
  const fontHref = fontStacks[settings.font]?.link ?? "";
  const fontLink = fontHref ? `<link href="${fontHref}" rel="stylesheet">` : "";
  const bg = settings.pageBg;

  return `<!DOCTYPE html>
<html lang="${escapeAttr(settings.lang || "en")}" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no,address=no,email=no,date=no,url=no">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${escapeHtml(settings.title)}</title>
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
${fontLink}
<style>${headCss(canvas)}
</style>
</head>
<body bgcolor="${bg}" style="margin:0;padding:0;background-color:${bg};">
${preheader}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${bg}" style="background-color:${bg};"><tr><td align="center" style="padding:0;">
<!--[if mso]><table role="presentation" width="${CONTAINER_WIDTH}" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" class="container" width="${CONTAINER_WIDTH}" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:${CONTAINER_WIDTH}px;">
${sections}
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body>
</html>`;
}
