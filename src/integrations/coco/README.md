# COCO integration

Not implemented yet. No chatbot, orchestration or MCP.

This folder will define the capability contract (name, input and output schema, required permission, handler) that domains publish through their `index.ts`.

- COCO calls published capabilities through authorised APIs.
- COCO never reads a domain's database, storage or internal files.
