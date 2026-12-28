import * as Icons from "@readyset-ai/icons";
import iconMetadata from "../../../generated/icons.json";
import type {
  Category,
  IconComponent,
  IconEntry,
} from "../types/catalog.types";

export const categories: Category[] = iconMetadata.categories;

const categoryById = new Map(
  categories.map((category) => [category.id, category]),
);

const iconMetadataByName = new Map(
  iconMetadata.icons.map((icon) => [icon.name, icon]),
);

export const iconEntries: IconEntry[] = Object.entries(Icons)
  .filter(
    ([name, component]) =>
      name.endsWith("Icon") && typeof component === "function",
  )
  .map(([name, component]) => ({
    name,
    component: component as IconComponent,
    category: iconMetadataByName.get(name)?.category ?? "general",
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

export function getCategoryById(categoryId: string): Category | undefined {
  return categoryById.get(categoryId);
}
