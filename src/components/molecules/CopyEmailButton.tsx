"use client";

import { Icon } from "@/components/atoms/Icon";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

export function CopyEmailButton({ email }: { email: string }) {
  const { copied, copy } = useCopyToClipboard();

  return (
    <div className="inline-flex items-stretch overflow-hidden rounded-full border border-line bg-surface">
      <a
        href={`mailto:${email}`}
        className="flex items-center gap-2 px-5 py-3 text-sm text-fg transition-colors hover:bg-line"
      >
        <Icon name="mail" />
        {email}
      </a>
      <button
        type="button"
        onClick={() => copy(email)}
        aria-label="Copy email address"
        className="flex items-center gap-1.5 border-l border-line px-4 text-xs text-muted transition-colors hover:bg-line hover:text-fg"
      >
        <Icon name={copied ? "check" : "copy"} className={copied ? "size-4 text-accent" : "size-4"} />
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
