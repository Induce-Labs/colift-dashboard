# Domain boundaries

- A domain or feature imports from itself, `@/core`, `@/shared` and `@/integrations`.
- It never imports another domain or feature.
- Others import only its `index.ts`, or `manifest.ts` for plain metadata.
- `core`, `shared` and `integrations` never import a domain or feature.
- Route files in `app/` compose screens and hold no business logic.
- `app/(workspace)/_registry.ts` is the one place that lists every module.

When two modules need to talk, define a type in `src/shared/types`, let one implement it and pass it in from `app/`.

`npm run lint` enforces these rules and rejects circular imports. Add a new module to `MODULES` in `eslint.config.mjs`.

Modules do not need identical internals. Add only the folders you use.
