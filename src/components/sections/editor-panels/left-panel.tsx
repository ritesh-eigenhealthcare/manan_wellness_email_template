"use client";

import clsx from "clsx";
import { useState } from "react";
import { AddMenu } from "./add-menu";
import { LayersList } from "./layers-list";

export function LeftPanel() {
  const [tab, setTab] = useState<"layers" | "add">("layers");
  return (
    <aside className="flex h-full w-72 shrink-0 flex-col border-r border-hairline bg-white">
      <div className="flex gap-1 border-b border-hairline p-2" role="tablist">
        {(
          [
            ["layers", "Layers"],
            ["add", "Add"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            type="button"
            onClick={() => setTab(id)}
            className={clsx(
              "h-8 flex-1 rounded-full text-sm font-medium transition-colors",
              tab === id ? "bg-brand text-white" : "text-body hover:bg-surface-hover",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto">
        {tab === "layers" ? <LayersList /> : <AddMenu />}
      </div>
    </aside>
  );
}
