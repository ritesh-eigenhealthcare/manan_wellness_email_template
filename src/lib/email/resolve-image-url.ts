export interface ResolvedImage {
  url: string;
  /** True when the URL is absolute https and can load in an email client. */
  public: boolean;
}

const HTTPS = /^https:\/\//i;
/** Folder of the app's bundled images (public/images). */
const ASSET_DIR = "/images";

/**
 * Turns a block's image source into the URL used in the exported email.
 * - an explicit public https URL wins
 * - an https `src` is kept
 * - a local asset path ("/images/x.png") becomes <base URL>/x.png: the base URL is the address of the
 *   folder that holds the files from public/images, so the "/images" folder name is replaced by it
 *   (other local paths are simply prefixed with the base URL)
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
  if (src.startsWith("/") && HTTPS.test(base)) {
    const path = src.startsWith(ASSET_DIR + "/") ? src.slice(ASSET_DIR.length) : src;
    return { url: base + path, public: true };
  }
  return { url: src, public: false };
}
