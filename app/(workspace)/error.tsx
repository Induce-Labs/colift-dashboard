'use client';

import { Button, ErrorState } from '@/shared/components';

export default function Error({ reset }: { error: globalThis.Error; reset: () => void }) {
  return <ErrorState message="Something went wrong." action={<Button onClick={reset}>Try again</Button>} />;
}
