"use client";

import { useState } from "react";

/**
 * "Kopyala" next to the e-mail address (REQ-011). Announces the result politely; without
 * JavaScript (or clipboard permission) the visible mailto link still works.
 */
export function CopyEmail({
  email,
  labels,
}: {
  email: string;
  labels: { copy: string; copied: string; copyLabel: string };
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => void copy()}
        aria-label={labels.copyLabel}
        className="inline-flex min-h-11 min-w-11 items-center rounded-md border border-border-strong px-4 text-sm font-medium hover:bg-surface"
      >
        {labels.copy}
      </button>
      <span role="status" aria-live="polite" className="font-mono text-sm text-accent">
        {copied ? labels.copied : ""}
      </span>
    </>
  );
}
