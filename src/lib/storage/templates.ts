import { createBlankTemplate, createDoctorInvitation } from "@/lib/template/doctor-invitation";
import { newId } from "@/lib/template/ids";
import type { Template } from "@/lib/template/types";
import { idbStore } from "./idb-store";

export const store = idbStore;

export async function createFromDefault(): Promise<Template> {
  const t = createDoctorInvitation();
  await store.save(t);
  return t;
}

export async function createBlank(): Promise<Template> {
  const t = createBlankTemplate();
  await store.save(t);
  return t;
}

/** New template from an existing one (deep copy, new ids on the template only). */
export async function duplicateTemplate(id: string): Promise<Template | undefined> {
  const src = await store.get(id);
  if (!src) return undefined;
  const now = Date.now();
  const copy: Template = {
    ...structuredClone(src),
    id: newId("tpl"),
    name: `${src.name} copy`,
    createdAt: now,
    updatedAt: now,
  };
  await store.save(copy);
  return copy;
}

export async function importTemplate(json: string): Promise<Template> {
  const parsed = JSON.parse(json) as Partial<Template>;
  if (!parsed || !Array.isArray(parsed.sections) || !parsed.settings) {
    throw new Error("This file is not a Manan email template.");
  }
  const now = Date.now();
  const t: Template = {
    ...(parsed as Template),
    id: newId("tpl"),
    name: parsed.name ? `${parsed.name} (imported)` : "Imported template",
    createdAt: now,
    updatedAt: now,
  };
  await store.save(t);
  return t;
}
