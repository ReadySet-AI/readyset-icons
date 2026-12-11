"use client";

import { useState } from "react";
import * as Icons from "@readyset-ai/icons";

const iconEntries = Object.entries(Icons).filter(
  ([name, component]) => name.endsWith("Icon") && typeof component === "function"
);

export default function CatalogPage() {
  const [query, setQuery] = useState("");
  const [size, setSize] = useState(28);
  const [color, setColor] = useState("#2563eb");

  const filtered = iconEntries.filter(([name]) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-zinc-50 p-8 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-col gap-4 border-b border-zinc-200 pb-6 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold">ReadySet.AI Icons</h1>
            <p className="text-sm text-zinc-500">
              Showing {filtered.length} of {iconEntries.length} icons
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <input
              type="text"
              placeholder="Search icons..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm dark:border-zinc-700 dark:bg-zinc-900"
            />
            <label className="flex items-center gap-2 text-sm">
              Size: {size}px
              <input
                type="range"
                min={16}
                max={48}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
              />
            </label>
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              aria-label="Icon color"
              className="h-8 w-8 cursor-pointer rounded border-0 bg-transparent"
            />
          </div>
        </header>
        <section className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-6">
          {filtered.map(([name, IconComponent]) => {
            const Icon = IconComponent as React.ComponentType<Icons.IconProps>;
            return (
              <div
                key={name}
                className="flex flex-col items-center justify-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <Icon size={size} color={color} />
                <span className="text-center font-mono text-xs text-zinc-600 dark:text-zinc-400">
                  {name}
                </span>
              </div>
            );
          })}
        </section>
      </div>
    </main>
  );
}
