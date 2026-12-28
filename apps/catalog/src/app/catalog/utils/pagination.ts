export function paginate<T>(
  items: T[],
  currentPage: number,
  pageSize: number,
) {
  const totalPages = Math.ceil(items.length / pageSize);

  const paginatedItems = items.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const visiblePages = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  ).filter(
    (page) =>
      page === 1 ||
      page === totalPages ||
      Math.abs(page - currentPage) <= 1,
  );

  const resultsText =
    items.length === 0
      ? "No icons found"
      : `Showing ${Math.min(
          (currentPage - 1) * pageSize + 1,
          items.length,
        )}–${Math.min(currentPage * pageSize, items.length)} of ${items.length} icons`;

  return {
    totalPages,
    paginatedItems,
    visiblePages,
    resultsText,
  };
}

export function clampPage(page: number, totalPages: number): number {
  return Math.max(1, Math.min(page, totalPages));
}
