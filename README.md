# AI Voice Receptionist — Call Analytics Dashboard
[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Dashboard-2ea44f?style=for-the-badge&logo=vercel&logoColor=white)](https://ai-voice-receptionist-beta-two.vercel.app/)

A portfolio adaptation of a hospitality voice receptionist dashboard, built with React. It presents synthetic call logs and illustrates how a front-of-house team can monitor AI-assisted conversations.

## Demonstration

- Total calls and calls today
- Average call duration
- Missed or short calls (heuristic: under five seconds or matching summary text)
- Search by caller label, summary, or transcript
- Expandable transcripts
- Responsive layout and manual refresh

All call entries are fictional. Recordings, private identifiers, and live customer-data connections have been removed. Refresh reloads local demo fixtures rather than fetching live calls.

## Technologies

| Component | Technology |
|---|---|
| Dashboard | React, JavaScript (JSX), Vite, Lucide |
| Original voice receptionist | Vapi |
| Original automation tools | n8n |
| Original dashboard data source | Google Sheets |

The repository contains the dashboard demonstration, not a working telephony backend. Vapi and n8n configurations have not yet been recovered or included.

## Run locally

Prerequisites: Node.js 22 or later, npm.

```bash
npm install
npm run dev
```

Open the local URL displayed in your terminal.

```bash
npm test
npm run build
npm run preview
```

## Architecture

The demonstration is implemented as:

```mermaid
flowchart LR
  A[Local synthetic call records] --> B[React dashboard]
  B --> C[KPIs and searchable call logs]
  B --> D[Expandable fictional transcripts]
```

A possible integration architecture is described in [docs/integration.md](docs/integration.md). It is conceptual, not a verified export of the original workflow.

## Project files

- `src/Dashboard.jsx`: dashboard UI, filtering and KPI calculations
- `src/demoCalls.js`: synthetic call fixtures
- `src/main.jsx`: application entry point
- `test/demoCalls.test.js`: fixture tests

## Privacy and scope

This version has no live client data, real phone numbers, recording URLs, sheet identifiers, API credentials, or webhooks. Do not insert such information into a public frontend. A production deployment should use authenticated server-side access and appropriate handling of recordings and transcripts.

Built as a portfolio demonstration by Nandini Agnihotri. Publish only with permission to share the underlying adapted code.
