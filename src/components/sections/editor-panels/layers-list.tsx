"use client";

import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import clsx from "clsx";
import { GripVertical } from "lucide-react";
import { BLOCK_NAMES, describeBlock } from "@/lib/template/describe";
import { findBlock } from "@/lib/template/ops";
import type { Section } from "@/lib/template/types";
import { useEditorStore } from "@/store/editor-store";

export function LayersList() {
  const template = useEditorStore((s) => s.template);
  const selection = useEditorStore((s) => s.selection);
  const select = useEditorStore((s) => s.select);
  const reorder = useEditorStore((s) => s.reorderSection);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  if (!template) return null;

  const activeSectionId =
    selection?.kind === "section"
      ? selection.id
      : selection
        ? findBlock(template, selection.id)?.section.id
        : undefined;

  const onDragEnd = (e: DragEndEvent) => {
    if (!e.over || e.active.id === e.over.id) return;
    const from = template.sections.findIndex((s) => s.id === e.active.id);
    const to = template.sections.findIndex((s) => s.id === e.over!.id);
    if (from >= 0 && to >= 0) reorder(from, to);
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
      <SortableContext items={template.sections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
        <ul className="space-y-1 p-2">
          {template.sections.map((s) => (
            <SectionRow
              key={s.id}
              section={s}
              open={s.id === activeSectionId}
              selectedId={selection?.id}
              onSelect={select}
            />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
}

function SectionRow({
  section,
  open,
  selectedId,
  onSelect,
}: {
  section: Section;
  open: boolean;
  selectedId?: string;
  onSelect: (s: { kind: "section" | "block"; id: string }) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: section.id,
  });
  const selected = selectedId === section.id;
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={clsx("rounded-lg", isDragging && "relative z-10 bg-white shadow-lg")}
    >
      <div
        className={clsx(
          "flex items-center gap-1 rounded-lg pr-2",
          selected ? "bg-brand-light" : "hover:bg-surface-hover",
        )}
      >
        <button
          type="button"
          aria-label={`Drag ${section.name}`}
          className="flex h-8 w-6 shrink-0 cursor-grab items-center justify-center text-meta active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <GripVertical size={14} />
        </button>
        <button
          type="button"
          onClick={() => onSelect({ kind: "section", id: section.id })}
          className={clsx("min-w-0 flex-1 truncate py-1.5 text-left text-sm", selected ? "font-semibold text-brand-darker" : "font-medium text-ink")}
        >
          {section.name}
        </button>
        <span className="text-[11px] text-meta">{section.cells.flat().length}</span>
      </div>
      {open && (
        <ul className="mt-0.5 mb-1 ml-7 space-y-0.5 border-l border-hairline pl-2">
          {section.cells.map((cell, ci) =>
            cell.map((b) => (
              <li key={b.id}>
                <button
                  type="button"
                  onClick={() => onSelect({ kind: "block", id: b.id })}
                  className={clsx(
                    "flex w-full items-baseline gap-2 rounded-md px-2 py-1 text-left text-xs",
                    selectedId === b.id ? "bg-brand-light text-brand-darker" : "text-body hover:bg-surface-hover",
                  )}
                >
                  <span className="shrink-0 font-medium text-ink">
                    {section.cells.length > 1 ? `${ci + 1} · ` : ""}
                    {BLOCK_NAMES[b.type]}
                  </span>
                  <span className="truncate">{describeBlock(b)}</span>
                </button>
              </li>
            )),
          )}
        </ul>
      )}
    </li>
  );
}
