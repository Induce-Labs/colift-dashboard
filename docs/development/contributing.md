# Contributing

## Set up

Requires Node.js 22.

```
npm install
npm run dev
```

Open http://localhost:4173 for the current dashboard, or http://localhost:4173/memory for the new shell.

## Ownership

Each folder under `src/domains` has one owner, listed in `.github/CODEOWNERS`. The platform team reviews `app/`, `src/core`, `src/shared`, `src/integrations` and configuration.

## Branches and pull requests

- Branch from the latest `main`: `feature/<module>-<topic>`, for example `feature/seo-rank-table`.
- Keep branches short-lived. Do not push to `main`.
- Run `npm run check` and `npm run build`, then open a pull request and fill in the template.
- Open the Netlify deploy preview before merging.

A repository admin should protect `main` and require the CI check.

## Dependencies

Ask the platform team before adding one, and explain why the existing tools are not enough. Commit `package-lock.json`. Do not add another UI library.

## Tests

Put a module's tests in `src/<module>/tests/*.test.ts` and run them with `npm test`. Repository-wide checks live in `tests/`. There are no browser tests yet, so check screens by hand.
