"use client";

import { Copy, Download, FilePlus2, Mail, MoreHorizontal, Pencil, Trash2, Upload } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { TemplateThumb } from "@/components/ui/template-thumb";
import {
  createBlank,
  createFromDefault,
  duplicateTemplate,
  importTemplate,
  store,
} from "@/lib/storage/templates";
import type { Template } from "@/lib/template/types";

// Bump this when the default doctor invitation is redrawn. On the next visit the old default
// saved in this browser is deleted and the new one is saved in its place.
const SEEDED_KEY = "manan-email-seeded-v10";
const DEFAULT_NAME = "Doctor invitation";

// One shared promise so React's double-invoked dev effect cannot seed twice.
let seeding: Promise<void> | undefined;
function seedOnce(): Promise<void> {
  return (seeding ??= (async () => {
    if (!localStorage.getItem(SEEDED_KEY)) {
      const old = (await store.list()).filter((t) => t.name === DEFAULT_NAME);
      await Promise.all(old.map((t) => store.remove(t.id)));
      await createFromDefault();
    }
    localStorage.setItem(SEEDED_KEY, "1");
  })());
}

export default function HomePage() {
  const router = useRouter();
  const [templates, setTemplates] = useState<Template[] | null>(null);
  const [toDelete, setToDelete] = useState<Template | null>(null);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const refresh = useCallback(async () => {
    const metas = await store.list();
    const full = await Promise.all(metas.map((m) => store.get(m.id)));
    setTemplates(full.filter((t): t is Template => !!t));
  }, []);

  useEffect(() => {
    (async () => {
      // First visit: seed the reference design so there is always a template to open.
      await seedOnce();
      await refresh();
    })();
  }, [refresh]);

  const open = (id: string) => router.push(`/editor/${id}`);

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <header className="mb-10 flex flex-wrap items-center gap-4">
        <Image src="/images/manan-logo.png" alt="Manan Wellness" width={72} height={32} priority />
        <div className="mr-auto">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">Email template studio</h1>
          <p className="text-sm text-body">Design on-brand emails and export HTML that works in every inbox.</p>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (!file) return;
            try {
              const t = await importTemplate(await file.text());
              open(t.id);
            } catch (err) {
              setError(err instanceof Error ? err.message : "Couldn't import that file.");
            }
          }}
        />
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => fileRef.current?.click()}>
            <Upload size={16} /> Import JSON
          </Button>
          <Button onClick={async () => open((await createBlank()).id)}>
            <FilePlus2 size={16} /> Blank email
          </Button>
          <Button variant="primary" onClick={async () => open((await createFromDefault()).id)}>
            <Mail size={16} /> New from doctor invitation
          </Button>
        </div>
      </header>

      {error && (
        <div role="alert" className="mb-6 rounded-xl bg-danger-light px-4 py-3 text-sm text-danger">
          {error}
        </div>
      )}

      {templates === null ? (
        <p className="text-sm text-meta">Loading your templates…</p>
      ) : templates.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-hairline bg-white p-12 text-center">
          <h2 className="text-lg font-semibold">No templates yet</h2>
          <p className="mt-1 text-sm text-body">Start from the doctor invitation or a blank email.</p>
        </div>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((t) => (
            <li key={t.id} className="group rounded-2xl border border-hairline bg-white p-3 transition-shadow hover:shadow-md">
              <button type="button" onClick={() => open(t.id)} className="block w-full text-left" aria-label={`Open ${t.name}`}>
                <TemplateThumb template={t} />
              </button>
              <div className="mt-3 flex items-start gap-2 px-1">
                <button type="button" onClick={() => open(t.id)} className="min-w-0 flex-1 text-left">
                  <div className="truncate text-sm font-semibold text-ink">{t.name}</div>
                  <div className="text-xs text-meta">Edited {new Date(t.updatedAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</div>
                </button>
                <CardMenu
                  onOpen={() => open(t.id)}
                  onDuplicate={async () => {
                    await duplicateTemplate(t.id);
                    await refresh();
                  }}
                  onExport={() => {
                    const blob = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" });
                    const a = document.createElement("a");
                    a.href = URL.createObjectURL(blob);
                    a.download = `${t.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.json`;
                    a.click();
                    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
                  }}
                  onDelete={() => setToDelete(t)}
                />
              </div>
            </li>
          ))}
        </ul>
      )}

      {toDelete && (
        <Modal
          title="Delete this template?"
          onClose={() => setToDelete(null)}
          footer={
            <>
              <Button onClick={() => setToDelete(null)}>Cancel</Button>
              <Button
                variant="primary"
                className="bg-danger hover:bg-danger"
                onClick={async () => {
                  await store.remove(toDelete.id);
                  setToDelete(null);
                  await refresh();
                }}
              >
                <Trash2 size={16} /> Delete
              </Button>
            </>
          }
        >
          <p className="px-6 py-5 text-sm text-body">
            “{toDelete.name}” will be removed from this browser. This cannot be undone. Export it as JSON first if you might need it.
          </p>
        </Modal>
      )}
    </div>
  );
}

function CardMenu({
  onOpen,
  onDuplicate,
  onExport,
  onDelete,
}: {
  onOpen: () => void;
  onDuplicate: () => void;
  onExport: () => void;
  onDelete: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);
  const item = "flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-surface-hover";
  return (
    <div className="relative" ref={ref}>
      <Button variant="ghost" size="icon" aria-label="Template actions" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <MoreHorizontal size={18} />
      </Button>
      {open && (
        <div role="menu" className="absolute right-0 z-20 mt-1 w-48 overflow-hidden rounded-xl border border-hairline bg-white py-1 shadow-lg">
          <button role="menuitem" className={item} onClick={onOpen}>
            <Pencil size={14} /> Edit
          </button>
          <button role="menuitem" className={item} onClick={() => { setOpen(false); onDuplicate(); }}>
            <Copy size={14} /> Duplicate
          </button>
          <button role="menuitem" className={item} onClick={() => { setOpen(false); onExport(); }}>
            <Download size={14} /> Export JSON
          </button>
          <button role="menuitem" className={`${item} text-danger`} onClick={() => { setOpen(false); onDelete(); }}>
            <Trash2 size={14} /> Delete
          </button>
        </div>
      )}
    </div>
  );
}
