# Integrations

Contexo is implemented. The others are not.

| Integration | Where | Rule |
|---|---|---|
| Contexo (powers Memory) | `src/integrations/contexo` | Server-only typed client. Contexo stays in its own repository. |
| COCO | `src/integrations/coco` | Domains publish capabilities. COCO never touches their storage or databases. |
| Domain APIs | `src/domains/<name>/api` | Stay in the domain unless a second domain needs them. |

Route handlers in `app/api` authenticate, authorise and delegate.

## Environment variables

Contexo's are listed in `.env.example`. When adding one:

- Prefix it with the module: `SEO_`, `CONTEXO_`.
- Use `NEXT_PUBLIC_` only for values that are safe for anyone to see.
- Add it, with no real value, to `.env.example` and to the module README.
- Set it in Netlify. Never commit `.env` files.
