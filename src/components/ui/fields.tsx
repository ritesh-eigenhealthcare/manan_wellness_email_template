"use client";

import clsx from "clsx";
import { useState, type ReactNode } from "react";
import { swatches } from "@/lib/design/tokens";
import type { Align } from "@/lib/template/types";
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="text-xs font-medium text-ink">{label}</div>
      {children}
      {hint && <p className="text-xs leading-snug text-meta">{hint}</p>}
    </div>
  );
}

export function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4 border-b border-hairline px-4 py-4">
      <h3 className="text-xs font-semibold tracking-normal text-body">{title}</h3>
      {children}
    </section>
  );
}

const inputCls =
  "h-9 w-full rounded-lg border border-hairline bg-white px-3 text-sm text-ink placeholder:text-meta focus:border-brand";

export function TextInput({
  value,
  onChange,
  placeholder,
  multiline,
  commitOnBlur,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  multiline?: boolean;
  commitOnBlur?: boolean;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const shown = draft ?? value;
  const props = {
    value: shown,
    placeholder,
    onChange: (e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => {
      if (commitOnBlur) setDraft(e.target.value);
      else onChange(e.target.value);
    },
    onBlur: () => {
      if (draft !== null) {
        onChange(draft);
        setDraft(null);
      }
    },
  };
  return multiline ? (
    <textarea rows={3} className={clsx(inputCls, "h-auto py-2")} {...props} />
  ) : (
    <input className={inputCls} {...props} />
  );
}

export function NumberInput({
  value,
  onChange,
  min,
  max,
  step = 1,
  unit = "px",
}: {
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1 min-w-0 flex-1 accent-[#277e3e]"
        aria-label="slider"
      />
      <div className="relative w-[72px] shrink-0">
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => {
            const n = Number(e.target.value);
            if (Number.isFinite(n)) onChange(Math.min(max, Math.max(min, n)));
          }}
          className={clsx(inputCls, "pr-7 text-right")}
        />
        <span className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-[11px] text-meta">
          {unit}
        </span>
      </div>
    </div>
  );
}

export function Segmented<T extends string | number>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: { value: T; label: ReactNode; title?: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="inline-flex rounded-full border border-hairline bg-white p-0.5">
      {options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          title={o.title}
          aria-label={o.title}
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className={clsx(
            "inline-flex h-7 min-w-8 items-center justify-center rounded-full px-3 text-xs font-medium transition-colors",
            o.value === value ? "bg-brand text-white" : "text-body hover:bg-surface-hover",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function AlignControl({ value, onChange }: { value: Align; onChange: (a: Align) => void }) {
  return (
    <Segmented<Align>
      value={value}
      onChange={onChange}
      options={[
        { value: "left", label: <AlignLeft size={14} />, title: "Align left" },
        { value: "center", label: <AlignCenter size={14} />, title: "Align centre" },
        { value: "right", label: <AlignRight size={14} />, title: "Align right" },
      ]}
    />
  );
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 text-sm text-ink">
      {label}
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 accent-[#277e3e]"
      />
    </label>
  );
}

export function ColorField({
  value,
  onChange,
  onReset,
}: {
  value: string;
  onChange: (hex: string) => void;
  onReset?: () => void;
}) {
  const [hex, setHex] = useState<string | null>(null);
  const shown = (hex ?? value).toUpperCase();
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-9 gap-1.5">
        {swatches.map((s) => {
          const on = s.value.toLowerCase() === value.toLowerCase();
          return (
            <button
              key={s.value + s.label}
              type="button"
              title={`${s.label} ${s.value}`}
              aria-label={s.label}
              aria-pressed={on}
              onClick={() => onChange(s.value)}
              className={clsx(
                "h-6 w-6 rounded-full border border-black/10 transition-transform hover:scale-110",
                on && "ring-2 ring-brand ring-offset-2",
              )}
              style={{ background: s.value }}
            />
          );
        })}
      </div>
      <div className="flex items-center gap-2">
        <input
          aria-label="Hex colour"
          value={shown}
          onChange={(e) => {
            const v = e.target.value.startsWith("#") ? e.target.value : `#${e.target.value}`;
            setHex(v.slice(0, 7));
            if (/^#[0-9a-f]{6}$/i.test(v)) onChange(v.toUpperCase());
          }}
          onBlur={() => setHex(null)}
          className={clsx(inputCls, "w-28 font-mono text-xs")}
        />
        {onReset && (
          <button type="button" onClick={onReset} className="text-xs text-brand underline">
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
