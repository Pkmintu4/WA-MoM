# Agentic WhatsApp PM Workspace

Production-style React dashboard for monitoring Master AI parsing, WhatsApp slave-agent routing, and the central task ledger.

## Layer structure

```
src/
├── main.tsx               # Composition root (uses `router/AppRouter`)
├── hooks/
│   └── useDashboardState.js   # State + dispatch simulation
├── data/
│   ├── mockData.js            # Initial team & tasks
│   └── domainConfig.js        # Domain icons & colors
├── utils/
│   └── taskUtils.js           # IDs, metrics, formatting
└── components/
    ├── layout/StatusHeader.jsx
    ├── ingestion/MeetingIngestionPanel.jsx
    ├── router/WhatsAppRouterPanel.jsx
    ├── ledger/TaskLedger.jsx, TaskRow.jsx
    └── ui/                    # Badges, metrics, pulsing dot
```

## Run locally

```bash
cd whatsapp-agent-dashboard
npm install
npm run dev
```

Open the URL shown in the terminal (typically http://localhost:5173).

## Try it

Paste bullet-point meeting minutes in the left panel and click **Dispatch to AI Agents**. After the loading state, new tasks appear in the ledger and the matching owner may show an active WhatsApp session badge.
