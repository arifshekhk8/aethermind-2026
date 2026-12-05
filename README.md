# TerraProof AI

**Satellite-supported agricultural credit assessment for Bangladesh’s tenant farmers.**

**Vibe_Developers · AM26-0112** · Aethermind 2026 National Innovation Challenge · Agriculture and Agritech, with a focus on financial inclusion.

[Open the live prototype](https://terraproof-aethermind-2026.vercel.app/) · [Choose a demo role](https://terraproof-aethermind-2026.vercel.app/signin.html) · [Follow the judge walkthrough](docs/product/demo-guide.md) · [Browse all 23 screens](#live-route-directory)

**Development status — Preliminary Round · Interactive Frontend Prototype.** The bilingual site uses fixed sample records, bundled maps and simulated decisions. The proposed satellite, AI, storage and lending services are design documentation.

## Live Demo — Actor Workspaces

**All seven actor workspaces are publicly accessible without authentication. No username or password is required to explore the preliminary prototype.**

| Actor or interface | Primary responsibility | Direct Vercel URL | Access | Public demo input |
| --- | --- | --- | --- | --- |
| Public Website | Project overview, plot timeline and demo entry | <https://terraproof-aethermind-2026.vercel.app/> | Public | — |
| Demo Login | Simulated sign-in form and workspace shortcuts | <https://terraproof-aethermind-2026.vercel.app/signin.html> | Public | — |
| Farmer Portal | View application status, instalments and alerts | <https://terraproof-aethermind-2026.vercel.app/portal.html#/farmer/status> | Public | — |
| Landowner Portal | Review and confirm the sample tenancy | <https://terraproof-aethermind-2026.vercel.app/portal.html#/landowner/confirm> | Public | Confirmation only · **246810** or **২৪৬৮১০** |
| Loan Officer Portal | Record sample applications, review evidence and compare repayment | <https://terraproof-aethermind-2026.vercel.app/portal.html#/officer/dashboard> | Public | — |
| Field Verifier Portal | Review EV-014 and record a sample finding | <https://terraproof-aethermind-2026.vercel.app/portal.html#/verifier/tasks> | Public | — |
| Supervisor Portal | Review a case and record an illustrative decision | <https://terraproof-aethermind-2026.vercel.app/portal.html#/supervisor/queue> | Public | — |
| Portfolio and Risk Manager Portal | Review district balances and replay flood exposure | <https://terraproof-aethermind-2026.vercel.app/portal.html#/portfolio/overview> | Public | — |
| Admin Portal | Review sample staff roles, model cards and audit events | <https://terraproof-aethermind-2026.vercel.app/portal.html#/admin/dashboard> | Public | — |

**246810 / ২৪৬৮১০** is a fictional code for the Landowner confirmation form. The role selector opens the corresponding demo view. The optional sign-in form accepts fictional inputs for demonstration.

Choose **Explore Demo** and stay in the same tab. Follow **Rahima Begum**, application **TP-0271**, plot **P-0456** in **Habiganj**, with a **0.27 ha** plot, **50%** tenant harvest share and **Tk 20,000** principal. The [judge walkthrough](docs/product/demo-guide.md) covers field task **EV-014**, the [fixed 8% sample scenarios](docs/product/demo-guide.md#illustrative-repayment) and all three supervisor outcomes.

## Contents

| Start here | Engineering | Submission |
| --- | --- | --- |
| [Overview](#overview) | [Current frontend](#current-frontend) | [Market and business model](#market-and-business-model) |
| [Live actor workspaces](#live-demo--actor-workspaces) | [Proposed system](#proposed-final-round-system) | [SDG alignment](#sdg-alignment) |
| [Live route directory](#live-route-directory) | [AI and data](#ai-and-data) | [Build roadmap](#proposed-build-roadmap) |
| [Workflow](#workflow) | [Local development and QA](#local-development-and-qa) | [Competition compliance](#competition-compliance) |
| [Documentation index](#documentation-index) · [Architecture index](docs/architecture/overview.md) | [Deployment](#deployment) | [Team and license](#team-and-license) |

## Overview

Tenant farmers can cultivate land they do not own or hold under a written lease. Gathering reliable cultivation, tenancy and repayment evidence takes staff time and can delay decisions near planting. IFPRI estimated that about 43% of farmers in its 2018–19 rural survey were sharecroppers. Bangladesh Bank reported a Tk 60,000 crore FY2026–27 agricultural and rural credit disbursement target. [IFPRI research](https://bangladesh.ifpri.info/files/2024/11/IFPRI_Food-Security-in-Bangladesh_Report_November-2024.pdf#page=51) · [Bangladesh Bank monitoring report](https://www.bb.org.bd/pub/monthly/agri_nonfarm/3%20publication%20september%202026.pdf#page=4)

TerraProof proposes combining multi-season satellite observations with tenancy and field evidence. Satellite signals support assessment of cultivation and season. Ownership, cultivator identity and tenure require separate evidence. Staff resolve unclear or overlapping claims, review a harvest-aligned repayment scenario and retain the credit decision.

| Proposed innovation | What the prototype shows |
| --- | --- |
| Sentinel-1 radar and Sentinel-2 optical cultivation history | Bundled plot images and selectable, fixed readings across three years |
| Calibrated uncertainty and **Adaptive Evidence Selection** | Three cases contrasting a boundary photo request, sufficient existing evidence and an overlapping claim |
| Same-season overlap review | Illustrative competing claims for staff review |
| Tenant-share-aware repayment | Low, expected and high harvest examples with fixed values |
| Flood balance exposure | Historical-style map replay with illustrative affected loan balances |
| Human oversight and traceability | Simulated decision dialogs and a tab-scoped audit trail |

### System context

**Diagram 1 · Product context.** Each actor can explore the mockup. Dashed links show integrations planned for the final-round design.

```mermaid
flowchart LR
    F["Farmer"] --> T["TerraProof AI"]
    L["Landowner"] --> T
    O["Loan officer"] --> T
    V["Field verifier"] --> T
    S["Supervisor"] --> T
    P["Portfolio and risk manager"] --> T
    A["Admin"] --> T
    EO["Satellite data provider — planned"] -.-> T
    T -.-> SMS["Notification gateway — planned"]
```

![Plot evidence screen on the deployed TerraProof prototype](docs/assets/screenshots/loan-officer-evidence.webp)

## Live route directory

The two public pages and 21 actor screens open directly on the production domain. Each workspace uses a page-specific hash route. [Route implementation and local links](docs/frontend-routes.md)

| Actor | Page | Purpose | Production URL | Access |
| --- | --- | --- | --- | --- |
| Public | Landing | Product overview, sample plot timeline and demo entry | <https://terraproof-aethermind-2026.vercel.app/> | Public |
| Public | Demo login | Sample form and seven workspace links | <https://terraproof-aethermind-2026.vercel.app/signin.html> | Public |
| Farmer | Status, payments and alerts | View the case, sample instalments and flood alert | <https://terraproof-aethermind-2026.vercel.app/portal.html#/farmer/status> | Public |
| Landowner | Tenancy confirmation | Review the tenancy and record a response | <https://terraproof-aethermind-2026.vercel.app/portal.html#/landowner/confirm> | Public |
| Loan Officer | Applications | Browse the Boro application register and deadlines | <https://terraproof-aethermind-2026.vercel.app/portal.html#/officer/dashboard> | Public |
| Loan Officer | New application | Record sample intake, consent, plot and tenancy terms | <https://terraproof-aethermind-2026.vercel.app/portal.html#/officer/application> | Public |
| Loan Officer | Plot evidence | Inspect observations and compare evidence cases | <https://terraproof-aethermind-2026.vercel.app/portal.html#/officer/evidence> | Public |
| Loan Officer | Repayment scenarios | Compare three prewritten harvest scenarios | <https://terraproof-aethermind-2026.vercel.app/portal.html#/officer/repayment> | Public |
| Loan Officer | Evidence tasks | Review evidence assignments and follow-up | <https://terraproof-aethermind-2026.vercel.app/portal.html#/officer/tasks> | Public |
| Field Verifier | Assigned tasks | Identify the priority visit and deadline | <https://terraproof-aethermind-2026.vercel.app/portal.html#/verifier/tasks> | Public |
| Field Verifier | Verification report | Record a sample finding and attach the bundled reference image | <https://terraproof-aethermind-2026.vercel.app/portal.html#/verifier/report> | Public |
| Supervisor | Review queue | Find cases by review status | <https://terraproof-aethermind-2026.vercel.app/portal.html#/supervisor/queue> | Public |
| Supervisor | Application details | Review evidence and instalment schedule | <https://terraproof-aethermind-2026.vercel.app/portal.html#/supervisor/detail> | Public |
| Supervisor | Credit decision | Record approval, decline or an evidence return | <https://terraproof-aethermind-2026.vercel.app/portal.html#/supervisor/decision> | Public |
| Portfolio & Risk Manager | Portfolio overview | Inspect district balances and a sample plot map | <https://terraproof-aethermind-2026.vercel.app/portal.html#/portfolio/overview> | Public |
| Portfolio & Risk Manager | Flood replay | Compare three fixed flood frames | <https://terraproof-aethermind-2026.vercel.app/portal.html#/portfolio/floods> | Public |
| Portfolio & Risk Manager | Flood exposure | Inspect sample affected loan balances | <https://terraproof-aethermind-2026.vercel.app/portal.html#/portfolio/exposure> | Public |
| Portfolio & Risk Manager | Lending targets | Compare illustrative targets and disbursement | <https://terraproof-aethermind-2026.vercel.app/portal.html#/portfolio/targets> | Public |
| Portfolio & Risk Manager | Analytics | Compare loan counts and evidence pathways | <https://terraproof-aethermind-2026.vercel.app/portal.html#/portfolio/analytics> | Public |
| Admin | Administration dashboard | Open model review, staff and audit work | <https://terraproof-aethermind-2026.vercel.app/portal.html#/admin/dashboard> | Public |
| Admin | Users and roles | Browse the roster and record the sample role change | <https://terraproof-aethermind-2026.vercel.app/portal.html#/admin/users> | Public |
| Admin | AI model monitoring | Review illustrative model cards and coverage | <https://terraproof-aethermind-2026.vercel.app/portal.html#/admin/models> | Public |
| Admin | Audit logs | Inspect sample and current-tab events | <https://terraproof-aethermind-2026.vercel.app/portal.html#/admin/audit> | Public |

## Workflow

**Diagram 4 · Proposed business workflow.** An officer reviews overlap and evidence quality, then obtains additional evidence when needed. The prototype rehearses these stages with fixed data.

```mermaid
flowchart TD
    A["Intake and farmer consent"] --> B["Tenancy confirmation and plot identification"]
    B --> C["Same-season overlap check and officer review"]
    C --> D["Satellite cultivation evidence and uncertainty"]
    D --> E{"Evidence sufficient for review?"}
    E -- "More evidence needed" --> F["Select and request additional evidence"]
    F --> G["Landowner response or field verification"]
    G --> D
    E -- "Sufficient" --> H["Tenant-share repayment scenario and officer recommendation"]
    H --> I["Supervisor decision"]
    I -- "Return for evidence" --> F
    I -- "Approve" --> J["Loan and portfolio monitoring"]
    I -- "Decline" --> K["Record reasons"]
    J --> K
    K --> L["Administrative audit"]
```

See the [actor permissions](docs/product/actor-roles.md), [loan sequence and demo states](docs/architecture/workflows.md) and [scenario and flood workflows](docs/architecture/workflows.md#tenant-share-repayment).

## Current frontend

**Diagram 2 · Implemented frontend.** Vercel serves static files. The browser renders the page and holds sample state for the tab.

```mermaid
flowchart LR
    H["Vercel static hosting"] --> B["Browser"]
    B --> P["index.html and signin.html"]
    B --> S["portal.html"]
    S --> R["main.js and routes.js"]
    R --> A["Actor page modules"]
    R <--> ST["session.js and browser sessionStorage"]
    A --> U["Shared UI and fixed sample records"]
    P --> D["Bundled CSS, maps, charts and Anek Bangla"]
    U --> D
```

| Layer | Implemented |
| --- | --- |
| Presentation | HTML, custom CSS and locally bundled Anek Bangla |
| Behavior | Vanilla JavaScript ES modules, hash navigation, browser forms, Canvas 2D timeline on the landing page, CSS bars and static WebP maps |
| State | Tab-scoped session state with an in-memory fallback |
| Hosting | Vercel static output, packaged by a dependency-free Node.js script |

The prototype supports bilingual navigation, sample intake and tenancy confirmation, multiple evidence paths, scenario switching, supervisor decisions and flood replay. There is no account verification, server persistence, trained model or live satellite feed in this stage. [Frontend architecture](docs/architecture/frontend.md) · [Limitations](docs/engineering/limitations.md)

## Proposed final-round system

> **Proposed architecture — implementation reserved for the authorized final-round development period.**

**Diagram 3 · System containers.** The API would own access and application workflows. An asynchronous worker would handle geospatial processing and evidence outputs.

```mermaid
flowchart LR
    UI["Frontend and staff workspace"] --> API["FastAPI service and authorization"]
    API --> PG[("PostgreSQL and PostGIS")]
    API --> Q["Redis task queue"]
    API --> OBJ[("Private object storage")]
    Q --> W["Satellite and evidence worker"]
    EO["Copernicus satellite products"] --> W
    W --> INF["Model inference and uncertainty"]
    INF --> PG
    W --> OBJ
    API --> N["Notification gateway"]
    API --> AUD["Audit and monitoring"]
```

Proposed stack includes Python and FastAPI for services, PostgreSQL/PostGIS for cases and geometry, Redis and workers for asynchronous jobs, private object storage for evidence, and versioned model outputs. See [container responsibilities and technology choices](docs/architecture/proposed-system.md), [conceptual domain relationships](docs/architecture/domain-model.md) and [security, privacy and human oversight](docs/architecture/security-and-privacy.md).

## AI and data

### Satellite and AI processing pipeline

**Diagram 7 · Proposed evidence pipeline.** Radar and optical observations would be prepared per plot, checked for quality and reviewed with uncertainty.

```mermaid
flowchart LR
    S1["Sentinel-1 radar"] --> TS["Prepare plot time series"]
    S2["Sentinel-2 optical"] --> TS
    G["Plot geometry"] --> TS
    TS --> Q["Quality checks and features"]
    Q --> C["Cultivation and season classification"]
    Q --> P["Productivity and flood indicators"]
    C --> U["Calibration and uncertainty"]
    U --> E["Evidence assessment"]
    P --> E
    E --> R["Human review"]
```

### Adaptive Evidence Selection

**Diagram 8 · Proposed decision flow.** Staff review the recommended next check and reassess the case with the resulting evidence. Uncertainty can trigger further review.

```mermaid
flowchart TD
    A["Cultivation observations and model confidence"] --> B["Assess uncertainty and plot quality"]
    B --> C{"Sufficient evidence?"}
    C -- "Yes" --> D["Officer reviews evidence"]
    C -- "No" --> E["Rank evidence by information value, cost and planting urgency"]
    E --> F["Photo, tenancy confirmation, attestation or field visit"]
    F --> G["Officer reviews and records new evidence"]
    G --> B
```

The [AI architecture](docs/architecture/ai-architecture.md) defines M1–M8 and R1, the expected dependencies and a proposed evaluation strategy. The [data source registry](docs/research/data-sources.md) distinguishes bundled examples from research references and proposed integrations, including access and licensing terms.

## Local development and QA

Clone the official repository with an authorized GitHub account while it remains private. From its root, use a static server.

```sh
git clone https://github.com/arifshekhk8/aethermind-2026.git
cd aethermind-2026
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/) and follow the [local route directory](docs/frontend-routes.md). Run `node scripts/build-static.mjs` to package the static output. Preview `dist` with the same server's `--directory dist` option. No package installation is required for the frontend. Browser verification covers all signed-out routes, bilingual layouts, the evidence-to-decision journey and route-specific rendering. [Local development](docs/engineering/local-development.md) · [Test evidence and scope](docs/engineering/testing.md)

## Deployment

### Current static deployment

**Diagram 14a · Current deployment.** The tracked build script packages the three documents and bundled assets. The public origin serves those files to the browser.

```mermaid
flowchart LR
    M["Verified main checkout"] --> S["Static packaging to dist"]
    S --> V["Vercel static deployment"]
    V --> B["Signed-out browser"]
```

### Proposed service deployment

**Diagram 14b · Proposed deployment.** Future services and restricted storage would run behind a separate application boundary.

```mermaid
flowchart LR
    B["Browser and frontend hosting"] --> A["Application service"]
    A --> W["Worker service and queue"]
    A --> G[("Geospatial storage")]
    A --> O[("Private evidence storage")]
    W --> G
    W --> O
    A --> M["Monitoring"]
    W --> M
```

Production is on the existing [Vercel domain](https://terraproof-aethermind-2026.vercel.app/). The verified release used the CLI from a clean `main` checkout. [Release process and production verification](docs/architecture/deployment.md)

## Market and business model

Banks and MFIs are the proposed buyers. Branch teams would operate the workflow. Tenant and small farmers are the intended beneficiaries. The planning model projects **about Tk 97 crore TAM**, **Tk 41 crore SAM** and an **illustrative Tk 2 crore year-three SOM** under stated volume and usage assumptions. [Market assumptions and alternatives](docs/research/market-research.md)

The proposed price is **Tk 150–200 per assessment** plus **Tk 10–15 per active loan per month** for monitoring. The proposed Boro 2027 pilot would evaluate verification effort, costs and willingness to pay at one bank or MFI branch. [Pricing, pilot and scaling](docs/research/business-model.md)

## SDG alignment

The primary target is **2.3**, including the income of small-scale food producers. **2.3.2** is the official income indicator. Supporting targets **1.4**, **5.a**, **8.10** and **1.5** address economic and financial access, women’s economic rights, banking access and resilience to shocks. [UN Sustainable Development Goals](https://sdgs.un.org/goals) · [Pilot measures and limitations](docs/research/sdg-alignment.md)

## Proposed build roadmap

**Diagram 16 · Authorized final-round plan.** The published build window is **11 December 2026 at 12:00 PM to 20 December at 11:59 PM**, Bangladesh time.

```mermaid
flowchart LR
    A["Days 1–2: Service and data foundations"] --> B["Days 3–4: Satellite evidence and classification"]
    B --> C["Days 5–6: Uncertainty and evidence selection"]
    C --> D["Days 7–8: Verification, scenarios and flood review"]
    D --> E["Days 9–10: Integration, tests, deployment and rehearsal"]
```

[Milestones, dependencies and fallbacks](docs/engineering/implementation-roadmap.md)

## Competition compliance

The Round 1 repository contains a static frontend, sample data and documentation. Future services and data structures are conceptual. The [official rulebook](https://media.aethermind.bracucc.org/Aethermind%202026%20Official%20Rulebook.pdf) sets the Round 1 artifacts, build window, public repository and AI disclosure requirements. The [submission checklist](docs/competition/submission-checklist.md) tracks signed-out repository access and pitch artifacts.

Claude through Claude Code and OpenAI Codex supported research, planning, frontend development and refinement, debugging, documentation and QA. The frontend uses locally bundled Anek Bangla and no external runtime data API. Mermaid is used for architecture diagrams, Edge for previews and screenshots, Node.js for static packaging and Python for the local preview example. The interface labels AI-assisted maps. The reviewed local pitch exports show labelled AI-generated scenes and FFmpeg encoding metadata. The visual-generation and narration tools still need confirmation. [AI disclosure](docs/competition/ai-disclosure.md) · [Third-party notices](THIRD_PARTY_NOTICES.md)

## Documentation index

| Area | Documents |
| --- | --- |
| Architecture | [Diagram index](docs/architecture/overview.md) · [Frontend](docs/architecture/frontend.md) · [Proposed system](docs/architecture/proposed-system.md) · [Workflows](docs/architecture/workflows.md) · [AI](docs/architecture/ai-architecture.md) · [Domain model](docs/architecture/domain-model.md) · [Security and privacy](docs/architecture/security-and-privacy.md) · [Deployment](docs/architecture/deployment.md) |
| Product | [Problem and solution](docs/product/problem-and-solution.md) · [Actor roles](docs/product/actor-roles.md) · [Demo guide](docs/product/demo-guide.md) · [Visual walkthrough](docs/product/visual-walkthrough.md) · [Local route directory](docs/frontend-routes.md) |
| Research | [Market](docs/research/market-research.md) · [Business model](docs/research/business-model.md) · [Data sources](docs/research/data-sources.md) · [SDG alignment](docs/research/sdg-alignment.md) |
| Engineering | [Local setup](docs/engineering/local-development.md) · [Testing](docs/engineering/testing.md) · [Limitations](docs/engineering/limitations.md) · [Roadmap](docs/engineering/implementation-roadmap.md) |
| Competition | [Rulebook compliance](docs/competition/rulebook-compliance.md) · [Submission checklist](docs/competition/submission-checklist.md) · [AI disclosure](docs/competition/ai-disclosure.md) |
| Repository | [Contributing](CONTRIBUTING.md) · [Security reporting](SECURITY.md) · [Third-party notices](THIRD_PARTY_NOTICES.md) |

### Repository structure

```text
aethermind-2026/
├── index.html, signin.html, portal.html   Static entry points
├── assets/
│   ├── css/                              Shared and page styles
│   ├── fonts/                            Anek Bangla and its license
│   ├── js/                               Public scripts and portal modules
│   └── maps/                             Illustrative map frames
├── docs/                                 Architecture, product, research and submission
├── scripts/build-static.mjs               Copies runtime files to dist/
├── vercel.json                           Static build settings
├── CONTRIBUTING.md, SECURITY.md           Repository practices
└── LICENSE, THIRD_PARTY_NOTICES.md         Code license and asset notices
```

## Team and license

| Team member | Program | Institution |
| --- | --- | --- |
| Md. Meherab Hossain Talukder · Team Leader | Computer Science and Engineering | International University of Business Agriculture and Technology |
| Md Arif Shekh | Computer Science and Engineering | International University of Business Agriculture and Technology |
| Saikat Mondal | Computer Science and Engineering | International University of Business Agriculture and Technology |
| Irin Khatun | Accounting and Information Systems | Jagannath University |

The repository is licensed under the [MIT License](LICENSE). [Third-party notices](THIRD_PARTY_NOTICES.md) identifies separately licensed resources.
