import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const base =
  "w-full rounded-lg border bg-surface px-4 py-3 text-sm text-fg outline-none transition-colors placeholder:text-subtle focus:border-accent/60";

function borderClass(invalid?: boolean) {
  return invalid ? "border-danger/60" : "border-line";
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean };
type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean };

export function Input({ invalid, className, ...props }: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(base, borderClass(invalid), className)}
      {...props}
    />
  );
}

export function Textarea({ invalid, className, ...props }: TextareaProps) {
  return (
    <textarea
      aria-invalid={invalid || undefined}
      className={cn(base, "min-h-32 resize-y", borderClass(invalid), className)}
      {...props}
    />
  );
}
