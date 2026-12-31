# Architecture overview

One Next.js application, built as a modular monolith.

## Routing and pages

`app/(workspace)` holds every route under one layout. The shell (`src/core/navigation`) stays mounted while pages change. Old hash links such as `/#seo` are forwarded by the map in `src/core/navigation/routes.ts`.

Data is stored in the browser's `localStorage`. Pages that read it render after hydration (`ClientOnly`).

## Folders

| Folder | Holds |
|---|---|
| `app/` | Routes only. Pages compose a domain screen. |
| `src/core/` | Shell, navigation, theme; later auth, workspace, permissions, config |
| `src/domains/` | Memory, Experimental Board, Sketchboard, six agents |
| `src/features/` | To-Do, Calendar, Tasks, Analytics |
| `src/integrations/` | Contexo and COCO boundaries |
| `src/shared/` | Design system, tokens, types, helpers |

`@/` means `src/`.

## Styling

The dashboard's look is defined by plain stylesheets in `src/shared/styles/dashboard`. Components use their class names. Tailwind is available for new work through `src/shared/styles/globals.css`, without its reset, which would change the existing look.

## Sharing between domains

Experimental Board reads and writes Memory's company knowledge through the `ContextLibrary` type in `src/shared/types/context.ts`. Memory implements it and `app/(workspace)/experimental-board/Board.tsx` passes it in.
