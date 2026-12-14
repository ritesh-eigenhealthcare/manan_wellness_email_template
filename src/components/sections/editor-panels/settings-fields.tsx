"use client";

import { ColorField, Field, Group, Segmented, TextInput } from "@/components/ui/fields";
import { fontStacks, type FontKey } from "@/lib/design/tokens";
import type { Template, TemplateSettings } from "@/lib/template/types";
import { useEditorStore } from "@/store/editor-store";

export function SettingsFields({ template }: { template: Template }) {
  const apply = useEditorStore((s) => s.apply);
  const s = template.settings;
  const set = <K extends keyof TemplateSettings>(key: K, v: TemplateSettings[K]) =>
    apply((d) => void (d.settings[key] = v), `settings:${key}`);

  return (
    <>
      <div className="border-b border-hairline px-4 py-4">
        <h2 className="text-base font-semibold text-ink">Template settings</h2>
        <p className="mt-1 text-xs text-meta">Click anything on the canvas to edit it.</p>
      </div>
      <Group title="Email">
        <Field label="Template name">
          <TextInput value={template.name} onChange={(v) => apply((d) => void (d.name = v), "tpl-name")} />
        </Field>
        <Field label="Preheader" hint="The preview line shown next to the subject in the inbox. 40–90 characters works best.">
          <TextInput multiline value={s.preheader} onChange={(v) => set("preheader", v)} />
        </Field>
        <Field label="Document title" hint="Used as the HTML title. Many platforms use it as the subject.">
          <TextInput value={s.title} onChange={(v) => set("title", v)} />
        </Field>
        <Field label="Language code">
          <TextInput value={s.lang} onChange={(v) => set("lang", v)} placeholder="en" />
        </Field>
      </Group>
      <Group title="Images">
        <Field
          label="Hosted image base URL"
          hint="Email clients can't load local files. Upload the files in public/images to this address, and the export will point at it. Example: https://cdn.example.com"
        >
          <TextInput value={s.imageBaseUrl} onChange={(v) => set("imageBaseUrl", v.trim())} placeholder="https://" />
        </Field>
      </Group>
      <Group title="Look">
        <Field label="Font">
          <Segmented<FontKey>
            value={s.font}
            onChange={(v) => set("font", v)}
            options={(Object.keys(fontStacks) as FontKey[]).map((k) => ({ value: k, label: fontStacks[k].label.split(" ")[0] }))}
          />
        </Field>
        <Field label="Page background">
          <ColorField value={s.pageBg} onChange={(v) => set("pageBg", v)} />
        </Field>
      </Group>
    </>
  );
}
