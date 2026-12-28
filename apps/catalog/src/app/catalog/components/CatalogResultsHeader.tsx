type CatalogResultsHeaderProps = {
  categoryLabel: string;
  resultsText: string;
  hasSelectedCategory: boolean;
  pageSize: number;
  onClearCategory: () => void;
};

export function CatalogResultsHeader({
  categoryLabel,
  resultsText,
  hasSelectedCategory,
  pageSize,
  onClearCategory,
}: CatalogResultsHeaderProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h3 className="font-semibold text-primary">{categoryLabel}</h3>

        <p className="mt-1 text-xs text-muted-foreground">{resultsText}</p>
      </div>

      <div className="flex items-center gap-2">
        {hasSelectedCategory && (
          <button
            onClick={onClearCategory}
            className="text-xs font-medium text-primary hover:underline"
          >
            Clear category
          </button>
        )}

        <span className="rounded-lg bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent-foreground">
          {pageSize} per page
        </span>
      </div>
    </div>
  );
}
