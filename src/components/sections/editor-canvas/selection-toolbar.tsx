"use client";

import { ArrowDown, ArrowUp, ChevronsUp, Copy, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { findBlock, findSection } from "@/lib/template/ops";
import { useEditorStore } from "@/store/editor-store";

export interface Box {
  top: number;
  left: number;
  width: number;
  height: number;
}

const BLOCK_LABEL: Record<string, string> = {
  heading: "Heading",
  text: "Text",
  button: "Button",
  image: "Image",
  step: "Step number",
  divider: "Divider",
  spacer: "Spacer",
  linkrow: "Links",
  topbar: "Top bar",
};

export function SelectionToolbar({ box }: { box: Box | null }) {
  const template = useEditorStore((s) => s.template);
  const selection = useEditorStore((s) => s.selection);
  const s = useEditorStore.getState;
  if (!box || !selection || !template) return null;

  const isBlock = selection.kind === "block";
  const label = isBlock
    ? (BLOCK_LABEL[findBlock(template, selection.id)?.block.type ?? ""] ?? "Block")
    : (findSection(template, selection.id)?.section.name ?? "Section");

  // Sit above the selection, or just inside it when there is no room.
  const top = box.top >= 40 ? box.top - 36 : box.top + 4;
  const right = Math.max(0, box.left + box.width);

  const sectionId = isBlock ? findBlock(template, selection.id)?.section.id : selection.id;
  const act = {
    up: () => (isBlock ? s().moveBlock(selection.id, -1) : s().moveSection(selection.id, -1)),
    down: () => (isBlock ? s().moveBlock(selection.id, 1) : s().moveSection(selection.id, 1)),
    dup: () => (isBlock ? s().duplicateBlock(selection.id) : s().duplicateSection(selection.id)),
    del: () => (isBlock ? s().deleteBlock(selection.id) : s().deleteSection(selection.id)),
  };

  return (
    <div
      className="pointer-events-none absolute z-10 flex"
      style={{ top, left: Math.max(4, right - 224), width: 220, justifyContent: "flex-end" }}
    >
      <div className="pointer-events-auto flex items-center gap-0.5 rounded-full bg-ink p-1 text-white shadow-lg">
        <span className="px-2 text-xs font-medium">{label}</span>
        {isBlock && sectionId && (
          <ToolButton label="Select section" onClick={() => s().select({ kind: "section", id: sectionId })}>
            <ChevronsUp size={14} />
          </ToolButton>
        )}
        <ToolButton label="Move up" onClick={act.up}>
          <ArrowUp size={14} />
        </ToolButton>
        <ToolButton label="Move down" onClick={act.down}>
          <ArrowDown size={14} />
        </ToolButton>
        <ToolButton label="Duplicate" onClick={act.dup}>
          <Copy size={14} />
        </ToolButton>
        <ToolButton label="Delete" onClick={act.del}>
          <Trash2 size={14} />
        </ToolButton>
      </div>
    </div>
  );
}

function ToolButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="h-7 w-7 text-white hover:bg-white/20"
    >
      {children}
    </Button>
  );
}
