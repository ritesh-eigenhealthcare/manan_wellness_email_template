"use client";

import { Bold, Italic, Link2, Plus, Trash2, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  AlignControl,
  ColorField,
  Field,
  Group,
  NumberInput,
  Segmented,
  TextInput,
  Toggle,
} from "@/components/ui/fields";
import { role, type } from "@/lib/design/tokens";
import { resolveImageUrl } from "@/lib/email/resolve-image-url";
import { saveUpload } from "@/lib/storage/asset-urls";
import type { Block, BlockStyle } from "@/lib/template/types";
import { canvasDoc } from "@/components/sections/editor-canvas/canvas";
import { useEditorStore } from "@/store/editor-store";

type Patch = (fn: (b: Block) => void, key?: string) => void;

function useBlockPatch(id: string): Patch {
  const update = useEditorStore((s) => s.updateBlock);
  return (fn, key) => update(id, fn, key);
}

function setStyle(patch: Patch, key: keyof BlockStyle, value: BlockStyle[keyof BlockStyle]) {
  patch(
    (b) => {
      (b.style as Record<string, unknown>)[key] = value;
    },
    `style:${key}`,
  );
}

function SpacingFields({ block, patch }: { block: Block; patch: Patch }) {
  return (
    <Group title="Spacing">
      <Field label="Space above">
        <NumberInput value={block.style.padTop ?? 0} min={0} max={96} onChange={(v) => setStyle(patch, "padTop", v)} />
      </Field>
      <Field label="Space below">
        <NumberInput value={block.style.padBottom ?? 0} min={0} max={96} onChange={(v) => setStyle(patch, "padBottom", v)} />
      </Field>
    </Group>
  );
}

function TypeFields({
  block,
  patch,
  defaults,
  showWeight = true,
}: {
  block: Block;
  patch: Patch;
  defaults: { size: number; weight: number; color: string };
  showWeight?: boolean;
}) {
  const st = block.style;
  return (
    <Group title="Type">
      <Field label="Colour">
        <ColorField
          value={st.color ?? defaults.color}
          onChange={(v) => setStyle(patch, "color", v)}
          onReset={st.color ? () => setStyle(patch, "color", undefined) : undefined}
        />
      </Field>
      <Field label="Size">
        <NumberInput value={st.size ?? defaults.size} min={10} max={56} onChange={(v) => setStyle(patch, "size", v)} />
      </Field>
      {showWeight && (
        <Field label="Weight">
          <Segmented
            value={st.weight ?? defaults.weight}
            onChange={(v) => setStyle(patch, "weight", v)}
            options={[
              { value: 400, label: "Regular" },
              { value: 500, label: "Medium" },
              { value: 600, label: "Semibold" },
            ]}
          />
        </Field>
      )}
      <Field label="Alignment">
        <AlignControl value={st.align ?? "left"} onChange={(v) => setStyle(patch, "align", v)} />
      </Field>
    </Group>
  );
}

function formatSelection(command: string, value?: string) {
  const doc = canvasDoc.current;
  if (!doc) return;
  doc.execCommand(command, false, value);
}

