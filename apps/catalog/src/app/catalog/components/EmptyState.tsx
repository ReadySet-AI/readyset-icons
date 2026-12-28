type EmptyStateProps = {
  onClearFilters: () => void;
};

export function EmptyState({ onClearFilters }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-border-strong bg-surface py-20 text-center">
      <p className="text-lg font-semibold text-primary">No icons found</p>

      <p className="mt-2 text-sm text-muted-foreground">
        Try another search term or category.
      </p>

      <button
        onClick={onClearFilters}
        className="mt-4 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
      >
        Clear filters
      </button>
    </div>
  );
}
