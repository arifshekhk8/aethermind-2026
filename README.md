# TerraProof AI

**Vibe_Developers · AM26-0112** · Aethermind 2026 National Innovation Challenge · Agriculture and Agritech

TerraProof AI is a proposed satellite-supported, uncertainty-aware agricultural credit assessment platform for Bangladesh’s tenant farmers and sharecroppers. It addresses the difficulty of collecting reliable cultivation, tenancy and repayment evidence by combining satellite observations, targeted verification and harvest-aligned repayment scenarios. Lending staff retain responsibility for credit decisions.

**Adaptive Evidence Selection** recommends the next check when evidence is incomplete. It weighs current uncertainty, the expected information value and cost of each check, and the time left before planting.

**Academic prototype.** The bilingual website uses fixed sample records, bundled maps and simulated decisions. No real loans or financial transactions are processed. Satellite processing, AI services and lending infrastructure remain proposed.

## Live Demo

| Interface | Purpose | Live Deployment |
| --- | --- | --- |
| Public Website | Project overview, plot timeline and demo entry | <https://terraproof-aethermind-2026.vercel.app/> |
| Demo Login | Simulated sign-in form and workspace shortcuts | <https://terraproof-aethermind-2026.vercel.app/signin.html> |
| Farmer Portal | View application status, instalments and alerts | <https://terraproof-aethermind-2026.vercel.app/portal.html#/farmer/status> |
| Landowner Portal | Review and confirm the sample tenancy | <https://terraproof-aethermind-2026.vercel.app/portal.html#/landowner/confirm> |
| Loan Officer Portal | Record sample applications, review evidence and compare repayment | <https://terraproof-aethermind-2026.vercel.app/portal.html#/officer/dashboard> |
| Field Verifier Portal | Review EV-014 and record a sample finding | <https://terraproof-aethermind-2026.vercel.app/portal.html#/verifier/tasks> |
| Supervisor Portal | Review a case and record an illustrative decision | <https://terraproof-aethermind-2026.vercel.app/portal.html#/supervisor/queue> |
| Portfolio and Risk Manager Portal | Review district balances and replay flood exposure | <https://terraproof-aethermind-2026.vercel.app/portal.html#/portfolio/overview> |
| Admin Portal | Review sample staff roles, model cards and audit events | <https://terraproof-aethermind-2026.vercel.app/portal.html#/admin/dashboard> |

All seven workspaces open directly without authentication and provide internal navigation to their screens. No username or password is required. The Demo Login role selector opens simulated workspaces without enforcing permissions.

**Demo OTP** — `246810` is the fictional code for the Landowner tenancy confirmation form. The form also accepts Bangla numerals (`২৪৬৮১০`). The code has no sign-in function.

