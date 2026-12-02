"use client";

import { LuCheck, LuCopy, LuMail } from "react-icons/lu";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

export function CopyEmailButton({ email }: { email: string }) {
  const { copied, copy } = useCopyToClipboard();

  return (
    <div className="inline-flex items-stretch overflow-hidden rounded-full border border-line bg-surface">
      <a
        href={`mailto:${email}`}
        className="flex items-center gap-2 px-5 py-3 text-sm text-fg transition-colors hover:bg-line"
      >
        <LuMail className="size-4" />
        {email}
      </a>
      <button
        type="button"
        onClick={() => copy(email)}
        className="flex items-center gap-1.5 border-l border-line px-4 text-xs text-muted transition-colors hover:bg-line hover:text-fg"
      >
        {copied ? <LuCheck className="size-4 text-accent" /> : <LuCopy className="size-4" />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
