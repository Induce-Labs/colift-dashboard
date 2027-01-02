# Contexo integration

Memory is powered by Contexo, a separate repository with its own backend, database and MCP server. Do not rebuild any of it here. This folder is the server-only client.

## How it works

1. `/api/contexo/login` sends the person to Contexo's sign-in server (OAuth authorization code with PKCE).
2. `/api/contexo/callback` exchanges the code. Tokens stay in an encrypted, HttpOnly cookie that only this server can read.
3. The routes in `app/api/contexo` call Contexo's REST API as that person. Contexo enforces what they can see.
4. ChatGPT and Claude connect to Contexo's MCP server directly. Memory MCP only changes what they may read.

Signing out revokes the refresh token at Contexo and deletes the cookie even if that fails. An access token already issued stays valid until it expires.

Contexo accepts this app's token only on the routes `client.ts` calls. A new call needs adding to `APP_ROUTES` in Contexo.

A save without a Collection goes into `General`, because AI apps only see items that are in a Collection.

Added Items, Collections and Memory MCP use Contexo when it is configured. Without settings they keep the sample data, and the other Memory pages always do.

## Settings

See `.env.example`. They are needed at build time too: the Memory pages are built knowing whether Contexo is on.

On the Contexo side, set `REST_OAUTH_AUDIENCE` and `REST_OAUTH_CLIENT_IDS=colift` on the API, set `CONTEXO_REST_OAUTH_AUDIENCE` (same value) on the web app, and register the client with `apps/web/scripts/register-colift-client.mjs`.

## Not covered yet

File and image uploads, renaming, editing a Collection, and search across more than ten Collections.
