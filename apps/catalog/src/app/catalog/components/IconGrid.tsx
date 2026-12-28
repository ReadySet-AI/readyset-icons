import type { IconEntry } from "../types/catalog.types";
import { IconCard } from "./IconCard";

type IconGridProps = {
  icons: IconEntry[];
  size: number;
  color: string;
  onSelect: (icon: IconEntry) => void;
};

export function IconGrid({ icons, size, color, onSelect }: IconGridProps) {
  return (
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
      {icons.map((icon) => (
        <IconCard
          key={icon.name}
          icon={icon}
          size={size}
          color={color}
          onSelect={onSelect}
        />
      ))}
    </section>
  );
}
