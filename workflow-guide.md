# Hospitality AI receptionist — reconstructed n8n workflow

This is a portfolio reconstruction based on the original project conversation. It is not an export from the original n8n Cloud instance. No original client data, sheet IDs, webhook endpoints, credentials, phone numbers, or recordings are included.

## Run the demonstration

1. In n8n, create/open a workflow and select Import from File in the workflow menu.
2. Import `vapi-call-logger-demo.json`.
3. Run the manual trigger. Leave the workflow inactive; no external services are needed.
4. Inspect both simulated spreadsheet append nodes and the simulated Gmail alert.

Expected: four fictional incoming events, three completed-call rows, one simulated staff alert and two standard call rows. Durations are 72, 140 and 17 seconds. The started event is discarded. Dates and times are UTC. The code nodes were exercised locally with the supplied fixtures; the workflow has not been executed in n8n.

## Original design and demonstrated scope

The project conversation records a Vapi end-of-call webhook, a conditional branch to Gmail, and Google Sheets logging. The user confirmed the escalation email worked. The transcript also records duration-calculation problems, date-formatting troubleshooting, and recording authentication issues. A later reservation extraction workflow was discussed but not confirmed complete. These are not presented as finished features.

```mermaid
flowchart LR
  A[Vapi end-of-call report] --> B[n8n webhook]
  B --> C[Filter and normalize]
  C --> D{Team mention?}
  D -->|Yes| E[Staff email alert]
  D -->|No| F[Append call log]
  E --> F
  F --> G[Protected Google Sheets]
  G --> H[Authenticated backend]
  H --> I[React dashboard]
```

This diagram reflects the original workflow plus recommended security hardening; the authenticated backend is proposed, not recovered. The downloadable demo simulates Gmail and Sheets with Code nodes.

## Mapping

| Spreadsheet column | Source / rule |
| --- | --- |
| Date / Time | Call start, fallback to call end; UTC |
| Caller Number | call.customer.number, fallback to customer.number |
| Duration | durationSeconds, fallback to endedAt - startedAt in seconds |
| Summary | analysis.summary or summary |
| Transcript | artifact.transcript or transcript |
| Recording URL | intentionally blank in demo |

The original routing used a transcript contains "team" check. The reconstruction uses a case-insensitive whole-word match; this is a simple heuristic, not a guaranteed intent classifier.

## Production adaptation (not part of the runnable demo)

- Replace the manual/synthetic input nodes with an authenticated POST Webhook node. Configure Vapi's end-of-call reports using an authenticated server URL.
- Confirm event field paths against a redacted real sample and handle unexpected events and duplicate call IDs.
- Replace the simulated alert with Gmail Send a message using privately configured credentials and an authorized recipient.
- Replace the simulated append nodes with Google Sheets Append Row operations using a privately configured spreadsheet and a seven-column header. Store dates as plain ISO text and duration as numeric seconds. Prefer independent logging before notification or use error handling so failed email delivery cannot lose a call log.
- Retain call IDs for deduplication and apply consent/access/retention controls.
- Never publish a real call log sheet or direct recording links. The portfolio dashboard remains a separate synthetic frontend demo.
- Test with synthetic records, then authorized isolated test data before publishing any live webhook.

Reservation extraction and recording playback are future work and not included.
