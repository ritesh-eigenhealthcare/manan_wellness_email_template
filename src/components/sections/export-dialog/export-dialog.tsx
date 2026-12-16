"use client";

import clsx from "clsx";
import { AlertTriangle, Check, Copy, Download, Mail, XCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Field, TextInput } from "@/components/ui/fields";
import { renderEmail } from "@/lib/email/render-email";
import { runChecks } from "@/lib/export/checks";
import { copyRendered, copyText, downloadHtml } from "@/lib/export/download";
import { useEditorStore } from "@/store/editor-store";

export function ExportDialog({ onClose }: { onClose: () => void }) {
  const template = useEditorStore((s) => s.template)!;
  const select = useEditorStore((s) => s.select);
  const apply = useEditorStore((s) => s.apply);
  const [copied, setCopied] = useState(false);
  const [copiedRich, setCopiedRich] = useState(false);
  const [tab, setTab] = useState<"preview" | "code">("preview");

  const html = useMemo(() => renderEmail(template, { mode: "export" }), [template]);
  const issues = useMemo(() => runChecks(template, html), [template, html]);
  const errors = issues.filter((i) => i.severity === "error");
  const kb = (new TextEncoder().encode(html).length / 1024).toFixed(1);

  const jump = (id?: string) => {
    if (!id) return;
    const isSection = template.sections.some((s) => s.id === id);
    select({ kind: isSection ? "section" : "block", id });
    onClose();
  };

  return (
    <Modal
      wide
      title="Export HTML"
      onClose={onClose}
      footer={
        <>
          <span className="mr-auto text-xs text-meta">{kb} KB · table layout · inline styles</span>
          <Button
            variant="secondary"
            title="Copies the designed email, not the code. Paste it into a Gmail compose window."
            onClick={async () => {
              await copyRendered(html);
              setCopiedRich(true);
              setTimeout(() => setCopiedRich(false), 2000);
            }}
          >
            {copiedRich ? <Check size={16} /> : <Mail size={16} />} {copiedRich ? "Copied" : "Copy for Gmail"}
          </Button>
          <Button
            variant="secondary"
            onClick={async () => {
              await copyText(html);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "Copied" : "Copy HTML"}
          </Button>
          <Button variant="primary" onClick={() => downloadHtml(html, template.name)}>
            <Download size={16} /> Download .html
          </Button>
        </>
      }
    >
      <div className="grid gap-0 md:grid-cols-[320px_1fr]">
        <div className="border-b border-hairline p-5 md:border-r md:border-b-0">
          <h3 className="mb-1 text-sm font-semibold text-ink">Before you send</h3>
          <p className="mb-3 text-xs text-meta">
            {issues.length === 0
              ? "All checks passed."
              : `${errors.length} to fix, ${issues.length - errors.length} to review. You can still export.`}
          </p>
          <ul className="space-y-2">
            {issues.map((i) => (
              <li key={i.id}>
                <button
                  type="button"
                  disabled={!i.targetId}
                  onClick={() => jump(i.targetId)}
                  className={clsx(
                    "flex w-full items-start gap-2 rounded-xl px-3 py-2 text-left text-xs leading-snug",
                    i.severity === "error" ? "bg-danger-light text-danger" : "bg-warn-light text-warn",
                    i.targetId && "hover:brightness-95",
                  )}
                >
                  {i.severity === "error" ? <XCircle size={14} className="mt-px shrink-0" /> : <AlertTriangle size={14} className="mt-px shrink-0" />}
                  <span>{i.message}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-snug text-meta">
            Images load from <b className="break-all">{template.settings.imageBaseUrl || "no address set"}</b>
          </p>
          {issues.some((i) => i.id === "local-images") && (
            <div className="mt-3">
              <Field
                label="Hosted image base URL"
                hint="Upload the files from public/images to this address (keep the icons folder), for example https://cdn.example.com/manan"
              >
                <TextInput
                  value={template.settings.imageBaseUrl}
                  placeholder="https://"
                  onChange={(v) => apply((d) => void (d.settings.imageBaseUrl = v.trim()), "settings:imageBaseUrl")}
                />
              </Field>
            </div>
          )}
          {issues.length === 0 && (
            <div className="flex items-center gap-2 rounded-xl bg-brand-light px-3 py-2 text-xs text-brand-darker">
              <Check size={14} /> Ready to paste into your email platform.
            </div>
          )}
          <p className="mt-4 text-xs leading-snug text-meta">
            Gmail cannot take HTML code in a message. Use <b>Copy for Gmail</b> and paste into the message, or send the downloaded .html from an email platform. Pasting loses the mobile layout and the web font.
          </p>
          <p className="mt-2 text-xs leading-snug text-meta">
            Always send a test to Gmail, Outlook and Apple Mail before a real send. Outlook desktop renders with Word, so spacing can differ slightly.
          </p>
        </div>
        <div className="flex min-w-0 flex-col">
          <div className="flex gap-1 border-b border-hairline p-2">
            {(["preview", "code"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                aria-pressed={tab === t}
                className={clsx(
                  "h-8 rounded-full px-4 text-sm font-medium",
                  tab === t ? "bg-brand text-white" : "text-body hover:bg-surface-hover",
                )}
              >
                {t === "preview" ? "Exported preview" : "HTML code"}
              </button>
            ))}
          </div>
          {tab === "preview" ? (
            <iframe title="Exported email preview" srcDoc={html} sandbox="" className="h-[60vh] w-full border-0 bg-surface-dark" />
          ) : (
            <textarea
              readOnly
              value={html}
              spellCheck={false}
              aria-label="Exported HTML"
              className="h-[60vh] w-full resize-none bg-ink p-4 font-mono text-xs leading-relaxed text-white"
              onFocus={(e) => e.currentTarget.select()}
            />
          )}
        </div>
      </div>
    </Modal>
  );
}
