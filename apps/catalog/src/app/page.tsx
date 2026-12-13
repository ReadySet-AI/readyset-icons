"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ComponentType } from "react";
import * as Icons from "@readyset-ai/icons";
import iconMetadata from "../generated/icons.json";

type IconComponent = ComponentType<Icons.IconProps>;

type IconEntry = {
  name: string;
  component: IconComponent;
  category: string;
};

type Category = {
  id: string;
  label: string;
  count: number;
};

const PAGE_SIZE = 48;

const categories: Category[] = iconMetadata.categories;

const categoryById = new Map(
  categories.map((category) => [category.id, category]),
);

const iconMetadataByName = new Map(
  iconMetadata.icons.map((icon) => [icon.name, icon]),
);

const iconEntries: IconEntry[] = Object.entries(Icons)
  .filter(
    ([name, component]) =>
      name.endsWith("Icon") && typeof component === "function",
  )
  .map(([name, component]) => ({
    name,
    component: component as IconComponent,
    category: iconMetadataByName.get(name)?.category ?? "general",
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

export default function CatalogPage() {
  const [query, setQuery] = useState("");
  const [size, setSize] = useState(28);
  const [color, setColor] = useState("#6366f1");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedIcon, setSelectedIcon] = useState<IconEntry | null>(null);
  const [copied, setCopied] = useState("");

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isShortcut = (event.ctrlKey || event.metaKey) && event.key === "k";

      if (isShortcut) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }

      if (event.key === "Escape") {
        searchInputRef.current?.blur();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const activeCategory = categoryById.get(selectedCategory);

  const filteredIcons = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const result = iconEntries.filter((icon) => {
      const matchesCategory =
        selectedCategory === "all" || icon.category === selectedCategory;

      const matchesSearch = icon.name
        .replace(/Icon$/, "")
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .toLowerCase()
        .includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });

    return sortOrder === "asc" ? result : [...result].reverse();
  }, [query, selectedCategory, sortOrder]);

  const totalPages = Math.ceil(filteredIcons.length / PAGE_SIZE);

  const paginatedIcons = filteredIcons.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const handleSearch = (value: string) => {
    setQuery(value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
  };

  const copyToClipboard = async (value: string, type: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(type);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {
      setCopied("");
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setCurrentPage(1);
  };

  return (
    <main className="min-h-screen bg-[#f8f9fc] text-[#18181b]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight">
                ReadySet.AI Icons
              </h1>
              <p className="text-xs text-zinc-500">Icon library and explorer</p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-zinc-200 px-3 py-1.5 text-xs text-zinc-500 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Icon library
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-5 py-8 sm:px-8">
        {/* Intro */}
        <section className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-indigo-600">
            Design resources
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Explore icons
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
            Browse, preview and copy icons from the ReadySet.AI React icon
            library.
          </p>
        </section>

        {/* Stats */}
        <section className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <StatCard label="Total icons" value={iconEntries.length} />
          <StatCard label="Search results" value={filteredIcons.length} />
          <StatCard
            label="Current page"
            value={`${currentPage} / ${Math.max(totalPages, 1)}`}
          />
        </section>

        {/* Categories */}
        <section className="mb-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-semibold">Categories</h3>
              <p className="mt-1 text-xs text-zinc-500">
                Browse icons by category
              </p>
            </div>

            <span className="text-xs text-zinc-400">
              {categories.length} categories
            </span>
          </div>

          <div
            className="flex gap-2 overflow-x-auto pb-3"
            aria-label="Icon categories"
          >
            <CategoryButton
              label="All Icons"
              count={iconEntries.length}
              active={selectedCategory === "all"}
              onClick={() => handleCategoryChange("all")}
            />

            {categories.map((category) => (
              <CategoryButton
                key={category.id}
                label={category.label}
                count={category.count}
                active={selectedCategory === category.id}
                onClick={() => handleCategoryChange(category.id)}
              />
            ))}
          </div>
        </section>

        {/* Toolbar */}
        <section className="mb-6 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            {/* Search */}
            <div className="relative w-full xl:max-w-md">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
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
                placeholder={
                  selectedCategory === "all"
                    ? "Search icons by name..."
                    : `Search in ${activeCategory?.label ?? "category"}...`
                }
                value={query}
                onChange={(event) => handleSearch(event.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-3 pl-10 pr-10 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
              />

              {query && (
                <button
                  onClick={() => handleSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Sort */}
              <select
                value={sortOrder}
                onChange={(event) => {
                  setSortOrder(event.target.value as "asc" | "desc");
                  setCurrentPage(1);
                }}
                className="rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                aria-label="Sort icons"
              >
                <option value="asc">Name: A–Z</option>
                <option value="desc">Name: Z–A</option>
              </select>

              {/* Size */}
              <div className="flex items-center gap-3 rounded-xl border border-zinc-200 px-3 py-2">
                <span className="whitespace-nowrap text-xs text-zinc-500">
                  Size: {size}px
                </span>

                <input
                  type="range"
                  min={16}
                  max={48}
                  value={size}
                  onChange={(event) => setSize(Number(event.target.value))}
                  className="w-20 accent-indigo-600"
                  aria-label="Icon size"
                />
              </div>

              {/* Color */}
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 px-3 py-2">
                <span className="text-xs text-zinc-500">Color</span>
                <input
                  type="color"
                  value={color}
                  onChange={(event) => setColor(event.target.value)}
                  className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent"
                  aria-label="Icon color"
                />
              </label>
            </div>
          </div>
        </section>

        {/* Results header */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold">
              {activeCategory?.label ?? "All icons"}
            </h3>

            <p className="mt-1 text-xs text-zinc-500">
              {filteredIcons.length === 0
                ? "No icons found"
                : `Showing ${Math.min(
                    (currentPage - 1) * PAGE_SIZE + 1,
                    filteredIcons.length,
                  )}–${Math.min(
                    currentPage * PAGE_SIZE,
                    filteredIcons.length,
                  )} of ${filteredIcons.length} icons`}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {selectedCategory !== "all" && (
              <button
                onClick={() => handleCategoryChange("all")}
                className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
              >
                Clear category
              </button>
            )}

            <span className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700">
              {PAGE_SIZE} per page
            </span>
          </div>
        </div>

        {/* Icon grid */}
        {paginatedIcons.length > 0 ? (
          <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
            {paginatedIcons.map(({ name, component: Icon }) => (
              <button
                key={name}
                type="button"
                onClick={() =>
                  setSelectedIcon({
                    name,
                    component: Icon,
                    category:
                      iconMetadataByName.get(name)?.category ?? "general",
                  })
                }
                className="group flex min-h-[130px] flex-col items-center justify-center gap-4 rounded-xl border border-zinc-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-50 transition group-hover:bg-indigo-50">
                  <Icon size={size} color={color} />
                </div>

                <span className="w-full truncate text-center font-mono text-[11px] text-zinc-600 group-hover:text-indigo-700">
                  {name}
                </span>
              </button>
            ))}
          </section>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white py-20 text-center">
            <p className="text-lg font-semibold">No icons found</p>
            <p className="mt-2 text-sm text-zinc-500">
              Try another search term or category.
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Icon pagination"
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1)
              .filter(
                (page) =>
                  page === 1 ||
                  page === totalPages ||
                  Math.abs(page - currentPage) <= 1,
              )
              .map((page, index, pages) => (
                <span key={page} className="contents">
                  {index > 0 && pages[index - 1] !== page - 1 && (
                    <span className="px-1 text-zinc-400">...</span>
                  )}

                  <button
                    onClick={() => handlePageChange(page)}
                    aria-current={currentPage === page ? "page" : undefined}
                    className={`h-9 min-w-9 rounded-lg px-3 text-sm transition ${
                      currentPage === page
                        ? "bg-indigo-600 font-semibold text-white"
                        : "border border-zinc-200 bg-white hover:bg-zinc-50"
                    }`}
                  >
                    {page}
                  </button>
                </span>
              ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </nav>
        )}
      </div>

      {/* Icon details modal */}
      {selectedIcon && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedIcon(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="icon-modal-title"
            className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 id="icon-modal-title" className="text-lg font-bold">
                Icon details
              </h3>

              <button
                onClick={() => setSelectedIcon(null)}
                aria-label="Close details"
                className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
              >
                ✕
              </button>
            </div>

            <div className="mb-6 flex h-40 items-center justify-center rounded-xl bg-zinc-50">
              <selectedIcon.component size={size} color={color} />
            </div>

            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Component name
            </p>

            <div className="mb-5 flex items-center justify-between gap-2 rounded-lg bg-zinc-50 p-3">
              <code className="truncate text-sm font-medium">
                {selectedIcon.name}
              </code>
              <CopyButton
                copied={copied === "name"}
                onClick={() => copyToClipboard(selectedIcon.name, "name")}
              />
            </div>

            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Category
            </p>

            <div className="mb-5 rounded-lg bg-zinc-50 p-3">
              <span className="text-sm font-medium">
                {categoryById.get(selectedIcon.category)?.label ?? "General"}
              </span>
            </div>

            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Import
            </p>

            <div className="mb-5 flex items-start justify-between gap-2 rounded-lg bg-zinc-50 p-3">
              <code className="break-all text-xs leading-5">
                {`import { ${selectedIcon.name} } from "@readyset-ai/icons";`}
              </code>
              <CopyButton
                copied={copied === "import"}
                onClick={() =>
                  copyToClipboard(
                    `import { ${selectedIcon.name} } from "@readyset-ai/icons";`,
                    "import",
                  )
                }
              />
            </div>

            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              JSX
            </p>

            <div className="flex items-start justify-between gap-2 rounded-lg bg-zinc-50 p-3">
              <code className="break-all text-xs leading-5">
                {`<${selectedIcon.name} size={${size}} color="${color}" />`}
              </code>
              <CopyButton
                copied={copied === "jsx"}
                onClick={() =>
                  copyToClipboard(
                    `<${selectedIcon.name} size={${size}} color="${color}" />`,
                    "jsx",
                  )
                }
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function CategoryButton({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-3 text-sm transition ${
        active
          ? "border-indigo-600 bg-indigo-600 font-semibold text-white shadow-sm"
          : "border-zinc-200 bg-white text-zinc-600 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
      }`}
    >
      <span>{label}</span>
      <span
        className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
          active ? "bg-white/20 text-white" : "bg-zinc-100 text-zinc-500"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium text-zinc-500">{label}</p>
      <p className="mt-2 text-2xl font-bold tracking-tight">{value}</p>
    </div>
  );
}

function CopyButton({
  copied,
  onClick,
}: {
  copied: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="shrink-0 rounded-md border border-zinc-200 bg-white px-2 py-1 text-xs font-medium text-zinc-600 transition hover:border-indigo-300 hover:text-indigo-600"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}
