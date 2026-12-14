import { create } from "zustand";
import { produce } from "immer";
import {
  cloneBlock,
  cloneSection,
  findBlock,
  findSection,
  move,
  setColumns,
} from "@/lib/template/ops";
import type { Block, Section, Selection, Template } from "@/lib/template/types";

const HISTORY_LIMIT = 100;
const COALESCE_MS = 1000;

export type Device = "desktop" | "mobile";
export type SaveStatus = "idle" | "dirty" | "saving" | "saved" | "error";

interface EditorState {
  template: Template | null;
  selection: Selection;
  device: Device;
  past: Template[];
  future: Template[];
  saveStatus: SaveStatus;
  coalesce: { key: string; at: number } | null;

  load: (t: Template) => void;
  select: (s: Selection) => void;
  setDevice: (d: Device) => void;
  setSaveStatus: (s: SaveStatus) => void;
  apply: (fn: (draft: Template) => void, coalesceKey?: string) => void;
  undo: () => void;
  redo: () => void;

  updateBlock: (id: string, fn: (b: Block) => void, coalesceKey?: string) => void;
  updateSection: (id: string, fn: (s: Section) => void, coalesceKey?: string) => void;
  setSectionColumns: (id: string, columns: 1 | 2 | 3) => void;
  addSection: (section: Section, afterId?: string | null) => void;
  moveSection: (id: string, dir: -1 | 1) => void;
  reorderSection: (from: number, to: number) => void;
  duplicateSection: (id: string) => void;
  deleteSection: (id: string) => void;
  addBlock: (block: Block, target: { sectionId: string; cell: number; afterBlockId?: string }) => void;
  moveBlock: (id: string, dir: -1 | 1) => void;
  duplicateBlock: (id: string) => void;
  deleteBlock: (id: string) => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  template: null,
  selection: null,
  device: "desktop",
  past: [],
  future: [],
  saveStatus: "idle",
  coalesce: null,

  load: (t) =>
    set({ template: t, selection: null, past: [], future: [], saveStatus: "saved", coalesce: null }),
  select: (selection) => set({ selection }),
  setDevice: (device) => set({ device }),
  setSaveStatus: (saveStatus) => set({ saveStatus }),

  apply: (fn, coalesceKey) => {
    const { template, past, coalesce } = get();
    if (!template) return;
    const next = produce(template, (draft) => {
      fn(draft);
      draft.updatedAt = Date.now();
    });
    if (next === template) return;
    const now = Date.now();
    const merge = !!coalesceKey && coalesce?.key === coalesceKey && now - coalesce.at < COALESCE_MS;
    set({
      template: next,
      past: merge ? past : [...past, template].slice(-HISTORY_LIMIT),
      future: [],
      saveStatus: "dirty",
      coalesce: coalesceKey ? { key: coalesceKey, at: now } : null,
    });
  },

  undo: () => {
    const { template, past, future } = get();
    if (!template || past.length === 0) return;
    const prev = past[past.length - 1];
    set({
      template: prev,
      past: past.slice(0, -1),
      future: [template, ...future].slice(0, HISTORY_LIMIT),
      saveStatus: "dirty",
      coalesce: null,
    });
    fixSelection();
  },

  redo: () => {
    const { template, past, future } = get();
    if (!template || future.length === 0) return;
    const [next, ...rest] = future;
    set({
      template: next,
      past: [...past, template].slice(-HISTORY_LIMIT),
      future: rest,
      saveStatus: "dirty",
      coalesce: null,
    });
    fixSelection();
  },

  updateBlock: (id, fn, key) =>
    get().apply((d) => {
      const loc = findBlock(d, id);
      if (loc) fn(loc.block);
    }, key),

  updateSection: (id, fn, key) =>
    get().apply((d) => {
      const loc = findSection(d, id);
      if (loc) fn(loc.section);
    }, key),

  setSectionColumns: (id, columns) =>
    get().apply((d) => {
      const loc = findSection(d, id);
      if (loc) setColumns(loc.section, columns);
    }),

  addSection: (section, afterId) => {
    get().apply((d) => {
      const at = afterId ? findSection(d, afterId) : null;
      d.sections.splice(at ? at.index + 1 : d.sections.length, 0, section);
    });
    set({ selection: { kind: "section", id: section.id } });
  },

  moveSection: (id, dir) =>
    get().apply((d) => {
      const loc = findSection(d, id);
      if (loc) move(d.sections, loc.index, loc.index + dir);
    }),

  reorderSection: (from, to) => get().apply((d) => move(d.sections, from, to)),

  duplicateSection: (id) => {
    let newId = "";
    get().apply((d) => {
      const loc = findSection(d, id);
      if (!loc) return;
      const copy = cloneSection(loc.section);
      newId = copy.id;
      d.sections.splice(loc.index + 1, 0, copy);
    });
    if (newId) set({ selection: { kind: "section", id: newId } });
  },

  deleteSection: (id) => {
    get().apply((d) => {
      d.sections = d.sections.filter((s) => s.id !== id);
    });
    set({ selection: null });
  },

  addBlock: (block, { sectionId, cell, afterBlockId }) => {
    get().apply((d) => {
      const loc = findSection(d, sectionId);
      if (!loc) return;
      const cells = loc.section.cells;
      const target = cells[Math.min(cell, cells.length - 1)];
      const at = afterBlockId ? target.findIndex((b) => b.id === afterBlockId) : -1;
      target.splice(at >= 0 ? at + 1 : target.length, 0, block);
    });
    set({ selection: { kind: "block", id: block.id } });
  },

  moveBlock: (id, dir) =>
    get().apply((d) => {
      const loc = findBlock(d, id);
      if (loc) move(loc.section.cells[loc.cellIndex], loc.blockIndex, loc.blockIndex + dir);
    }),

  duplicateBlock: (id) => {
    let newId = "";
    get().apply((d) => {
      const loc = findBlock(d, id);
      if (!loc) return;
      const copy = cloneBlock(loc.block);
      newId = copy.id;
      loc.section.cells[loc.cellIndex].splice(loc.blockIndex + 1, 0, copy);
    });
    if (newId) set({ selection: { kind: "block", id: newId } });
  },

  deleteBlock: (id) => {
    get().apply((d) => {
      const loc = findBlock(d, id);
      if (loc) loc.section.cells[loc.cellIndex].splice(loc.blockIndex, 1);
    });
    set({ selection: null });
  },
}));

/** After undo/redo the selected item may no longer exist. */
function fixSelection() {
  const { template, selection } = useEditorStore.getState();
  if (!template || !selection) return;
  const exists =
    selection.kind === "section" ? !!findSection(template, selection.id) : !!findBlock(template, selection.id);
  if (!exists) useEditorStore.setState({ selection: null });
}
