
# AI Voice Receptionist & Call Analytics Dashboard

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Dashboard-2ea44f?style=for-the-badge&logo=vercel)](https://ai-voice-receptionist-beta-two.vercel.app/)

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react)
![n8n](https://img.shields.io/badge/n8n-EA4B71?style=flat-square&logo=n8n&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

## Overview

An AI-powered hospitality receptionist project designed to streamline guest inquiries, automate call logging, and provide staff with actionable call analytics.

Originally developed for a hospitality client through Clannco.

This repository contains an anonymized React dashboard and a reconstructed n8n workflow using synthetic data.

## Features

### AI Receptionist — Original Implementation

- Conversational AI using Vapi
- Natural voice interactions
- Restaurant and guest inquiries
- Verbal reservation requests
- Escalation to staff when assistance is required

### Automation Workflow — Portfolio Demonstration

- Processing end-of-call events
- Filtering incomplete call events
- Extracting call summaries and transcripts
- Calculating call duration
- Conditional staff escalation
- Simulated Gmail alerts and Google Sheets logging

### Analytics Dashboard

- Total and daily call metrics
- Average call duration
- Missed-call monitoring
- Searchable call history
- Expandable call transcripts
- Responsive user interface

## System Architecture

The following diagram illustrates the original integration design. External integrations are simulated in the portfolio workflow.

```mermaid
flowchart TD
    A[Guest Call] --> B[Vapi AI Receptionist]
    B --> C[End-of-Call Webhook]
    C --> D[n8n Workflow]
    D --> E[Filter and Normalize Call Data]
    E --> F{Staff Follow-up Required?}
    F -->|Yes| G[Gmail Alert]
    F -->|No| H[Google Sheets]
    G --> H
    H --> I[Call Analytics Dashboard]
```

## Tech Stack

| Technology | Purpose |
|---|---|
| Vapi | Original conversational AI platform |
| n8n | Workflow automation |
| ElevenLabs | Original voice synthesis |
| Soniox | Original speech recognition |
| Gmail | Staff escalation |
| Google Sheets | Original call data storage |
| React | Dashboard frontend |
| Vite | Development and build tooling |
| Vercel | Dashboard deployment |

## Automation Workflow

The reconstructed workflow is available as an importable n8n JSON file.

- [Workflow JSON](workflows/vapi-call-logger-demo.json)
- [Workflow setup guide](docs/workflow-guide.md)
- [Integration architecture](docs/integration.md)

The workflow uses fictional call events and simulates external service operations without requiring API credentials.

The JavaScript logic has been tested locally. Full n8n runtime validation is pending.

## Installation

```bash
npm install
npm run dev
```

Open the localhost URL displayed in your terminal.

## Testing and Build

```bash
npm test
npm run build
```

## Privacy and Demonstration Scope

This repository contains synthetic data only. All client identifiers, customer information, private endpoints, credentials and real recordings have been excluded.

The live dashboard is a standalone frontend demonstration. It does not connect to a production voice assistant or client spreadsheet.

Structured reservation automation and authenticated recording playback are outside the current demo scope.

## Author

**Nandini Agnihotri**

Co-founder at Clannco | AI Automation & Software Development

[LinkedIn](https://www.linkedin.com/in/nandini-agnihotri-0a5b981b6/) | [Clannco](https://clannco.com/)
