import { escapeAttr } from "./escape";

const TAGS: Record<string, string> = {
  b: "strong",
  strong: "strong",
  i: "em",
  em: "em",
  u: "u",
  br: "br",
};

const UNSAFE_HREF = /^\s*(javascript|data|vbscript):/i;

/** Text between tags: keep existing entities, neutralise everything else. */
function cleanText(s: string): string {
  return s
    .replace(/&(?!#?[a-zA-Z0-9]+;)/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function isSafeHref(href: string): boolean {
  return !UNSAFE_HREF.test(href);
}

/**
 * Reduces editor HTML to bold, italic, underline, line breaks and links.
 * Anything else is dropped (its text is kept). Output is safe to embed in an email.
 */
export function sanitizeInline(html: string, linkColor: string): string {
  const re = /<\s*(\/?)\s*([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g;
  let out = "";
  let last = 0;
  let m: RegExpExecArray | null;
  const push = (s: string) => {
    out += s;
  };
  while ((m = re.exec(html))) {
    push(cleanText(html.slice(last, m.index)));
    last = m.index + m[0].length;
    const closing = m[1] === "/";
    const name = m[2].toLowerCase();
    const attrs = m[3] ?? "";
    if (name in TAGS) {
      const tag = TAGS[name];
      if (tag === "br") {
        if (!closing) push("<br>");
      } else {
        push(closing ? `</${tag}>` : `<${tag}>`);
      }
    } else if (name === "a") {
      if (closing) {
        push("</a>");
      } else {
        const hm = /href\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/i.exec(attrs);
        const href = (hm?.[2] ?? hm?.[3] ?? hm?.[4] ?? "").trim();
        const safe = isSafeHref(href) ? href : "#";
        push(
          `<a href="${escapeAttr(safe)}" style="color:${linkColor};text-decoration:underline;">`,
        );
      }
    } else if (name === "div" || name === "p") {
      // contenteditable wraps new lines in <div>; treat an opening one as a line break.
      if (!closing && out.length > 0 && !out.endsWith("<br>")) push("<br>");
    }
    // every other tag is dropped
  }
  push(cleanText(html.slice(last)));
  return out;
}

/** Visible text of sanitised HTML, for checks. */
export function plainText(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}
