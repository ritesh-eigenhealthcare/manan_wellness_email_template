"use client";

import { useEffect, useMemo, useState } from "react";
import { assetObjectUrl, cachedAssetUrl } from "@/lib/storage/asset-urls";
import type { Template } from "@/lib/template/types";

/** Returns a resolver that turns "idb:<id>" sources into loadable object URLs. */
export function useAssetResolver(template: Template | null) {
  const [, bump] = useState(0);

  const uploads = useMemo(() => {
    const set = new Set<string>();
    template?.sections.forEach((s) =>
      s.cells.forEach((cell) =>
        cell.forEach((b) => {
          if (b.type === "image" && b.src.startsWith("idb:")) set.add(b.src);
        }),
      ),
    );
    return [...set].sort().join("|");
  }, [template]);

  useEffect(() => {
    let live = true;
    const pending = uploads.split("|").filter((s) => s && !cachedAssetUrl(s));
    if (!pending.length) return;
    Promise.all(pending.map(assetObjectUrl)).then(() => live && bump((n) => n + 1));
    return () => {
      live = false;
    };
  }, [uploads]);

  // Changes identity when a new upload finishes loading so the canvas re-renders.
  const version = uploads.split("|").filter((s) => s && cachedAssetUrl(s)).join("|");
  return useMemo(
    () => ({
      version,
      resolve: (src: string) => (src.startsWith("idb:") ? (cachedAssetUrl(src) ?? "") : src),
    }),
    [version],
  );
}
