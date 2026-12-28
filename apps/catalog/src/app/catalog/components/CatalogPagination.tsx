type CatalogPaginationProps = {
  currentPage: number;
  totalPages: number;
  visiblePages: number[];
  onPageChange: (page: number) => void;
};

export function CatalogPagination({
  currentPage,
  totalPages,
  visiblePages,
  onPageChange,
}: CatalogPaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Icon pagination"
      className="mt-8 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="rounded-lg border border-border bg-surface px-4 py-2 text-sm text-foreground transition hover:border-accent hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:bg-surface"
      >
        Previous
      </button>

      {visiblePages.map((page, index, pages) => (
        <span key={page} className="contents">
          {index > 0 && pages[index - 1] !== page - 1 && (
            <span className="px-1 text-muted-foreground">...</span>
          )}

          <button
            onClick={() => onPageChange(page)}
            aria-current={currentPage === page ? "page" : undefined}
            className={`h-9 min-w-9 rounded-lg px-3 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${
              currentPage === page
                ? "bg-primary font-semibold text-primary-foreground"
                : "border border-border bg-surface text-foreground hover:border-accent hover:bg-accent-soft"
            }`}
          >
            {page}
          </button>
        </span>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="rounded-lg border border-border bg-surface px-4 py-2 text-sm text-foreground transition hover:border-accent hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:bg-surface"
      >
        Next
      </button>
    </nav>
  );
}
