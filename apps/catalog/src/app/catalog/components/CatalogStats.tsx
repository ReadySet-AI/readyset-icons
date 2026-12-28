import { StatCard } from "./ui/StatCard";

type CatalogStatsProps = {
  totalIcons: number;
  filteredCount: number;
  currentPage: number;
  totalPages: number;
};

export function CatalogStats({
  totalIcons,
  filteredCount,
  currentPage,
  totalPages,
}: CatalogStatsProps) {
  return (
    <section className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
      <StatCard label="Total icons" value={totalIcons} />
      <StatCard label="Search results" value={filteredCount} />
      <StatCard
        label="Current page"
        value={`${currentPage} / ${Math.max(totalPages, 1)}`}
      />
    </section>
  );
}
