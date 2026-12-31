# React migration report

Branch `feat/dashboard-react-migration`. The plain JavaScript dashboard has been replaced by React and TypeScript on the Next.js App Router.

## 1. Migrated

| Was | Now |
|---|---|
| `shell-markup.js`, `dashboard.js`, `theme.js` | `src/core/` (shell, navigation, theme, Jarvis panel, page frame, Overview) |
| `memory.js` (7 pages) | `src/domains/memory/` |
| `seo.js` | `src/domains/agents/seo/` |
| `experimental.js`, `experimental-data.js` | `src/domains/experimental-board/` |
| `boards.js` Sketch Board | `src/domains/sketchboard/` |
| `workflows.js` Code and Calendar | `src/domains/agents/code/`, `src/features/calendar/` |
| "Coming soon" pages | Socials, Outcome, Outbound, Ads, To-Do, Tasks and Analytics in their own modules |
| `styles/*.css` | `src/shared/styles/dashboard/` |

Saved data keeps the same `localStorage` keys. Old links such as `/#seo` forward to the new routes.

## 2. Removed

`src/legacy/`, `public/legacy/`, `app/(legacy)/`, the root `styles/` folder, `tokens.css` (it repeated the dashboard colours), `ModulePlaceholder` and the workspace `loading.tsx`.

## 3. Preserved, and how it was checked

The old and new apps were run side by side in the built-in browser.

- All 20 pages in light and dark, at 1280 and 390 wide: same elements, text, key computed styles and positions. One wrapper `div` of the old script loader is gone.
- Automated click and form-submit sequences on the interactive pages: same screen and same saved data.
- Board: templates, node creation, popovers, dialogs, drag, group drag, wiring, resize, pan, zoom, marquee, disconnect, undo and redo, minimap, text file upload, simulated run.
- Shell: theme toggle, mobile menu, Jarvis drawer and prompts.
- Overview canvas: pixel-identical in both themes.

The click and gesture checks ran before the last documentation and folder changes. After them, all routes were loaded again and lint, typecheck, tests and build were run.

## 4. Differences and gaps

- **Styling is not rewritten as Tailwind utilities.** The existing stylesheets are kept, so the look cannot drift. Tailwind 4 is available for new work, without its reset. Converting the styles is separate work.
- Selecting a wire on the board now clears the card highlight at once. Before, it stayed until the next redraw.
- A `javascript:` address typed into a board website card is now blocked by React.
- The older fallback Experimental Board in `boards.js` could never be reached, so it was not ported. Anything saved under `colift-experimental-board` is left untouched.
- Carried over as before: on the board, Undo does nothing visible after some edits (renaming, group status, several card fields), because the snapshot is taken after the change.
- Not checked: microphone input, real downloads and clipboard, image upload, touch devices, other browsers, hover states, animations, and a Netlify preview (nothing is pushed).

## 5. Results

| Check | Result |
|---|---|
| `npm run lint` | No errors, 5 warnings (`aria-selected` on buttons, as in the original markup) |
| `npm run typecheck` | Passed |
| `npm test` | 14 of 14 passed |
| `npm run build` | Passed |
