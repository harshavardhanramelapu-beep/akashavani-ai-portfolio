<p align="center"><img src="assets/logo.png" width="90" alt="Akashavani AI"></p>

# Akashavani AI | Developer Portfolio

**Multilingual voice automation for Indian businesses.**

Akashavani is a startup project focused on reducing missed business enquiries, helping teams qualify new leads and organize follow-ups. This curated public portfolio is a deliberately isolated demonstration, not the private production application or its history.

[Live product website](https://akashavani.onrender.com/welcome) | [Walkthrough](docs/walkthrough.md)

## Three workflows, one business problem

| Product | Real-world use case | Portfolio simulation |
| --- | --- | --- |
| AI Receptionist | A hotel receives a room or event enquiry while staff are busy. | Captures a fictional enquiry and creates a follow-up. |
| Instant Leads | A coaching centre receives a course enquiry from a web form. | Checks permission, records the lead and simulates qualification. |
| Bulk Campaigns | A business needs to follow up with an eligible contact list. | Simulates an opted-in list; skips opt-outs and missing consent. |

## Portfolio demo screenshots

![Akashavani portfolio simulator - fictional review data](assets/portfolio-demo.png)

![Instant Leads simulation](assets/instant-leads.png)

![Bulk Campaigns simulation](assets/bulk-campaigns.png)

Screenshots of the runnable portfolio simulation, not the production interface.

## Try it locally

Open `index.html` directly in a browser. No signup, API keys, installation, database, internet, or payments are required. Select a workflow and run the simulation to see synthetic outcomes. A reset button restores the initial state.

```sh
node --test workflow.test.mjs
npm run build
```

Tests run on Node.js 24 (no third-party dependencies). The outcome-to-lead-status mapping is adapted from the product's existing simulation logic; the portfolio UI is purpose-built for a safe demonstration.

## System design

```mermaid
flowchart LR
  A[Business enquiry] --> B[Workflow intake]
  B --> C{Permission and eligibility}
  C -->|Eligible| D[Voice / simulation adapter]
  C -->|Not eligible| E[Skipped]
  D --> F[Outcome classification]
  F --> G[Lead and follow-up dashboard]
```

The private product uses React, TypeScript, Node.js, PostgreSQL, and telephony adapters. This public demo showcases the concept using a portable HTML/CSS/JavaScript interface with a pure workflow module and reproducible tests. No actual telephony or integration tokens are included.

## Engineering decisions

- A deterministic simulation lets reviewers see the flow without contacting real people.
- Missing consent and explicit opt-outs are blocked before simulated outbound handling.
- Duplicate sample records are skipped.
- Outcomes become staff-facing lead statuses and follow-up actions.
- The public artifact uses fictional contacts only and does not expose the production backend, billing, credentials, customer records, or private commit history.

## Files

- `index.html` - interactive product walkthrough
- `style.css` - responsive portfolio UI
- `workflow.js` - simulation and outcome mapping
- `ui.js` and `demo.js` - UI source and offline bundle
- `workflow.test.mjs` - focused regression tests
- `docs/walkthrough.md` - explanation and sample scenarios

## About

Built to demonstrate a real startup idea, engineering judgment and safe-by-default workflow design. This is a portfolio edition, not a claim of open-source licensing for the commercial product. All sample records and results in this repository are fictional.
