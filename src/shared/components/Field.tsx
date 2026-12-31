import type { InputHTMLAttributes, SelectHTMLAttributes } from 'react';
import { cn } from '../lib/cn';

const control = 'h-9 w-full rounded-lg border border-line-control bg-bg px-2.5 text-xs text-ink';

export function Input({ label, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="grid gap-1 text-xs font-medium text-ink-secondary">
      {label}
      <input className={cn(control, className)} {...props} />
    </label>
  );
}

/** Dropdown. Uses the native select so keyboard and mobile behaviour come free. */
export function Select({ label, className, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  return (
    <label className="grid gap-1 text-xs font-medium text-ink-secondary">
      {label}
      <select className={cn(control, className)} {...props} />
    </label>
  );
}
