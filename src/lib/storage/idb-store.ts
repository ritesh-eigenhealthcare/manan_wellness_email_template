import { createStore, del, entries, get, set, type UseStore } from "idb-keyval";
import { DEFAULT_IMAGE_BASE_URL } from "@/lib/template/doctor-invitation";
import { newId } from "@/lib/template/ids";
import type { Template, TemplateMeta } from "@/lib/template/types";
import type { TemplateStore } from "./template-store";

let templates: UseStore | undefined;
let assets: UseStore | undefined;

// Created on first use so nothing touches IndexedDB during server rendering.
const tpl = () => (templates ??= createStore("manan-email-db", "templates"));
const ast = () => (assets ??= createStore("manan-email-assets", "assets"));

/** Templates saved before the base URL existed have none, so their images would not load in a sent email. */
function withImageBase(t: Template | undefined): Template | undefined {
  if (t && !t.settings.imageBaseUrl?.trim()) t.settings.imageBaseUrl = DEFAULT_IMAGE_BASE_URL;
  return t;
}

export const idbStore: TemplateStore = {
  async list() {
    const all = await entries<string, Template>(tpl());
    return all
      .map(([, t]): TemplateMeta => ({
        id: t.id,
        name: t.name,
        createdAt: t.createdAt,
        updatedAt: t.updatedAt,
      }))
      .sort((a, b) => b.updatedAt - a.updatedAt);
  },
  get: async (id) => withImageBase(await get<Template>(id, tpl())),
  save: (t) => set(t.id, t, tpl()),
  remove: (id) => del(id, tpl()),
  async putAsset(file) {
    const id = newId("img");
    await set(id, file, ast());
    return id;
  },
  getAsset: (id) => get<Blob>(id, ast()),
};
