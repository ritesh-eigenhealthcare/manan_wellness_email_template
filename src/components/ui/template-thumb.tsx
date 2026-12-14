"use client";

import { useMemo } from "react";
import { renderEmail } from "@/lib/email/render-email";
import type { Template } from "@/lib/template/types";

/** A small, non-interactive render of a template for the library cards. */
export function TemplateThumb({ template }: { template: Template }) {
  const html = useMemo(() => renderEmail(template, { mode: "export" }), [template]);
  const scale = 0.4;
  return (
    <div className="relative h-56 overflow-hidden rounded-xl bg-surface-dark" aria-hidden="true">
      <iframe
        title=""
        tabIndex={-1}
        srcDoc={html}
        sandbox=""
        scrolling="no"
        className="pointer-events-none absolute top-0 left-1/2 border-0"
        style={{
          width: 640,
          height: 900,
          transform: `translateX(-50%) scale(${scale})`,
          transformOrigin: "top center",
        }}
      />
    </div>
  );
}
