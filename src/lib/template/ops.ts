import { newId } from "./ids";
import type { Block, Section, Selection, Template } from "./types";

export interface BlockLocation {
  section: Section;
  sectionIndex: number;
  cellIndex: number;
  blockIndex: number;
  block: Block;
}

export function findBlock(t: Template, id: string): BlockLocation | null {
  for (let sectionIndex = 0; sectionIndex < t.sections.length; sectionIndex++) {
    const section = t.sections[sectionIndex];
    for (let cellIndex = 0; cellIndex < section.cells.length; cellIndex++) {
      const blockIndex = section.cells[cellIndex].findIndex((b) => b.id === id);
      if (blockIndex >= 0) {
        return { section, sectionIndex, cellIndex, blockIndex, block: section.cells[cellIndex][blockIndex] };
      }
    }
  }
  return null;
}

export function findSection(t: Template, id: string): { section: Section; index: number } | null {
  const index = t.sections.findIndex((s) => s.id === id);
  return index >= 0 ? { section: t.sections[index], index } : null;
}

/** The section that owns the current selection. */
export function selectionSection(t: Template, sel: Selection): Section | null {
  if (!sel) return null;
  if (sel.kind === "section") return findSection(t, sel.id)?.section ?? null;
  return findBlock(t, sel.id)?.section ?? null;
}

/** Deep copy with fresh ids, for duplicate. */
export function cloneBlock(b: Block): Block {
  return { ...structuredClone(b), id: newId("blk") } as Block;
}

export function cloneSection(s: Section): Section {
  return {
    ...structuredClone(s),
    id: newId("sec"),
    cells: s.cells.map((cell) => cell.map(cloneBlock)),
  };
}

export function move<T>(arr: T[], from: number, to: number): void {
  if (from === to || from < 0 || to < 0 || from >= arr.length || to >= arr.length) return;
  const [item] = arr.splice(from, 1);
  arr.splice(to, 0, item);
}

/** Change the column count, merging or adding cells so no block is lost. */
export function setColumns(section: Section, columns: 1 | 2 | 3): void {
  if (columns === section.columns) return;
  if (columns < section.cells.length) {
    const extra = section.cells.splice(columns).flat();
    section.cells[columns - 1].push(...extra);
  } else {
    while (section.cells.length < columns) section.cells.push([]);
  }
  section.columns = columns;
  section.widths = undefined;
}

export function sectionWidths(section: Section): number[] {
  const n = section.cells.length;
  if (section.widths && section.widths.length === n) return section.widths;
  return Array.from({ length: n }, () => 100 / n);
}