[Judge walkthrough](docs/product/demo-guide.md) · [Complete 23-screen route inventory](docs/frontend-routes.md#production-routes)

## Submission Materials

| Material | Access |
| --- | --- |
| Live frontend prototype | [Open the public Vercel deployment](https://terraproof-aethermind-2026.vercel.app/) |
| Official GitHub repository | [arifshekhk8/aethermind-2026](https://github.com/arifshekhk8/aethermind-2026) · Private, requires authorized GitHub access |

The [submission checklist](docs/competition/submission-checklist.md) tracks the public pitch deck, pitch video and repository access requirements.

## Contents

| Product | Engineering | Submission |
| --- | --- | --- |
| [Live Demo](#live-demo) | [Current frontend](#current-frontend) | [Submission Materials](#submission-materials) |
| [Problem and proposed solution](#problem-and-proposed-solution) | [Proposed system](#proposed-final-round-system) | [Market and business model](#market-and-business-model) |
| [Core innovations](#core-innovations) | [AI and data](#ai-and-data) | [SDG alignment](#sdg-alignment) |
| [System context and workflow](#workflow) | [Technology stack](#technology-stack) | [Competition compliance](#competition-compliance) |
| [Documentation index](#documentation-index) | [Local development and QA](#local-development-and-qa) · [Deployment](#deployment) | [Repository structure](#repository-structure) |
| [Team and license](#team-and-license) | [Proposed build roadmap](#proposed-build-roadmap) | |

## Problem and proposed solution

Tenant farmers can cultivate land they do not own or hold under a written lease. Gathering reliable cultivation, tenancy and repayment evidence takes staff time and can delay decisions near planting. IFPRI estimated that about 43% of farmers in its 2018–19 rural survey were sharecroppers. Bangladesh Bank reported a Tk 60,000 crore FY2026–27 agricultural and rural credit disbursement target. [IFPRI research](https://bangladesh.ifpri.info/files/2024/11/IFPRI_Food-Security-in-Bangladesh_Report_November-2024.pdf#page=51) · [Bangladesh Bank monitoring report](https://www.bb.org.bd/pub/monthly/agri_nonfarm/3%20publication%20september%202026.pdf#page=4)

TerraProof proposes combining multi-season satellite observations with tenancy and field evidence. Satellite observations can help assess cultivation and season. Legal ownership, cultivator identity and tenancy require independent evidence. Staff resolve unclear or overlapping claims, review a harvest-aligned repayment scenario and retain the credit decision.

## Core innovations

| Proposed innovation | What the prototype shows |
| --- | --- |
| Sentinel-1 radar and Sentinel-2 optical cultivation history | Bundled plot images and selectable, fixed readings across three years |
| Calibrated uncertainty and **Adaptive Evidence Selection** | Three cases contrasting a boundary photo request, sufficient existing evidence and an overlapping claim |
| Same-season overlap review | Illustrative competing claims for staff review |
| Tenant-share-aware repayment | Low, expected and high harvest examples with fixed values |
| Flood balance exposure | Historical-style map replay with illustrative affected loan balances |
| Human oversight and traceability | Simulated decision dialogs and a tab-scoped audit trail |

## Workflow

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

### Operational workflow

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

The judge walkthrough follows **Rahima Begum**, application **TP-0271**, and field task **EV-014**. The sample case uses plot **P-0456** in **Habiganj** (0.27 hectares), a **50%** tenant harvest share and **Tk 20,000** in principal. At the illustrative **8%** annual rate, the expected scenario shows instalments of **Tk 12,728** and **Tk 8,358**, including **Tk 1,086** in total interest. [Sample case and repayment scenarios](docs/product/demo-guide.md)

See the [actor responsibilities](docs/product/actor-roles.md), [loan sequence and demo states](docs/architecture/workflows.md) and [scenario and flood workflows](docs/architecture/workflows.md#tenant-share-repayment).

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

The proposed system would pair case records with versioned model outputs. Staff would review evidence and retain control of decisions. See [container responsibilities](docs/architecture/proposed-system.md), [conceptual domain relationships](docs/architecture/domain-model.md) and [security, privacy and human oversight](docs/architecture/security-and-privacy.md).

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

## Technology stack

| Layer | Implemented |
| --- | --- |
| Presentation | HTML, custom CSS and locally bundled Anek Bangla |
| Behavior | Vanilla JavaScript ES modules, hash navigation, browser forms, Canvas 2D timeline on the landing page, CSS bars and static WebP maps |
| State | Tab-scoped session state with an in-memory fallback |
| Hosting | Vercel static output, packaged by a dependency-free Node.js script |

The proposed service stack uses FastAPI, PostgreSQL with PostGIS, Redis and asynchronous workers. The design also calls for private evidence storage, satellite processing, model inference, authenticated access, portfolio monitoring and audit logging. [Proposed system and technology choices](docs/architecture/proposed-system.md)

## Market and business model

Banks and microfinance institutions (MFIs) would pay for assessments and monitoring. Institutional staff would run the workflow, and tenant farmers and sharecroppers are the intended beneficiaries.

| Metric | Proposed amount |
| --- | --- |
| Assessment fee | Tk 150–200 |
| Monthly monitoring fee | Tk 10–15 per active loan |
| Average assessment revenue | Tk 175 |
| Estimated direct assessment cost | Tk 20–35 per assessment |
| Estimated gross contribution | Tk 140–155 per assessment |
| Illustrative contribution margin | 80–89% |

These assumptions require pilot validation. The gross contribution and margin deduct direct assessment costs. Broader overhead, institutional integration and customer acquisition costs are excluded. The proposed **Boro 2027** pilot would cover approximately **100–300 applications** at one bank or MFI branch. [Business model and pilot plan](docs/research/business-model.md)

The pitch model assumes one **Tk 175** assessment and **seven months** of monitoring at **Tk 12 per month**, totalling **Tk 259 per borrower per year**. Its base is the **3,741,386** recipients of bank agricultural and rural credit in FY2023–24, as reported in the following year’s policy. The historical count spans a broader market than the intended tenant-farmer segment. [Bangladesh Bank credit policy, PDF page 13](https://www.bb.org.bd/mediaroom/circulars/acd/aug292024acd01.pdf#page=13)

| Market estimate | Basis | Illustrative annual opportunity |
| --- | --- | --- |
| Total addressable market (TAM) | 3,741,386 borrowers at Tk 259 each | Tk 96.90 crore (about Tk 97 crore) |
| Serviceable addressable market (SAM) | 42% of TAM | Tk 40.70 crore (about Tk 41 crore) |
| Serviceable obtainable market (SOM), year three | 80,000 annual borrowers at Tk 259 each | Tk 2.07 crore (about Tk 2 crore) |

TAM is an illustrative upper bound. The eligible borrower population, institutional adoption and annual revenue would need pilot and market validation. [Market assumptions and alternatives](docs/research/market-research.md)

## SDG alignment

| Target | Project contribution | Proposed measurement |
| --- | --- | --- |
| **2.3 — Primary** | Smallholder income and productivity through better access to seasonal credit | First-time formal loans, interest savings and follow-up farm income |
| 1.4 | Access to economic resources and financial services | Share of approved applicants without land titles |
| 5.a | Women’s economic and financial inclusion | Women’s participation among approved applicants |
| 8.10 | Access to formal banking services | New bank accounts and active formal loans |
| 1.5 | Resilience to climate-related shocks | Flood alert lead time and timely loan rescheduling |

Official UN indicator **2.3.2** measures average income of small-scale food producers by sex and indigenous status. The table lists TerraProof’s proposed pilot KPIs, which would be collected during a pilot. [UN Sustainable Development Goals](https://sdgs.un.org/goals) · [Pilot methodology](docs/research/sdg-alignment.md)

## Local development and QA

Clone the official repository with an authorized GitHub account while it remains private. From its root, use a static server.

```sh
git clone https://github.com/arifshekhk8/aethermind-2026.git
cd aethermind-2026
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). Run `node scripts/build-static.mjs` to package the static output. Preview `dist` with the same server's `--directory dist` option. No package installation is required for the frontend. Browser verification covers all signed-out routes, bilingual layouts, the evidence-to-decision journey and route-specific rendering. [Local development](docs/engineering/local-development.md) · [Test evidence and scope](docs/engineering/testing.md)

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

Claude Code and OpenAI Codex assisted with research, planning, frontend work, debugging, documentation and QA. The prototype labels generated satellite-style illustrations as AI-assisted. Reviewed pitch exports label AI-generated dramatization and record FFmpeg encoding. The footage generator, narration source and editing workflow still require confirmation before final media disclosure. [AI tools and production evidence](docs/competition/ai-disclosure.md) · [Third-party notices](THIRD_PARTY_NOTICES.md)

## Documentation index

| Area | Documents |
| --- | --- |
| Architecture | [Diagram index](docs/architecture/overview.md) · [Frontend](docs/architecture/frontend.md) · [Proposed system](docs/architecture/proposed-system.md) · [Workflows](docs/architecture/workflows.md) · [AI](docs/architecture/ai-architecture.md) · [Domain model](docs/architecture/domain-model.md) · [Security and privacy](docs/architecture/security-and-privacy.md) · [Deployment](docs/architecture/deployment.md) |
| Product | [Problem and solution](docs/product/problem-and-solution.md) · [Actor roles](docs/product/actor-roles.md) · [Demo guide](docs/product/demo-guide.md) · [Visual walkthrough](docs/product/visual-walkthrough.md) |
| Research | [Market](docs/research/market-research.md) · [Business model](docs/research/business-model.md) · [Data sources](docs/research/data-sources.md) · [SDG alignment](docs/research/sdg-alignment.md) |
| Engineering | [Local setup](docs/engineering/local-development.md) · [Testing](docs/engineering/testing.md) · [Limitations](docs/engineering/limitations.md) · [Roadmap](docs/engineering/implementation-roadmap.md) |
| Competition | [Rulebook compliance](docs/competition/rulebook-compliance.md) · [Submission checklist](docs/competition/submission-checklist.md) · [AI disclosure](docs/competition/ai-disclosure.md) |
| Repository | [Contributing](CONTRIBUTING.md) · [Security reporting](SECURITY.md) · [Third-party notices](THIRD_PARTY_NOTICES.md) |

## Repository structure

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
