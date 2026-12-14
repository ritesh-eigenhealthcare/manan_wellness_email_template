"use client";

import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ColorField, Field, Group, NumberInput, Segmented, TextInput } from "@/components/ui/fields";
import type { Section } from "@/lib/template/types";
import { useEditorStore } from "@/store/editor-store";

export function SectionFields({ section }: { section: Section }) {
  const update = useEditorStore((s) => s.updateSection);
  const setColumns = useEditorStore((s) => s.setSectionColumns);
  const dup = useEditorStore((s) => s.duplicateSection);
  const del = useEditorStore((s) => s.deleteSection);
  const style = (key: keyof Section["style"], v: string | number | undefined) =>
    update(
      section.id,
      (s) => {
        (s.style as unknown as Record<string, unknown>)[key] = v;
      },
      `sec-style:${key}`,
    );

  return (
    <>
      <Group title="Section">
        <Field label="Name" hint="Only shown in the Layers list.">
          <TextInput
            value={section.name}
            onChange={(v) => update(section.id, (s) => void (s.name = v), "sec-name")}
          />
        </Field>
        <Field label="Columns" hint="Columns sit side by side on desktop and stack on mobile.">
          <Segmented
            value={section.columns}
            onChange={(v) => setColumns(section.id, v as 1 | 2 | 3)}
            options={[
              { value: 1, label: "1" },
              { value: 2, label: "2" },
              { value: 3, label: "3" },
            ]}
          />
        </Field>
        {section.columns > 1 && (
          <Field label="Space between columns">
            <NumberInput value={section.style.gap ?? 16} min={0} max={64} onChange={(v) => style("gap", v)} />
          </Field>
        )}
        {section.columns > 1 && (
          <Field label="Vertical alignment">
            <Segmented
              value={section.style.valign}
              onChange={(v) => style("valign", v)}
              options={[
                { value: "top", label: "Top" },
                { value: "middle", label: "Middle" },
              ]}
            />
          </Field>
        )}
      </Group>
      <Group title="Background">
        <ColorField value={section.style.bg} onChange={(v) => style("bg", v)} />
      </Group>
      <Group title="Spacing">
        <Field label="Space above">
          <NumberInput value={section.style.padTop} min={0} max={96} onChange={(v) => style("padTop", v)} />
        </Field>
        <Field label="Space below">
          <NumberInput value={section.style.padBottom} min={0} max={96} onChange={(v) => style("padBottom", v)} />
        </Field>
        <Field label="Space at the sides" hint="On mobile this becomes 24px.">
          <NumberInput value={section.style.padX} min={0} max={80} onChange={(v) => style("padX", v)} />
        </Field>
      </Group>
      <Group title="Rounded corners">
        <Field label="Top corners" hint="Not shown in Outlook for Windows, which keeps square corners.">
          <NumberInput value={section.style.radiusTop ?? 0} min={0} max={48} onChange={(v) => style("radiusTop", v || undefined)} />
        </Field>
        <Field label="Bottom corners">
          <NumberInput value={section.style.radiusBottom ?? 0} min={0} max={48} onChange={(v) => style("radiusBottom", v || undefined)} />
        </Field>
      </Group>
      <div className="flex gap-2 px-4 py-4">
        <Button size="sm" onClick={() => dup(section.id)}>
          Duplicate
        </Button>
        <Button size="sm" variant="danger" onClick={() => del(section.id)}>
          <Trash2 size={14} /> Delete
        </Button>
      </div>
    </>
  );
}
