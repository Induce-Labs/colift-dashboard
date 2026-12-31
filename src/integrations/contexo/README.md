# Contexo integration

Not implemented yet. Memory is powered by Contexo, a separate repository with its own backend, database and MCP server. Do not rebuild any of it here.

This folder will hold the typed, server-only API client, its types and services.

- Base the types on Contexo's OpenAPI description.
- Contexo does not trust a Colift session. Keep its credentials server-side and separate.
- Do not add a proxy route until Colift can authenticate the caller.
