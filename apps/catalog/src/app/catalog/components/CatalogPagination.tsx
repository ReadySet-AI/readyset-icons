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
        className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Previous
      </button>

      {visiblePages.map((page, index, pages) => (
        <span key={page} className="contents">
          {index > 0 && pages[index - 1] !== page - 1 && (
            <span className="px-1 text-zinc-400">...</span>
          )}

          <button
            onClick={() => onPageChange(page)}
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
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
      </button>
    </nav>
  );
}
