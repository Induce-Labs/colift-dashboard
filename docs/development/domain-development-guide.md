# Domain development guide

## Start

1. Find your folder in `src/domains` or `src/features` and read its README.
2. Edit the screen in `components/`. It already renders at your route.

## Folder contract

```
manifest.ts     id, title, description, route, sections (plain data)
index.ts        public interface
README.md       purpose and current state
components/     your UI
hooks/ services/ api/ types/ utils/ constants/ tests/   only when needed
```

## Routes

Your page is in `app/(workspace)/<route>/page.tsx` and only renders your screen. Add a sub-page as a folder beneath it. Memory uses `sections` in its manifest instead.

## UI

Import from `@/shared/components`: `Button`, `Input`, `Select`, `Card`, `Dialog`, `Table`, `PageHeader`, `EmptyState`, `LoadingState`, `ErrorState`. Navigation comes from the shell.

Existing screens use the classes in `src/shared/styles/dashboard`. For new UI, use the colour tokens (`bg-bg`, `text-ink`, `text-muted`, `border-line`), not fixed colours, so both themes work. If a shared component is missing something, propose the change to the platform team rather than copying it.

## TypeScript

Strict mode, no `any`, named exports for components. Add `'use client'` only where state or browser APIs are needed.

## Connecting an API

Put the client in your `api/` folder and keep secrets on the server. See `docs/architecture/integrations.md`.

## Working in a separate repository

Prefer a branch of this repository. If you must work separately:

- Use the same Next.js, React, TypeScript and Tailwind versions.
- Keep everything inside one folder that follows the contract above.
- Import only from `@/shared`, `@/core` and `@/integrations`.
- List new dependencies for platform review.
- To integrate, copy the folder into place and open a pull request.
