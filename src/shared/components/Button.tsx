import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../lib/cn';

const variants = {
  primary: 'border-ink bg-ink text-bg hover:opacity-90',
  secondary: 'border-line bg-bg text-ink hover:border-line-control hover:bg-hover',
  danger: 'border-line bg-bg text-danger hover:border-danger',
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants };

export function Button({ variant = 'secondary', className, type = 'button', ...props }: Props) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