export function BlockFields({ block }: { block: Block }) {
  const patch = useBlockPatch(block.id);
  const del = useEditorStore((s) => s.deleteBlock);
  const dup = useEditorStore((s) => s.duplicateBlock);
  const [linkUrl, setLinkUrl] = useState("https://");
  const fileRef = useRef<HTMLInputElement>(null);
  const baseUrl = useEditorStore((s) => s.template?.settings.imageBaseUrl ?? "");

  const set = <K extends string>(key: K, value: unknown, coalesce = false) =>
    patch(
      (b) => {
        (b as unknown as Record<string, unknown>)[key] = value;
      },
      coalesce ? `field:${key}` : undefined,
    );

  return (
    <>
      {block.type === "heading" && (
        <>
          <Group title="Heading">
            <p className="text-xs text-meta">Click the heading on the canvas to edit the words.</p>
            <Field label="Level">
              <Segmented
                value={block.level}
                onChange={(v) => set("level", v)}
                options={[
                  { value: 1, label: "H1" },
                  { value: 2, label: "H2" },
                  { value: 3, label: "H3" },
                ]}
              />
            </Field>
          </Group>
          <TypeFields
            block={block}
            patch={patch}
            defaults={{
              size: (block.level === 1 ? type.h1 : block.level === 2 ? type.h2 : type.h3).size,
              weight: 600,
              color: type.h1.color,
            }}
          />
        </>
      )}

      {block.type === "text" && (
        <>
          <Group title="Text">
            <p className="text-xs text-meta">
              Click the text on the canvas to edit it. Select words, then format them here.
            </p>
            <div className="flex gap-1.5">
              <Button size="icon" aria-label="Bold" title="Bold" onClick={() => formatSelection("bold")}>
                <Bold size={14} />
              </Button>
              <Button size="icon" aria-label="Italic" title="Italic" onClick={() => formatSelection("italic")}>
                <Italic size={14} />
              </Button>
            </div>
            <Field label="Link the selected words">
              <div className="flex gap-2">
                <div className="min-w-0 flex-1">
                  <TextInput value={linkUrl} onChange={setLinkUrl} placeholder="https://" />
                </div>
                <Button
                  size="sm"
                  onClick={() => linkUrl.trim() && formatSelection("createLink", linkUrl.trim())}
                  aria-label="Apply link"
                >
                  <Link2 size={14} /> Link
                </Button>
              </div>
            </Field>
            <Button size="sm" variant="ghost" onClick={() => formatSelection("unlink")}>
              Remove link from selection
            </Button>
            <Toggle
              label="Small capitals label (upper case, spaced)"
              checked={!!block.style.uppercase}
              onChange={(v) => {
                setStyle(patch, "uppercase", v || undefined);
                setStyle(patch, "letterSpacing", v ? 0.08 : undefined);
              }}
            />
          </Group>
          <TypeFields block={block} patch={patch} defaults={{ size: type.body.size, weight: 400, color: type.body.color }} />
        </>
      )}

      {block.type === "button" && (
        <Group title="Button">
          <Field label="Label">
            <TextInput value={block.label} onChange={(v) => set("label", v, true)} />
          </Field>
          <Field label="Link" hint="Where the button goes. Use a full https:// address.">
            <TextInput value={block.href} onChange={(v) => set("href", v, true)} placeholder="https://" />
          </Field>
          <Field label="Style">
            <Segmented
              value={block.variant}
              onChange={(v) => set("variant", v)}
              options={[
                { value: "primary", label: "Primary" },
                { value: "secondary", label: "Secondary" },
              ]}
            />
          </Field>
          <Field label="Button colour">
            <ColorField value={block.accent ?? role.buttonBg} onChange={(v) => set("accent", v)} />
          </Field>
          <Toggle label="Arrow after label" checked={block.arrow} onChange={(v) => set("arrow", v)} />
          <Toggle label="Fill the column width" checked={block.fullWidth} onChange={(v) => set("fullWidth", v)} />
          {!block.fullWidth && (
            <Field label="Alignment">
              <AlignControl value={block.style.align ?? "left"} onChange={(v) => setStyle(patch, "align", v)} />
            </Field>
          )}
        </Group>
      )}

      {block.type === "image" && (
        <Group title="Image">
          <Field label="Image">
            <div className="space-y-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={block.src.startsWith("idb:") ? undefined : block.src}
                alt=""
                className="max-h-24 rounded-lg border border-hairline bg-surface object-contain"
                hidden={block.src.startsWith("idb:")}
              />
              <input
                ref={fileRef}
                type="file"
                accept="image/png,image/jpeg,image/gif,image/webp"
                hidden
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (!file) return;
                  const src = await saveUpload(file);
                  patch((b) => {
                    if (b.type === "image") {
                      b.src = src;
                      b.publicUrl = "";
                      if (!b.alt) b.alt = file.name.replace(/\.[^.]+$/, "");
                    }
                  });
                }}
              />
              <Button size="sm" onClick={() => fileRef.current?.click()}>
                <Upload size={14} /> Replace image
              </Button>
            </div>
          </Field>
          <Field label="Image address" hint="A hosted https:// image, or a local asset path.">
            <TextInput value={block.src.startsWith("idb:") ? "" : block.src} placeholder={block.src.startsWith("idb:") ? "Uploaded image" : "https://"} commitOnBlur onChange={(v) => v.trim() && set("src", v.trim())} />
          </Field>
          <Field
            label="Public URL for the email"
            hint={
              resolveImageUrl(block.src, block.publicUrl, baseUrl).public
                ? "Ready: this image will load in email clients."
                : "Required. Email clients can't load uploaded or local files. Host the image and paste its https:// address."
            }
          >
            <TextInput value={block.publicUrl ?? ""} onChange={(v) => set("publicUrl", v.trim(), true)} placeholder="https://cdn.example.com/image.png" />
          </Field>
          <Field label="Alt text" hint="Describe the image for screen readers and when images are blocked. Leave empty for decorative icons.">
            <TextInput value={block.alt} onChange={(v) => set("alt", v, true)} />
          </Field>
          <Field label="Width">
            <NumberInput value={block.width} min={16} max={600} onChange={(v) => set("width", v, true)} />
          </Field>
          <Field label="Corner radius">
            <NumberInput value={block.radius} min={0} max={48} onChange={(v) => set("radius", v, true)} />
          </Field>
          <Field label="Alignment">
            <AlignControl value={block.style.align ?? "left"} onChange={(v) => setStyle(patch, "align", v)} />
          </Field>
          <Field label="Link (optional)">
            <TextInput value={block.href ?? ""} onChange={(v) => set("href", v.trim(), true)} placeholder="https://" />
          </Field>
        </Group>
      )}

      {block.type === "brand" && (
        <Group title="Logo and name">
          <p className="text-xs text-meta">Click the name on the canvas to edit it.</p>
          <Field label="Logo image address" hint="A hosted https:// image, or a local asset path.">
            <TextInput value={block.src} commitOnBlur onChange={(v) => v.trim() && set("src", v.trim())} />
          </Field>
          <Field label="Logo width">
            <NumberInput value={block.markWidth} min={16} max={120} onChange={(v) => set("markWidth", v, true)} />
          </Field>
          <Field label="Alignment">
            <AlignControl value={block.style.align ?? "center"} onChange={(v) => setStyle(patch, "align", v)} />
          </Field>
        </Group>
      )}

      {block.type === "iconbadge" && (
        <Group title="Icon in circle">
          <Field label="Icon address" hint="A hosted https:// image, or a local asset path such as /images/icons/mic.png.">
            <TextInput value={block.src} commitOnBlur onChange={(v) => v.trim() && set("src", v.trim())} />
          </Field>
          <Field label="Circle colour">
            <ColorField value={block.bg} onChange={(v) => set("bg", v)} />
          </Field>
          <Field label="Circle size">
            <NumberInput value={block.size} min={32} max={96} onChange={(v) => set("size", v, true)} />
          </Field>
          <Field label="Icon size">
            <NumberInput value={block.iconSize} min={12} max={64} onChange={(v) => set("iconSize", v, true)} />
          </Field>
          <Field label="Alignment">
            <AlignControl value={block.style.align ?? "left"} onChange={(v) => setStyle(patch, "align", v)} />
          </Field>
        </Group>
      )}

      {block.type === "step" && (
        <Group title="Step number">
          <Field label="Number">
            <TextInput value={block.n} onChange={(v) => set("n", v.slice(0, 2), true)} />
          </Field>
          <Field label="Circle colour">
            <ColorField value={block.bg} onChange={(v) => set("bg", v)} />
          </Field>
          <Field label="Circle size">
            <NumberInput value={block.size} min={24} max={72} onChange={(v) => set("size", v, true)} />
          </Field>
        </Group>
      )}

      {block.type === "divider" && (
        <Group title="Divider">
          <Field label="Line colour">
            <ColorField value={block.style.color ?? "#EBEEF2"} onChange={(v) => setStyle(patch, "color", v)} />
          </Field>
        </Group>
      )}

      {block.type === "spacer" && (
        <Group title="Spacer">
          <Field label="Height">
            <NumberInput value={block.height} min={4} max={160} onChange={(v) => set("height", v, true)} />
          </Field>
        </Group>
      )}

      {block.type === "linkrow" && (
        <>
          <Group title="Links">
            {block.links.map((l, i) => (
              <div key={i} className="space-y-2 rounded-xl border border-hairline p-3">
                <div className="flex items-center gap-2">
                  <div className="min-w-0 flex-1">
                    <TextInput
                      value={l.label}
                      onChange={(v) =>
                        patch((b) => {
                          if (b.type === "linkrow") b.links[i].label = v;
                        }, `link:${i}:label`)
                      }
                      placeholder="Label"
                    />
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label="Remove link"
                    onClick={() =>
                      patch((b) => {
                        if (b.type === "linkrow") b.links.splice(i, 1);
                      })
                    }
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
                <TextInput
                  value={l.href}
                  onChange={(v) =>
                    patch((b) => {
                      if (b.type === "linkrow") b.links[i].href = v;
                    }, `link:${i}:href`)
                  }
                  placeholder="https://"
                />
              </div>
            ))}
            <Button
              size="sm"
              onClick={() =>
                patch((b) => {
                  if (b.type === "linkrow") b.links.push({ label: "New link", href: "#" });
                })
              }
            >
              <Plus size={14} /> Add link
            </Button>
          </Group>
          <TypeFields block={block} patch={patch} defaults={{ size: 12, weight: 400, color: type.meta.color }} showWeight={false} />
        </>
      )}

      {block.type === "topbar" && (
        <>
          <Group title="Top bar">
            <p className="text-xs text-meta">Click the words on the canvas to edit them.</p>
            <Field label="Link text" hint="Leave empty to show the text on its own, centred.">
              <TextInput value={block.linkLabel} onChange={(v) => set("linkLabel", v, true)} placeholder="View in browser" />
            </Field>
            {block.linkLabel.trim() && (
              <Field label="Link address">
                <TextInput value={block.linkHref} onChange={(v) => set("linkHref", v, true)} placeholder="https://" />
              </Field>
            )}
            {!block.linkLabel.trim() && (
              <Field label="Alignment">
                <AlignControl value={block.style.align ?? "center"} onChange={(v) => setStyle(patch, "align", v)} />
              </Field>
            )}
          </Group>
        </>
      )}

      {block.type !== "spacer" && block.type !== "divider" && block.type !== "topbar" && (
        <SpacingFields block={block} patch={patch} />
      )}
      {(block.type === "divider") && <SpacingFields block={block} patch={patch} />}

      <div className="flex gap-2 px-4 py-4">
        <Button size="sm" onClick={() => dup(block.id)}>
          Duplicate
        </Button>
        <Button size="sm" variant="danger" onClick={() => del(block.id)}>
          <Trash2 size={14} /> Delete
        </Button>
      </div>
    </>
  );
}
