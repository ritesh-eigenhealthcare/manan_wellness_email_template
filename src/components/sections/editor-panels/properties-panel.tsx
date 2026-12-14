"use client";

import { findBlock, findSection } from "@/lib/template/ops";
import { useEditorStore } from "@/store/editor-store";
import { BlockFields } from "./block-fields";
import { SectionFields } from "./section-fields";
import { SettingsFields } from "./settings-fields";

export function PropertiesPanel() {
  const template = useEditorStore((s) => s.template);
  const selection = useEditorStore((s) => s.selection);
  if (!template) return null;

  let body: React.ReactNode;
  if (selection?.kind === "block") {
    const loc = findBlock(template, selection.id);
    body = loc ? <BlockFields key={loc.block.id} block={loc.block} /> : null;
  } else if (selection?.kind === "section") {
    const loc = findSection(template, selection.id);
    body = loc ? <SectionFields key={loc.section.id} section={loc.section} /> : null;
  } else {
    body = <SettingsFields template={template} />;
  }

  return (
    <aside className="scroll-thin h-full w-80 shrink-0 overflow-y-auto border-l border-hairline bg-white">
      {body}
    </aside>
  );
}
