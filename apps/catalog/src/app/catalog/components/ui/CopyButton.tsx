type CopyButtonProps = {
  copied: boolean;
  onClick: () => void;
};

export function CopyButton({ copied, onClick }: CopyButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="shrink-0 rounded-md border border-zinc-200 bg-white px-2 py-1 text-xs font-medium text-zinc-600 transition hover:border-indigo-300 hover:text-indigo-600"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}
