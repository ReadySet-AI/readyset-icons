"use client";

import { CatalogCategories } from "./components/CatalogCategories";
import { CatalogHeader } from "./components/CatalogHeader";
import { CatalogIntro } from "./components/CatalogIntro";
import { CatalogPagination } from "./components/CatalogPagination";
import { CatalogResultsHeader } from "./components/CatalogResultsHeader";
import { CatalogStats } from "./components/CatalogStats";
import { CatalogToolbar } from "./components/CatalogToolbar";
import { EmptyState } from "./components/EmptyState";
import { IconDetailsModal } from "./components/IconDetailsModal";
import { IconGrid } from "./components/IconGrid";
import { useClipboard } from "./hooks/useClipboard";
import { useIconCatalog } from "./hooks/useIconCatalog";

export default function CatalogPage() {
  const catalog = useIconCatalog();
  const { copied, copyToClipboard } = useClipboard();

  return (
    <main className="min-h-screen bg-background text-foreground">
      <CatalogHeader />

      <div className="mx-auto max-w-[1600px] px-5 py-8 sm:px-8">
        <CatalogIntro />

        <CatalogStats
          totalIcons={catalog.totalIcons}
          filteredCount={catalog.filteredCount}
          currentPage={catalog.currentPage}
          totalPages={catalog.totalPages}
        />

        <CatalogCategories
          categories={catalog.categories}
          totalIcons={catalog.totalIcons}
          selectedCategory={catalog.selectedCategory}
          onCategoryChange={catalog.handleCategoryChange}
        />

        <CatalogToolbar
          searchInputRef={catalog.searchInputRef}
          searchPlaceholder={catalog.searchPlaceholder}
          query={catalog.query}
          sortOrder={catalog.sortOrder}
          size={catalog.size}
          color={catalog.color}
          onSearch={catalog.handleSearch}
          onSortChange={catalog.handleSortChange}
          onSizeChange={catalog.setSize}
          onColorChange={catalog.setColor}
        />

        <CatalogResultsHeader
          categoryLabel={catalog.categoryLabel}
          resultsText={catalog.resultsText}
          hasSelectedCategory={catalog.hasSelectedCategory}
          pageSize={catalog.pageSize}
          onClearCategory={catalog.clearCategory}
        />

        {catalog.paginatedIcons.length > 0 ? (
          <IconGrid
            icons={catalog.paginatedIcons}
            size={catalog.size}
            color={catalog.color}
            onSelect={catalog.openDetails}
          />
        ) : (
          <EmptyState onClearFilters={catalog.clearFilters} />
        )}

        <CatalogPagination
          currentPage={catalog.currentPage}
          totalPages={catalog.totalPages}
          visiblePages={catalog.visiblePages}
          onPageChange={catalog.handlePageChange}
        />
      </div>

      {catalog.selectedIconDetails && (
        <IconDetailsModal
          icon={catalog.selectedIconDetails.icon}
          categoryLabel={catalog.selectedIconDetails.categoryLabel}
          snippets={catalog.selectedIconDetails.snippets}
          size={catalog.size}
          color={catalog.color}
          copied={copied}
          onCopy={copyToClipboard}
          onClose={catalog.closeDetails}
        />
      )}
    </main>
  );
}
