"use client";

import { Idiomorph } from "idiomorph";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { renderEmail } from "@/lib/email/render-email";
import { useEditorStore } from "@/store/editor-store";
import { SelectionToolbar, type Box } from "./selection-toolbar";
import { useAssetResolver } from "./use-asset-urls";

/** The live iframe document, so panels can run formatting commands on the current text selection. */
export const canvasDoc: { current: Document | null } = { current: null };

const STAGE_WIDTH = { desktop: 680, mobile: 375 } as const;

export function EditorCanvas() {
  const template = useEditorStore((s) => s.template);
  const selection = useEditorStore((s) => s.selection);
  const device = useEditorStore((s) => s.device);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const lastSelected = useRef<string | null>(null);
  const [height, setHeight] = useState(800);
  const [box, setBox] = useState<Box | null>(null);
  const assets = useAssetResolver(template);

  const html = useMemo(
    () =>
      template
        ? renderEmail(template, {
            mode: "canvas",
            selectedId: selection?.id ?? null,
            resolveSrc: assets.resolve,
          })
        : "",
    // assets.version changes when an upload finishes loading
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [template, selection, assets.version],
  );

  // First paint: write the document once. After that we only morph it.
  const [initialHtml] = useState(html);

  const measure = () => {
    const doc = frameRef.current?.contentDocument;
    const wrap = wrapRef.current;
    if (!doc || !wrap) return;
    const h = Math.ceil(doc.documentElement.scrollHeight);
    setHeight((prev) => (Math.abs(prev - h) > 1 ? h : prev));
    const el = doc.querySelector<HTMLElement>('[data-selected="true"]');
    if (!el) return setBox(null);
    const r = el.getBoundingClientRect();
    setBox({ top: r.top, left: r.left, width: r.width, height: r.height });
  };

  // Apply changes without reloading the frame, leaving the field being typed in alone.
  useLayoutEffect(() => {
    const frame = frameRef.current;
    const doc = frame?.contentDocument;
    if (!ready || !doc?.body) return;
    const parsed = new DOMParser().parseFromString(html, "text/html");
    Idiomorph.morph(doc.body, parsed.body, { morphStyle: "innerHTML", ignoreActive: true });
    for (const attr of ["style", "bgcolor"]) {
      const v = parsed.body.getAttribute(attr);
      if (v !== doc.body.getAttribute(attr)) {
        if (v === null) doc.body.removeAttribute(attr);
        else doc.body.setAttribute(attr, v);
      }
    }
    if (doc.documentElement.lang !== parsed.documentElement.lang) {
      doc.documentElement.lang = parsed.documentElement.lang;
    }
    measure();

    // Bring a newly selected item into view (e.g. picked from Layers or just added).
    const selId = useEditorStore.getState().selection?.id ?? null;
    if (selId !== lastSelected.current) {
      lastSelected.current = selId;
      doc.querySelector('[data-selected="true"]')?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [html, ready, device]);

  // Wire editing behaviour into the iframe document once it has loaded.
  const onLoad = () => {
    const doc = frameRef.current?.contentDocument;
    const win = frameRef.current?.contentWindow;
    if (!doc || !win) return;
    const store = useEditorStore;
    canvasDoc.current = doc;

    doc.addEventListener("click", (e) => {
      const target = e.target as Element;
      if (target.closest("a")) e.preventDefault();
      const block = target.closest<HTMLElement>("[data-block-id]");
      if (block) return store.getState().select({ kind: "block", id: block.dataset.blockId! });
      const section =
        target.closest<HTMLElement>("[data-section-id]") ??
        (target.closest("[data-empty-cell]") as HTMLElement | null);
      const id = section?.dataset.sectionId ?? section?.dataset.emptyCell;
      store.getState().select(id ? { kind: "section", id } : null);
    });

    doc.addEventListener("input", (e) => {
      const el = (e.target as Element).closest<HTMLElement>("[data-editable]");
      const blockEl = el?.closest<HTMLElement>("[data-block-id]");
      if (!el || !blockEl) return;
      const field = el.dataset.field!;
      const value = el.dataset.editable === "html" ? el.innerHTML : (el.textContent ?? "");
      const id = blockEl.dataset.blockId!;
      store.getState().updateBlock(
        id,
        (b) => {
          (b as unknown as Record<string, unknown>)[field] = value;
        },
        `edit:${id}:${field}`,
      );
    });

    doc.addEventListener("keydown", (e) => {
      const el = (e.target as Element).closest<HTMLElement>("[data-editable]");
      if (e.key === "Enter" && el?.dataset.editable === "plain") {
        e.preventDefault();
        el.blur();
      }
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "z" && !el) {
        e.preventDefault();
        if (e.shiftKey) store.getState().redo();
        else store.getState().undo();
      }
      if ((e.key === "Backspace" || e.key === "Delete") && !el) {
        const sel = store.getState().selection;
        if (sel?.kind === "block") store.getState().deleteBlock(sel.id);
      }
      if (e.key === "Escape") store.getState().select(null);
    });

    // Paste as plain text so no foreign markup enters the email.
    doc.addEventListener("paste", (e) => {
      const el = (e.target as Element).closest?.("[data-editable]");
      if (!el) return;
      e.preventDefault();
      const text = e.clipboardData?.getData("text/plain") ?? "";
      doc.execCommand("insertText", false, text);
    });

    // Images and fonts change the height after load.
    doc.addEventListener("load", measure, true);
    win.addEventListener("resize", measure);
    new (win as unknown as typeof window).ResizeObserver(measure).observe(doc.body);
    setReady(true);
  };

  // Frame width changes with the device toggle.
  useEffect(() => {
    const t = setTimeout(measure, 50);
    return () => clearTimeout(t);
  }, [device]);

  if (!template) return null;
  const width = STAGE_WIDTH[device];

  return (
    <div className="scroll-thin relative h-full overflow-auto bg-surface-dark" onMouseDown={(e) => {
      if (e.target === e.currentTarget) useEditorStore.getState().select(null);
    }}>
      <div className="mx-auto flex justify-center px-6 py-8">
        <div
          ref={wrapRef}
          className="relative shrink-0 overflow-visible rounded-xl bg-white shadow-[0_1px_2px_rgba(12,14,18,.06),0_8px_32px_rgba(12,14,18,.08)] transition-[width] duration-200"
          style={{ width }}
        >
          <iframe
            ref={frameRef}
            title="Email canvas"
            srcDoc={initialHtml}
            onLoad={onLoad}
            className="block rounded-xl border-0 bg-white"
            style={{ width, height }}
          />
          <SelectionToolbar box={box} />
        </div>
      </div>
    </div>
  );
}
