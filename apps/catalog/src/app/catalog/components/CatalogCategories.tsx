import { ALL_CATEGORIES } from "../constants/catalog.constants";
import type { Category } from "../types/catalog.types";
import { CategoryButton } from "./ui/CategoryButton";

type CatalogCategoriesProps = {
  categories: Category[];
  totalIcons: number;
  selectedCategory: string;
  onCategoryChange: (categoryId: string) => void;
};

export function CatalogCategories({
  categories,
  totalIcons,
  selectedCategory,
  onCategoryChange,
}: CatalogCategoriesProps) {
  return (
    <section className="mb-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-semibold text-primary">Categories</h3>

          <p className="mt-1 text-xs text-muted-foreground">
            Browse icons by category
          </p>
        </div>

        <span className="text-xs text-muted-foreground">
          {categories.length} categories
        </span>
      </div>

      <div
        className="flex gap-2 overflow-x-auto pb-3"
        aria-label="Icon categories"
      >
        <CategoryButton
          label="All Icons"
          count={totalIcons}
          active={selectedCategory === ALL_CATEGORIES}
          onClick={() => onCategoryChange(ALL_CATEGORIES)}
        />

        {categories.map((category) => (
          <CategoryButton
            key={category.id}
            label={category.label}
            count={category.count}
            active={selectedCategory === category.id}
            onClick={() => onCategoryChange(category.id)}
          />
        ))}
      </div>
    </section>
  );
}
