import { useState } from "react";
import { COPY_FEEDBACK_DURATION } from "../constants/catalog.constants";
import type { CopyType } from "../types/catalog.types";

export function useClipboard() {
  const [copied, setCopied] = useState<CopyType | "">("");

  const copyToClipboard = async (value: string, type: CopyType) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(type);
      window.setTimeout(() => setCopied(""), COPY_FEEDBACK_DURATION);
    } catch {
      setCopied("");
    }
  };

  return { copied, copyToClipboard };
}
