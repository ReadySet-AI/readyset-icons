import type { CopyType, IconEntry } from "../types/catalog.types";
import { CopyButton } from "./ui/CopyButton";

type IconDetailsModalProps = {
  icon: IconEntry;
  size: number;
  color: string;
  categoryLabel: string;
  snippets: Record<CopyType, string>;
  copied: CopyType | "";
  onCopy: (value: string, type: CopyType) => void;
  onClose: () => void;
};

export function IconDetailsModal({
  icon,
  size,
  color,
  categoryLabel,
  snippets,
  copied,
  onCopy,
  onClose,
}: IconDetailsModalProps) {
  const Icon = icon.component;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="icon-modal-title"
        className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-2xl"
      >
        <div className="mb-6 flex items-center justify-between">
          <h3 id="icon-modal-title" className="text-lg font-bold text-primary">
            Icon details
          </h3>

          <button
            onClick={onClose}
            aria-label="Close details"
            className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          >
            ✕
          </button>
        </div>

        {/* Icon preview */}
        <div className="mb-6 flex h-40 items-center justify-center rounded-xl bg-muted">
          <Icon size={size} color={color} />
        </div>

        {/* Component name */}
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Component name
        </p>

        <div className="mb-5 flex items-center justify-between gap-2 rounded-lg bg-muted p-3">
          <code className="truncate text-sm font-medium text-primary">
            {snippets.name}
          </code>

          <CopyButton
            copied={copied === "name"}
            onClick={() => onCopy(snippets.name, "name")}
          />
        </div>

        {/* Category */}
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Category
        </p>

        <div className="mb-5 rounded-lg bg-muted p-3">
          <span className="text-sm font-medium text-primary">
            {categoryLabel}
          </span>
        </div>

        {/* Import */}
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Import
        </p>

        <div className="mb-5 flex items-start justify-between gap-2 rounded-lg bg-muted p-3">
          <code className="break-all text-xs leading-5 text-foreground">
            {snippets.import}
          </code>

          <CopyButton
            copied={copied === "import"}
            onClick={() => onCopy(snippets.import, "import")}
          />
        </div>

        {/* JSX */}
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          JSX
        </p>

        <div className="flex items-start justify-between gap-2 rounded-lg bg-muted p-3">
          <code className="break-all text-xs leading-5 text-foreground">
            {snippets.jsx}
          </code>

          <CopyButton
            copied={copied === "jsx"}
            onClick={() => onCopy(snippets.jsx, "jsx")}
          />
        </div>
      </div>
    </div>
  );
}
