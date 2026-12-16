export function downloadHtml(html: string, name: string): void {
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${name.trim().replace(/[^a-z0-9-_ ]/gi, "").replace(/\s+/g, "-").toLowerCase() || "email"}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  ta.remove();
}

/**
 * Copies the email as rendered rich text (text/html), so pasting into a compose box such as Gmail's
 * shows the designed email instead of its source code. Only the body is copied: compose boxes drop
 * <head>, so the mobile layout rules and web font are lost this way. Use a proper send for those.
 */
export async function copyRendered(html: string): Promise<void> {
  const doc = new DOMParser().parseFromString(html, "text/html");
  // The hidden preheader only helps in inbox previews. Pasted into a compose box it is just hidden
  // text, which spam filters treat as a warning sign, so leave it out.
  doc.querySelectorAll<HTMLElement>('[style*="display:none"]').forEach((el) => el.remove());
  const body = doc.body.innerHTML;
  const plain = doc.body.textContent ?? "";
  if (navigator.clipboard?.write && typeof ClipboardItem !== "undefined") {
    await navigator.clipboard.write([
      new ClipboardItem({
        "text/html": new Blob([body], { type: "text/html" }),
        "text/plain": new Blob([plain], { type: "text/plain" }),
      }),
    ]);
    return;
  }
  // Fallback: select a rendered copy and use the copy command.
  const box = document.createElement("div");
  box.contentEditable = "true";
  box.style.cssText = "position:fixed;left:-10000px;top:0;";
  box.innerHTML = body;
  document.body.appendChild(box);
  const range = document.createRange();
  range.selectNodeContents(box);
  const sel = window.getSelection();
  sel?.removeAllRanges();
  sel?.addRange(range);
  document.execCommand("copy");
  sel?.removeAllRanges();
  box.remove();
}
