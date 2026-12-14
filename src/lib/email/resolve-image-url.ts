export interface ResolvedImage {
  url: string;
  /** True when the URL is absolute https and can load in an email client. */
  public: boolean;
}

const HTTPS = /^https:\/\//i;

/**
 * Turns a block's image source into the URL used in the exported email.
 * - an explicit public https URL wins
 * - an https `src` is kept
 * - a local asset path ("/images/x.png") is prefixed with the hosted base URL
 * - anything else (an upload with no public URL) cannot load, so `public` is false
 */
export function resolveImageUrl(
  src: string,
  publicUrl: string | undefined,
  baseUrl: string,
): ResolvedImage {
  const pub = publicUrl?.trim();
  if (pub && HTTPS.test(pub)) return { url: pub, public: true };
  if (HTTPS.test(src)) return { url: src, public: true };
  const base = baseUrl.trim().replace(/\/+$/, "");
  if (src.startsWith("/") && HTTPS.test(base)) return { url: base + src, public: true };
  return { url: src, public: false };
}
