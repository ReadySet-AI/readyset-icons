import type { Ref } from "react";
import type { SortOrder } from "../types/catalog.types";

type CatalogToolbarProps = {
  searchInputRef: Ref<HTMLInputElement>;
  searchPlaceholder: string;
  query: string;
  sortOrder: SortOrder;
  size: number;
  color: string;
  onSearch: (value: string) => void;
  onSortChange: (value: SortOrder) => void;
  onSizeChange: (value: number) => void;
  onColorChange: (value: string) => void;
};

export function CatalogToolbar({
  searchInputRef,
  searchPlaceholder,
  query,
  sortOrder,
  size,
  color,
  onSearch,
  onSortChange,
  onSizeChange,
  onColorChange,
}: CatalogToolbarProps) {
  return (
    <section className="mb-6 rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        {/* Search */}
        <div className="relative w-full xl:max-w-md">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>

          <input
            ref={searchInputRef}
            type="search"
            placeholder={searchPlaceholder}
            value={query}
            onChange={(event) => onSearch(event.target.value)}
            className="w-full rounded-xl border border-border-strong bg-muted py-3 pl-10 pr-10 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:bg-surface focus:ring-2 focus:ring-focus-ring/20"
          />

          {query && (
            <button
              onClick={() => onSearch("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
            >
              ✕
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Sort */}
          <select
            value={sortOrder}
            onChange={(event) => onSortChange(event.target.value as SortOrder)}
            className="rounded-xl border border-border-strong bg-surface px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            aria-label="Sort icons"
          >
            <option value="asc">Name: A–Z</option>
            <option value="desc">Name: Z–A</option>
          </select>

          {/* Size */}
          <div className="flex items-center gap-3 rounded-xl border border-border px-3 py-2">
            <span className="whitespace-nowrap text-xs text-muted-foreground">
              Size: {size}px
            </span>

            <input
              type="range"
              min={16}
              max={48}
              value={size}
              onChange={(event) => onSizeChange(Number(event.target.value))}
              className="w-20 accent-accent"
              aria-label="Icon size"
            />
          </div>

          {/* Color */}
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border px-3 py-2">
            <span className="text-xs text-muted-foreground">Color</span>

            <input
              type="color"
              value={color}
              onChange={(event) => onColorChange(event.target.value)}
              className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent"
              aria-label="Icon color"
            />
          </label>
        </div>
      </div>
    </section>
  );
}
