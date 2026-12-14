"use client";

import { Plus } from "lucide-react";
import { blockPresets, sectionPresets } from "@/lib/template/factories";
import { findBlock, selectionSection } from "@/lib/template/ops";
import { useEditorStore } from "@/store/editor-store";

export function AddMenu() {
  const template = useEditorStore((s) => s.template);
  const selection = useEditorStore((s) => s.selection);
  const addSection = useEditorStore((s) => s.addSection);
  const addBlock = useEditorStore((s) => s.addBlock);
  if (!template) return null;

  const current = selectionSection(template, selection);
  const loc = selection?.kind === "block" ? findBlock(template, selection.id) : null;

  return (
    <div className="space-y-5 p-4">
      <div>
        <h3 className="mb-2 text-xs font-semibold text-body">Sections</h3>
        <p className="mb-2 text-xs text-meta">
          {current ? `Added after “${current.name}”.` : "Added at the end of the email."}
        </p>
        <ul className="space-y-1.5">
          {sectionPresets.map((p) => (
            <li key={p.label}>
              <button
                type="button"
                onClick={() => addSection(p.make(), current?.id)}
                className="group flex w-full items-center gap-3 rounded-xl border border-hairline bg-white px-3 py-2.5 text-left hover:border-brand hover:bg-brand-light"
              >
                <Plus size={16} className="shrink-0 text-brand" />
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-ink">{p.label}</span>
                  <span className="block truncate text-xs text-meta">{p.description}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="mb-2 text-xs font-semibold text-body">Blocks</h3>
        <p className="mb-2 text-xs text-meta">
          {current
            ? loc
              ? "Added below the selected block."
              : `Added to the end of “${current.name}”.`
            : "Select a section or block on the canvas first."}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {blockPresets.map((p) => (
            <button
              key={p.type}
              type="button"
              disabled={!current}
              onClick={() =>
                current &&
                addBlock(p.make(), {
                  sectionId: current.id,
                  cell: loc ? loc.cellIndex : 0,
                  afterBlockId: loc?.block.id,
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-full border border-hairline bg-white px-3 text-xs font-medium text-ink hover:border-brand hover:bg-brand-light disabled:cursor-not-allowed disabled:text-meta disabled:hover:border-hairline disabled:hover:bg-white"
            >
              <Plus size={12} />
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
