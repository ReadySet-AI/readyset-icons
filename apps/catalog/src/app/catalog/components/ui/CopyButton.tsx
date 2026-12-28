type CopyButtonProps = {
  copied: boolean;
  onClick: () => void;
};

export function CopyButton({ copied, onClick }: CopyButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-md border px-2 py-1 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${
        copied
          ? "border-success bg-success-soft text-foreground"
          : "border-border-strong bg-surface text-primary hover:border-accent hover:bg-accent-soft"
      }`}
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}
