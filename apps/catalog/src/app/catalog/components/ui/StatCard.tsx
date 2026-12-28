type StatCardProps = {
  label: string;
  value: string | number;
};

export function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4 shadow-sm">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>

      <p className="mt-2 text-2xl font-bold tracking-tight text-primary">
        {value}
      </p>
    </div>
  );
}
