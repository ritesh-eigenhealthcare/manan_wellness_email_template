"use client";

import clsx from "clsx";
import { ArrowLeft, Check, Download, Monitor, Redo2, Smartphone, Undo2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useEditorStore } from "@/store/editor-store";

const STATUS: Record<string, string> = {
  idle: "",
  dirty: "Unsaved changes…",
  saving: "Saving…",
  saved: "Saved",
  error: "Couldn't save",
};

export function EditorTopBar({ onExport }: { onExport: () => void }) {
  const name = useEditorStore((s) => s.template?.name ?? "");
  const apply = useEditorStore((s) => s.apply);
  const device = useEditorStore((s) => s.device);
  const setDevice = useEditorStore((s) => s.setDevice);
  const status = useEditorStore((s) => s.saveStatus);
  const canUndo = useEditorStore((s) => s.past.length > 0);
  const canRedo = useEditorStore((s) => s.future.length > 0);
  const undo = useEditorStore((s) => s.undo);
  const redo = useEditorStore((s) => s.redo);

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-hairline bg-white px-4">
      <Link
        href="/"
        aria-label="Back to all templates"
        className="flex h-8 w-8 items-center justify-center rounded-full text-ink hover:bg-surface-hover"
      >
        <ArrowLeft size={18} />
      </Link>
      <input
        aria-label="Template name"
        value={name}
        onChange={(e) => apply((d) => void (d.name = e.target.value), "tpl-name")}
        className="h-9 w-64 rounded-lg border border-transparent bg-transparent px-2 text-sm font-semibold text-ink hover:border-hairline focus:border-brand"
      />
      <span className={clsx("flex items-center gap-1 text-xs", status === "error" ? "text-danger" : "text-meta")} aria-live="polite">
        {status === "saved" && <Check size={12} />}
        {STATUS[status]}
      </span>

      <div className="mx-auto flex items-center gap-1 rounded-full border border-hairline p-0.5">
        <DeviceButton active={device === "desktop"} label="Desktop preview" onClick={() => setDevice("desktop")}>
          <Monitor size={16} />
        </DeviceButton>
        <DeviceButton active={device === "mobile"} label="Mobile preview" onClick={() => setDevice("mobile")}>
          <Smartphone size={16} />
        </DeviceButton>
      </div>

      <Button variant="ghost" size="icon" aria-label="Undo" title="Undo" disabled={!canUndo} onClick={undo}>
        <Undo2 size={16} />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Redo" title="Redo" disabled={!canRedo} onClick={redo}>
        <Redo2 size={16} />
      </Button>
      <Button variant="primary" onClick={onExport}>
        <Download size={16} /> Export HTML
      </Button>
    </header>
  );
}

function DeviceButton({
  active,
  label,
  onClick,
  children,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      title={label}
      onClick={onClick}
      className={clsx(
        "flex h-8 w-10 items-center justify-center rounded-full transition-colors",
        active ? "bg-brand text-white" : "text-body hover:bg-surface-hover",
      )}
    >
      {children}
    </button>
  );
}
