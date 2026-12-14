import type { Template, TemplateMeta } from "@/lib/template/types";

/** Everything the editor needs from persistence. Swap the implementation to move off the browser. */
export interface TemplateStore {
  list(): Promise<TemplateMeta[]>;
  get(id: string): Promise<Template | undefined>;
  save(t: Template): Promise<void>;
  remove(id: string): Promise<void>;
  putAsset(file: Blob): Promise<string>;
  getAsset(id: string): Promise<Blob | undefined>;
}
