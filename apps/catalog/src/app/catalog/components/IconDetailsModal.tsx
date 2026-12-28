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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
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
        className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl"
      >
        <div className="mb-6 flex items-center justify-between">
          <h3 id="icon-modal-title" className="text-lg font-bold">
            Icon details
          </h3>

          <button
            onClick={onClose}
            aria-label="Close details"
            className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
          >
            ✕
          </button>
        </div>

        <div className="mb-6 flex h-40 items-center justify-center rounded-xl bg-zinc-50">
          <Icon size={size} color={color} />
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Component name
        </p>

        <div className="mb-5 flex items-center justify-between gap-2 rounded-lg bg-zinc-50 p-3">
          <code className="truncate text-sm font-medium">{snippets.name}</code>

          <CopyButton
            copied={copied === "name"}
            onClick={() => onCopy(snippets.name, "name")}
          />
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Category
        </p>

        <div className="mb-5 rounded-lg bg-zinc-50 p-3">
          <span className="text-sm font-medium">{categoryLabel}</span>
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Import
        </p>

        <div className="mb-5 flex items-start justify-between gap-2 rounded-lg bg-zinc-50 p-3">
          <code className="break-all text-xs leading-5">{snippets.import}</code>

          <CopyButton
            copied={copied === "import"}
            onClick={() => onCopy(snippets.import, "import")}
          />
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
          JSX
        </p>

        <div className="flex items-start justify-between gap-2 rounded-lg bg-zinc-50 p-3">
          <code className="break-all text-xs leading-5">{snippets.jsx}</code>

          <CopyButton
            copied={copied === "jsx"}
            onClick={() => onCopy(snippets.jsx, "jsx")}
          />
        </div>
      </div>
    </div>
  );
}
