type CategoryButtonProps = {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
};

export function CategoryButton({
  label,
  count,
  active,
  onClick,
}: CategoryButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-3 text-sm transition ${
        active
          ? "border-indigo-600 bg-indigo-600 font-semibold text-white shadow-sm"
          : "border-zinc-200 bg-white text-zinc-600 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
      }`}
    >
      <span>{label}</span>
      <span
        className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
          active ? "bg-white/20 text-white" : "bg-zinc-100 text-zinc-500"
        }`}
      >
        {count}
      </span>
    </button>
  );
}
