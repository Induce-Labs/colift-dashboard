import type { ReactNode } from 'react';
import { Card } from './Card';

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <Card className="flex min-h-60 flex-col items-center justify-center gap-2 text-center">
      <h2 className="text-sm font-semibold">{title}</h2>
      {description && <p className="max-w-xs text-xs text-muted">{description}</p>}
      {action}
    </Card>
  );
}

export function LoadingState({ label = 'Loading…' }: { label?: string }) {
  return <p role="status" className="p-6 text-center text-xs text-muted">{label}</p>;
}

export function ErrorState({ message, action }: { message: string; action?: ReactNode }) {
  return (
    <Card className="flex flex-col items-center gap-3 text-center">
      <p role="alert" className="text-xs text-danger">{message}</p>
      {action}
    </Card>
  );
}
