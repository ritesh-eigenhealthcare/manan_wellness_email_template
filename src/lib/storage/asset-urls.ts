import { store } from "./templates";

const cache = new Map<string, string>();

/** "idb:<id>" -> object URL the canvas can load. Cached for the session. */
export async function assetObjectUrl(src: string): Promise<string | undefined> {
  if (!src.startsWith("idb:")) return src;
  const hit = cache.get(src);
  if (hit) return hit;
  const blob = await store.getAsset(src.slice(4));
  if (!blob) return undefined;
  const url = URL.createObjectURL(blob);
  cache.set(src, url);
  return url;
}

export async function saveUpload(file: File): Promise<string> {
  const id = await store.putAsset(file);
  const src = `idb:${id}`;
  cache.set(src, URL.createObjectURL(file));
  return src;
}

export function cachedAssetUrl(src: string): string | undefined {
  return cache.get(src);
}
