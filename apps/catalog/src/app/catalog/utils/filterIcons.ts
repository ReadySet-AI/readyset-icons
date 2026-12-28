import type { IconEntry, SortOrder } from "../types/catalog.types";

export function filterIcons(
  entries: IconEntry[],
  query: string,
  selectedCategory: string,
  sortOrder: SortOrder,
): IconEntry[] {
  const normalizedQuery = query.trim().toLowerCase();

  const result = entries.filter((icon) => {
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
}
