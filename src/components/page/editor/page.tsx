"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { EditorTopBar } from "@/components/layout/editor-top-bar";
import { Button } from "@/components/ui/button";
import { EditorCanvas } from "@/components/sections/editor-canvas/canvas";
import { ExportDialog } from "@/components/sections/export-dialog/export-dialog";
import { LeftPanel } from "@/components/sections/editor-panels/left-panel";
import { PropertiesPanel } from "@/components/sections/editor-panels/properties-panel";
import { store } from "@/lib/storage/templates";
import { useEditorStore } from "@/store/editor-store";

const SAVE_DELAY = 600;

export default function EditorPage({ id }: { id: string }) {
  const [state, setState] = useState<"loading" | "ready" | "missing">("loading");
  const [exporting, setExporting] = useState(false);
  const load = useEditorStore((s) => s.load);

  useEffect(() => {
    let live = true;
    store.get(id).then((t) => {
      if (!live) return;
      if (!t) return setState("missing");
      load(t);
      setState("ready");
    });
    return () => {
      live = false;
    };
  }, [id, load]);

  // Autosave: debounce changes, flush when leaving.
  const flush = useCallback(async () => {
    const { template, setSaveStatus } = useEditorStore.getState();
    if (!template) return;
    setSaveStatus("saving");
    try {
      await store.save(template);
      const now = useEditorStore.getState();
      now.setSaveStatus(now.template === template ? "saved" : "dirty");
    } catch {
      useEditorStore.getState().setSaveStatus("error");
    }
  }, []);

  useEffect(() => {
    if (state !== "ready") return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let last = useEditorStore.getState().template;
    const unsub = useEditorStore.subscribe((s) => {
      if (s.template === last) return;
      last = s.template;
      if (timer) clearTimeout(timer);
      timer = setTimeout(flush, SAVE_DELAY);
    });
    const onHide = () => {
      if (timer && useEditorStore.getState().saveStatus === "dirty") {
        clearTimeout(timer);
        void flush();
      }
    };
    window.addEventListener("pagehide", onHide);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      unsub();
      window.removeEventListener("pagehide", onHide);
      document.removeEventListener("visibilitychange", onHide);
      if (timer) {
        clearTimeout(timer);
        void flush();
      }
    };
  }, [state, flush]);

  // Keyboard shortcuts when focus is on the app chrome (the canvas handles its own).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable]")) return;
      const mod = e.metaKey || e.ctrlKey;
      const s = useEditorStore.getState();
      if (mod && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) s.redo();
        else s.undo();
      } else if (mod && e.key.toLowerCase() === "y") {
        e.preventDefault();
        s.redo();
      } else if ((e.key === "Delete" || e.key === "Backspace") && s.selection?.kind === "block") {
        s.deleteBlock(s.selection.id);
      } else if ((e.key === "Delete" || e.key === "Backspace") && s.selection?.kind === "section") {
        s.deleteSection(s.selection.id);
      } else if (e.key === "Escape") {
        s.select(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (state === "loading") {
    return <div className="flex h-screen items-center justify-center text-sm text-meta">Opening template…</div>;
  }
  if (state === "missing") {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 text-center">
        <h1 className="text-2xl font-semibold">Template not found</h1>
        <p className="max-w-sm text-sm text-body">
          It may have been deleted, or it was saved in a different browser. Templates are stored in this browser only.
        </p>
        <Link href="/">
          <Button variant="primary">Back to all templates</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col">
      <EditorTopBar onExport={() => setExporting(true)} />
      <div className="flex min-h-0 flex-1">
        <LeftPanel />
        <main className="min-w-0 flex-1">
          <EditorCanvas />
        </main>
        <PropertiesPanel />
      </div>
      {exporting && <ExportDialog onClose={() => setExporting(false)} />}
    </div>
  );
}
