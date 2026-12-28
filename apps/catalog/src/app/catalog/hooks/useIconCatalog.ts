import { useMemo, useState } from "react";
import {
  ALL_CATEGORIES,
  DEFAULT_ICON_COLOR,
  DEFAULT_ICON_SIZE,
  PAGE_SIZE,
} from "../constants/catalog.constants";
import { categories, getCategoryById, iconEntries } from "../data/catalogData";
import type { IconEntry, SortOrder } from "../types/catalog.types";
import { filterIcons } from "../utils/filterIcons";
import { getIconSnippets } from "../utils/iconSnippets";
import { clampPage, paginate } from "../utils/pagination";
import { useSearchShortcut } from "./useSearchShortcut";

export function useIconCatalog() {
  const [query, setQuery] = useState("");
  const [size, setSize] = useState(DEFAULT_ICON_SIZE);
  const [color, setColor] = useState(DEFAULT_ICON_COLOR);
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES);
  const [selectedIcon, setSelectedIcon] = useState<IconEntry | null>(null);

  const searchInputRef = useSearchShortcut();
  const activeCategory = getCategoryById(selectedCategory);

  const filteredIcons = useMemo(
    () => filterIcons(iconEntries, query, selectedCategory, sortOrder),
    [query, selectedCategory, sortOrder],
  );

  const {
    totalPages,
    paginatedItems: paginatedIcons,
    visiblePages,
    resultsText,
  } = paginate(filteredIcons, currentPage, PAGE_SIZE);

  const searchPlaceholder =
    selectedCategory === ALL_CATEGORIES
      ? "Search icons by name..."
      : `Search in ${activeCategory?.label ?? "category"}...`;

  const selectedIconDetails = selectedIcon
    ? {
        icon: selectedIcon,
        categoryLabel:
          getCategoryById(selectedIcon.category)?.label ?? "General",
        snippets: getIconSnippets(selectedIcon.name, size, color),
      }
    : null;

  const handleSearch = (value: string) => {
    setQuery(value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
  };

  const handleSortChange = (value: SortOrder) => {
    setSortOrder(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(clampPage(page, totalPages));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearFilters = () => {
    setQuery("");
    setSelectedCategory(ALL_CATEGORIES);
    setCurrentPage(1);
  };

  const clearCategory = () => handleCategoryChange(ALL_CATEGORIES);

  const closeDetails = () => setSelectedIcon(null);

  return {
    categories,
    totalIcons: iconEntries.length,
    filteredCount: filteredIcons.length,
    pageSize: PAGE_SIZE,
    paginatedIcons,
    totalPages,
    currentPage,
    visiblePages,
    resultsText,
    categoryLabel: activeCategory?.label ?? "All icons",
    selectedCategory,
    hasSelectedCategory: selectedCategory !== ALL_CATEGORIES,
    query,
    size,
    color,
    sortOrder,
    searchInputRef,
    searchPlaceholder,
    selectedIconDetails,
    handleSearch,
    handleCategoryChange,
    handleSortChange,
    handlePageChange,
    clearFilters,
    clearCategory,
    openDetails: setSelectedIcon,
    closeDetails,
    setSize,
    setColor,
  };
}
