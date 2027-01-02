# Authentication

**Only Memory has sign-in**, through Contexo when it is configured (see `src/integrations/contexo`). There are no workspaces or roles, and all other data is in the visitor's browser.

Rules for when it is built:

- One central sign-in and workspace context in `src/core`. Domains consume it and never build their own.
- Every backend validates authorisation itself. Frontend permission checks only control what is shown.
- Contexo and other services do not trust a Colift session. Their credentials are separate and stay on the server.
- Login and signup routes go in an `app/(auth)` route group, added with the implementation.
