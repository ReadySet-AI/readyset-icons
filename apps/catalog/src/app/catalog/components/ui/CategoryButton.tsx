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
      className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-3 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${
        active
          ? "border-primary bg-primary font-semibold text-primary-foreground shadow-sm"
          : "border-border bg-surface text-muted-foreground hover:border-accent hover:bg-accent-soft hover:text-primary"
      }`}
    >
      <span>{label}</span>

      <span
        className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
          active
            ? "bg-base-white/20 text-primary-foreground"
            : "bg-muted text-muted-foreground"
        }`}
      >
        {count}
      </span>
    </button>
  );
}
