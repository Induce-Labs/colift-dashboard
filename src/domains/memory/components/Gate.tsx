import type { ReactNode } from 'react';

/** Asks for sign-in, and shows loading and errors, before a live page appears. */
export function Gate({ ready, signedOut, notice, children }: { ready: boolean; signedOut: boolean; notice: string; children: ReactNode }) {
  if (signedOut) {
    return (
      <div className="cx-empty">
        <strong>Sign in to see your memory</strong>
        <p>Your saved items and Collections are private to your account.</p>
        {/* A full page load: the sign-in route redirects away from the dashboard. */}
        <a className="cx-btn" href="/api/contexo/login">Sign in to coLift</a>
      </div>
    );
  }
  if (!ready) return <p className="cx-status" role="status">{notice || 'Loading your memory…'}</p>;
  return <>{children}</>;
}

export const signOut = () => fetch('/api/contexo/logout', { method: 'POST' }).then(() => window.location.reload());
