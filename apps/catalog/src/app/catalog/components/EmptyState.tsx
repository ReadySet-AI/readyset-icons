type EmptyStateProps = {
  onClearFilters: () => void;
};

export function EmptyState({ onClearFilters }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-zinc-300 bg-white py-20 text-center">
      <p className="text-lg font-semibold">No icons found</p>
      <p className="mt-2 text-sm text-zinc-500">
        Try another search term or category.
      </p>
      <button
        onClick={onClearFilters}
        className="mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
      >
        Clear filters
      </button>
    </div>
  );
}
