# Possible integration architecture

The original project used Vapi, n8n and Google Sheets. Its full workflow is not currently available. The following is a proposed architecture, not a recovered configuration or tested integration.

```mermaid
flowchart TD
  A[Caller] --> B[Vapi voice assistant]
  B --> C[Authenticated call event webhook]
  C --> D[n8n workflow]
  D --> E[Validate and normalize event]
  E --> F[Protected call log]
  E --> G[Staff escalation when needed]
  F --> H[Authenticated backend API]
  H --> I[React dashboard]
```

## Future implementation
- Recover permitted Vapi and n8n configuration or build separately labeled demo versions.
- Verify webhook authentication and event schemas.
- Use a protected datastore, with secrets held server side.
- Add consent and retention controls for recordings/transcripts.
- Validate the workflow end-to-end using synthetic events.

The dashboard in this repository does not call these services.
