# AI Voice Receptionist — Interactive Portfolio Showcase

[Live Demo](https://ai-voice-receptionist-beta-two.vercel.app/) · [Workflow JSON](workflows/vapi-call-logger-demo.json) · [Workflow Guide](docs/workflow-guide.md)

An anonymized portfolio adaptation of a hospitality AI receptionist, originally developed through Clannco.

## Explore the demo
- **Dashboard:** call KPIs, a seven-day activity chart, call outcome breakdown, searchable and filterable records, and expandable transcripts.
- **Automation:** inspect the reconstructed workflow nodes, simulate completed-call events, inspect normalized sheet rows and simulated mail alerts, and download the importable n8n demo.
- **Voice agent:** original model, transcriber and voice provider settings (as observed in the Vapi dashboard), an anonymized prompt, and fictional scripted sample conversations.
- **End-to-end demonstration:** choose a sample conversation, process it through the automation simulation, and see the added record reflected in the dashboard.

All data and external operations in the hosted demonstration are simulated. No calls are placed, emails sent, or real spreadsheets accessed. Simulated records are kept only for the current browser session; reloading resets them.

## Original integration and reconstructed demo

```mermaid
flowchart TD
 A[Vapi completed call] --> B[n8n event processing]
 B --> C{Team follow-up?}
 C -->|Yes| D[Gmail alert]
 C -->|No| E[Google Sheets log]
 D --> E
 E --> F[Dashboard]
```

The original project used Vapi, n8n, Gmail and Google Sheets. The n8n workflow in this repository was reconstructed from the original project conversation; it uses a manual trigger, fictional events and simulated output nodes. It is not a recovered production export. The hosted React visualization reproduces the same normalization and routing behavior without connecting to n8n or Vapi. Reservation confirmation, live audio and real recordings are not included.

| Component | Technology |
|---|---|
| Frontend | React, Vite, JavaScript, Lucide |
| Original voice assistant | Vapi, Soniox, ElevenLabs |
| Original workflow | n8n, Gmail, Google Sheets |
| Portfolio demo hosting | Vercel |

## Run locally

Node.js 22+ and npm:

```bash
npm install
npm run dev
npm test
npm run build
```

The browser simulation is tested against the reconstructed workflow's normalization code. The n8n runtime import has not been verified. See [workflow documentation](docs/workflow-guide.md) for the demo and proposed live integration steps.

Built by Nandini Agnihotri · [LinkedIn](https://www.linkedin.com/in/nandini-agnihotri-0a5b981b6/) · [Clannco](https://clannco.com/)
