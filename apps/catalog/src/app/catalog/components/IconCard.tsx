import type { IconEntry } from "../types/catalog.types";

type IconCardProps = {
  icon: IconEntry;
  size: number;
  color: string;
  onSelect: (icon: IconEntry) => void;
};

export function IconCard({ icon, size, color, onSelect }: IconCardProps) {
  const Icon = icon.component;

  return (
    <button
      type="button"
      onClick={() => onSelect(icon)}
      className="group flex min-h-[130px] flex-col items-center justify-center gap-4 rounded-xl border border-zinc-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-50 transition group-hover:bg-indigo-50">
        <Icon size={size} color={color} />
      </div>

      <span className="w-full truncate text-center font-mono text-[11px] text-zinc-600 group-hover:text-indigo-700">
        {icon.name}
      </span>
    </button>
  );
}
