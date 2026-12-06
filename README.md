# TerraProof AI

**Satellite-checked farm loans for Bangladesh's sharecroppers.**

TerraProof helps bank and MFI loan officers check a tenant farmer's plot from free satellite data, so they can lend to farmers who have no land deed. When the evidence is unclear, it recommends the extra check that removes the most doubt for its cost, with priority for cases close to the planting window. The officer and supervisor always make the decision.

| | |
|---|---|
| Team | **Vibe_Developers** · Team ID **AM26-0112** |
| Competition | Aethermind 2026: The National Innovation Challenge (BRAC University Computer Club) |
| Category | 2.1 Agriculture (Agro / Agritech): "Lack of Loans for Small Farmers" |
| UN SDG | Target **2.3**, indicator **2.3.2** |
| Stage | Round 1: static frontend mockup and documentation only (rule 5.3) |

## Submission links

| Item | Link |
|---|---|
| Live mockup | <https://arifshekhk8.github.io/aethermind-2026/> |
| Same mockup on Vercel | <https://terraproof-aethermind-2026.vercel.app/> |
| Pitch deck (7 pages, PDF and PPTX) | [TerraProof AI pitch deck on Google Drive](https://drive.google.com/drive/folders/1wAm_oRJx44OnNLpAjg8zm8RzOddnakNw) |
| Video pitch (2:59) | <https://youtu.be/8Au0ISNLAP4> |
| Code repository | <https://github.com/arifshekhk8/aethermind-2026> (public, MIT licence) |

## Contents

1. [Try the mockup in 2 minutes](#try-the-mockup-in-2-minutes)
2. [The problem](#the-problem)
3. [Our solution](#our-solution)
4. [Market and target users](#market-and-target-users)
5. [Business model and scale](#business-model-and-scale)
6. [Technical plan](#technical-plan): architecture, AI, data, 10-day build plan
7. [SDG impact](#sdg-impact)
8. [Competition rules: how we comply](#competition-rules-how-we-comply)
9. [AI tools, APIs and open-source tools used](#ai-tools-apis-and-open-source-tools-used)
10. [Team](#team)

---

## Try the mockup in 2 minutes

No account or password is needed. Every record, map and AI result is a fixed sample.

1. Open the [live mockup](https://arifshekhk8.github.io/aethermind-2026/) and choose **Explore Demo**.
2. The **Demo guide** in the top bar follows one sample loan: farmer **Rahima Begum**, application **TP-0271**, plot **P-0456** (0.27 ha, Habiganj), tenant share **50%**, loan **Tk 20,000**.
3. Follow it from the loan officer's application → landowner confirmation (code **246810**) → satellite plot evidence → a field photo request → repayment plan → supervisor decision → flood alert → audit log.

| Role | Opens at |
|---|---|
| Loan officer | [Dashboard](https://arifshekhk8.github.io/aethermind-2026/portal.html#/officer/dashboard) |
| Supervisor | [Review queue](https://arifshekhk8.github.io/aethermind-2026/portal.html#/supervisor/queue) |
| Portfolio and risk manager | [Loan map and flood replay](https://arifshekhk8.github.io/aethermind-2026/portal.html#/portfolio/overview) |
| Field verifier | [Assigned checks](https://arifshekhk8.github.io/aethermind-2026/portal.html#/verifier/tasks) |
| Farmer (SMS view) | [Application status](https://arifshekhk8.github.io/aethermind-2026/portal.html#/farmer/status) |
| Landowner (SMS view) | [Tenancy confirmation](https://arifshekhk8.github.io/aethermind-2026/portal.html#/landowner/confirm) |
| Admin | [Users, models and audit](https://arifshekhk8.github.io/aethermind-2026/portal.html#/admin/dashboard) |

Step-by-step guide: [docs/product/demo-guide.md](docs/product/demo-guide.md) · all 23 screens: [docs/frontend-routes.md](docs/frontend-routes.md)

![Plot evidence screen in the TerraProof mockup](docs/assets/screenshots/loan-officer-evidence.webp)

---

## The problem

**Sharecroppers grow much of Bangladesh's food but cannot get bank loans, because they cannot prove which land they farm.**

- About **43% of farmers are sharecroppers** who farm land they do not own ([IFPRI](https://bangladesh.ifpri.info/files/2024/11/IFPRI_Food-Security-in-Bangladesh_Report_November-2024.pdf#page=51)). Their agreements with landowners are usually verbal.
- Banks lend mainly against land documents. So farm households borrow elsewhere: NGOs and MFIs make up **76.5%** of the farm loan sources they report, and banks only **9.3%** ([IFPRI analysis of HIES 2022, The Daily Star](https://www.thedailystar.net/supplements/food-finances/news/the-next-harvest-financing-bangladesh-seed-shelf-4283756)). MFI loans cost around 24% a year; trader advances (dadon) and moneylenders can cost up to 10% a month.
- Banks have money to lend. Bangladesh Bank set a record **Tk 60,000 crore** farm credit target for FY2026-27 ([Bangladesh Bank](https://www.bb.org.bd/pub/monthly/agri_nonfarm/3%20publication%20september%202026.pdf#page=4)), yet only **11.4%** was disbursed in July–August ([Dhaka Tribune](https://www.dhakatribune.com/business/banks/422812/agri-rural-credit-targets-raised-but)).
- The loans banks already hold are risky: **42% of outstanding farm loans were overdue** at the end of August 2026 ([Dhaka Tribune](https://www.dhakatribune.com/business/banks/422812/agri-rural-credit-targets-raised-but)).

### What we learned in the field

Irin Khatun interviewed **20 tenant farmers and 2 landowners** in Rajbari from 30 November to 2 December 2026 (with consent; names and plot locations are kept private). One interview is fully coded so far; the others are being entered and will be summarised here.

| Interview | What we heard | What it means for TerraProof |
|---|---|---|
| Farmer, Rajbari Sadar | Farms 2.5 bigha: 1.5 on a half-share (adhi), 1 own. Keeps half the crop; costs partly shared with the landowner | Repayment must be based on the tenant's share, not the whole field |
| | Refused by a bank: no deed for the rented land | Confirms the core problem |
| | Borrows from an NGO at 24% a year in monthly instalments; repaid late | Instalments should fall after harvest |
| | Boro (Jan–May) 20–25 maund per bigha, Aman (Aug–Nov) 12–16; no flood in 5 years, but heavy rain cost about 10% and drought about 20% | Seasons and losses that satellite history must detect |
| | Landowner **would not** confirm the tenancy by SMS | Landowner SMS cannot be the only check; a photo, call or field visit must be available |

**Questions the full set will answer:** how many farmers were refused by a bank and why; loan sources and interest; late repayment and its cause; flood and drought losses; how many landowners would confirm by SMS and on what terms.

### Root causes

| Root cause | Why it blocks lending |
|---|---|
| Who farms the plot is invisible | No deed, verbal agreements, so a bank cannot check the claim on paper |
| Field visits are slow and costly | An officer must travel to every small plot before approving a small loan |
| Instalments ignore the harvest | Payments due before harvest cause late repayment |
| The tenant's income is not the field's income | Under adhi the tenant keeps about half the crop, so judging the whole field overstates repayment ability about 2× |
| Floods hit loans without warning | Banks learn about crop losses after loans go bad |

---

## Our solution

TerraProof gives the loan officer evidence for each plot and recommends the next step. It does not decide the loan, establish land rights or identify people from satellite images.

**Who uses it.** Seven roles work in TerraProof. Dashed lines are services planned for the build window.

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

**How a loan moves through it**

```mermaid
flowchart TD
    A["Farmer applies; landowner confirms the tenancy by SMS code"] --> B["Officer marks the plot and records the tenant's share"]
    B --> C{"Same plot already claimed this season?"}
    C -- "Yes" --> C2["Officer reviews the overlap"]
    C2 --> D
    C -- "No" --> D["3-year Sentinel-1 radar + Sentinel-2 optical history of the plot"]
    D --> E["Crop evidence: cultivated? Boro / Aman seasons, dates, productivity, flood exposure, with confidence"]
    E --> F{"Confident enough?"}
    F -- "No" --> G["Recommend the check with the best information per taka: photo, landowner call or field visit"]
    G --> E
    F -- "Yes" --> H["Repayment plan from the tenant's share, due after harvest, reasons in Bangla"]
    H --> I{"Supervisor decision"}
    I -- "More evidence" --> G
    I -- "Decline" --> K["Reasons recorded"]
    I -- "Approve" --> J["Monitoring: flood and crop-stress alerts, loan money inside flooded areas"]
    J --> L["Audit log"]
    K --> L
```

| Feature | What it solves |
|---|---|
| **Satellite cultivation history** (Sentinel-1 radar works through monsoon clouds) | Shows that the plot is farmed and in which seasons, without a field visit |
| **Adaptive Evidence Selection** | When the model is unsure, it ranks extra checks by how much doubt they remove per taka of cost, with priority for cases close to planting |
| **Overlapping-claim check** | Flags a plot already claimed or financed for the same season |
| **Tenant-share repayment plan** | Low, expected and high harvest cases based on the tenant's share and costs, with instalments after harvest |
| **Flood exposure** | Shows how much outstanding loan money sits inside a flooded area, so loans can be rescheduled early |
| **Human decision and audit log** | Every recommendation has reasons; staff decide and every action is recorded |

---

## Market and target users

| Group | Who | Role |
|---|---|---|
| **Paying customers** | Agricultural lending teams of banks (all have a Bangladesh Bank farm-loan target) and MFIs | Pay per assessment and for monitoring |
| **Daily users** | Loan officers, field verifiers, supervisors, portfolio managers | Run the workflow in Bangla or English |
| **Beneficiaries** | Tenant and small farmers, many of them women | Get formal loans at lower interest, with instalments after harvest |

### Market size (estimates)

Based on **3,741,386** borrowers of bank agricultural and rural credit in FY2023-24 ([Bangladesh Bank credit policy, p.13](https://www.bb.org.bd/mediaroom/circulars/acd/aug292024acd01.pdf#page=13)) and **Tk 259 per borrower per year** (one Tk 175 assessment + 7 months of monitoring at Tk 12).

| Level | Calculation | Per year |
|---|---|---|
| Total market (TAM) | 3,741,386 borrowers × Tk 259 | **about Tk 97 crore** |
| Serviceable market (SAM) | 42%, the private banks' share of disbursement ([Bangladesh Bank](https://www.bb.org.bd/pub/monthly/agri_nonfarm/3%20publication%20september%202026.pdf#page=5)) | **about Tk 41 crore** |
| Obtainable by year 3 (SOM) | 80,000 borrowers a year × Tk 259 | **about Tk 2 crore** |

**Why 42% and 80,000.** Private and foreign banks are the first customers: they carry Tk 39,505 crore of the FY27 target and must lend at least half through their own networks, so they need cheap plot checks most. Their share of disbursement (42%) is used as the reachable part of the market. The year-3 target of 80,000 borrowers is 3 partner lenders with about 27,000 farm borrowers each, about 2% of all bank farm borrowers.

These cover banks only. MFIs make up most farm lending, so they are a further market. All figures need pilot validation. Details: [docs/research/market-research.md](docs/research/market-research.md)

### Existing alternatives

| Alternative | What it does | What is missing |
|---|---|---|
| Field visit + land deed (current practice) | Officer visits the plot and checks documents | Slow and costly for small loans; leaves out tenants without deeds |
| MFI group loans | Group guarantee, weekly or monthly instalments | Around 24% a year; instalments not tied to the harvest |
| BRAC tenant-farmer programme (BCUP) | Loans to about 291,000 tenant farmers, 80% women ([BRAC / 3ie](https://3ieimpact.org/sites/default/files/2019-02/impact_assessment_of_credit_programme_for_the_tenant_farmers_in_bangladesh.pdf)) | Confirms cultivation through staff and group meetings; a possible first partner |
| iFarmer | Farm financing through its own platform | Its own lending channel, not a tool for bank and MFI officers |
| ICICI Bank, India | Satellite data in farm credit checks: a few days instead of up to 15 ([ICICI Bank](https://www.icicibank.com/about-us/article/news-icici-bank-introduces-use-of-satellite-data-to-power-credit-assessment-of-farmers-20202508150716236)) | Proves banks use this approach; not in Bangladesh, no tenant-share or evidence-request workflow |

---

## Business model and scale

| Item | Amount (to be validated in the pilot) |
|---|---|
| Price per plot assessment | Tk 150–200 (model uses Tk 175) |
| Monitoring per active loan | Tk 10–15 a month |
| Direct cost per assessment (satellite data, computing, SMS, support) | Tk 20–35 |
| Contribution per assessment | Tk 140–155, a margin of about 80–89% |
| Value to the bank | Fewer field visits, faster approvals, early flood warning, new borrowers for its farm-loan target |

**Path to scale**

1. **Boro 2027 pilot:** 100–300 applications at one bank or MFI branch.
2. **Measure:** verification time, field visits avoided, repayment, price acceptance.
3. **Expand:** Sentinel satellites cover every district every few days at no cost, so a new district needs local crop calendars and test plots, not new hardware.

Details: [docs/research/business-model.md](docs/research/business-model.md)

---

## Technical plan

> Rule 5.3 does not allow backend, database or AI code before **11 December 2026, 12:00 PM**. Everything below is the planned design, built from 11 to 20 December. The current repository holds only the static mockup and documentation.

### Architecture (planned)

The API handles accounts, roles and the loan workflow. A background worker fetches satellite data and runs the models.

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

The current mockup is plain HTML, CSS and JavaScript modules served as static files from GitHub Pages (a copy also runs on Vercel), with no backend and no external API calls.

**The mockup today.** GitHub Pages serves static files; the browser renders each screen and keeps the sample state for the tab.

```mermaid
flowchart LR
    H["GitHub Pages static hosting"] --> B["Browser"]
    B --> P["index.html and workspaces.html"]
    B --> S["portal.html"]
    S --> R["main.js and routes.js"]
    R --> A["Actor page modules"]
    R <--> ST["session.js and browser sessionStorage"]
    A --> U["Shared UI and fixed sample records"]
    P --> D["Bundled CSS, maps, charts and Anek Bangla"]
    U --> D
```

### AI components (planned)

These are our own models trained on satellite time series, not a screen over an outside AI API (rule 7.2).

**Satellite and AI pipeline**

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

**Adaptive Evidence Selection:** when evidence is not enough, rank the possible checks and ask for the best one.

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

| Model | What it does | Method |
|---|---|---|
| Plot time series | Clean history for each plot | Sentinel-1 + Sentinel-2 averaged over the plot, cloud masking, 10-day composites |
| Season detection | Cultivated or fallow; Boro / Aman; planting and harvest dates | Temporal CNN; Random Forest and LightGBM baselines |
| Uncertainty | How far to trust each result | Calibration, conformal prediction, plot-quality risk (small plot, clouds, edge pixels) |
| Adaptive Evidence Selection | Which extra check to ask for, if any | Ranks checks by expected error reduction per taka, with a planting-deadline priority |
| Productivity and flood | Yield band and flood or crop-stress alerts | Greenness against neighbouring plots; Sentinel-1 water detection |
| Repayment plan | Instalments after harvest | Tenant income = area × yield band × price × tenant share − tenant costs |

**How we will evaluate the models**

| Question | Metric | Compared with |
|---|---|---|
| Does it detect cultivated plots and Boro / Aman seasons correctly? | Macro-F1; planting and harvest date error in days | Random Forest and LightGBM baselines; whole districts held out |
| Can officers trust its confidence? | Expected calibration error; conformal coverage | Uncalibrated model |
| Does Adaptive Evidence Selection save money? | Wrong decisions and field visits at the same checking budget | No checks, random checks, confidence threshold only |
| Does it work on real plots? | Accuracy on plots from our farmer interviews, by plot size | Farmer-reported crop history |

Design: [docs/architecture/ai-architecture.md](docs/architecture/ai-architecture.md)

### Data (planned)

| Dataset | Use |
|---|---|
| [Sentinel-1](https://dataspace.copernicus.eu/) and [Sentinel-2](https://dataspace.copernicus.eu/) (Copernicus, free) | Radar and optical history of each plot |
| [Singha et al. rice season maps](https://doi.org/10.6084/m9.figshare.7873157.v1) and [bangladesh-rice-seasons](https://github.com/deluair/bangladesh-rice-seasons) (data only, none of its code) | Training labels for Boro / Aman seasons |
| [BAMIS crop calendar](https://www.bamis.gov.bd/en/), [BBS yields](https://bbs.gov.bd/), [WFP prices](https://www.wfp.org/publications/wfp-bangladesh-market-monitor) | Planting windows, yield and price ranges |
| [ESA WorldCover](https://esa-worldcover.org/en/data-access), [geoBoundaries](https://www.geoboundaries.org/), [Copernicus flood monitoring](https://global-flood.emergency.copernicus.eu/) | Cropland mask, district boundaries, flood checks |
| Our farmer interviews (anonymised, consent taken, not published) | Real-world test plots |
| Synthetic farmer records made by us, labelled synthetic | Testing the pipeline and demo only; never reported as results |

Licences and caveats: [docs/research/data-sources.md](docs/research/data-sources.md)

### Deployment

**Now:** GitHub Pages serves the files straight from the `main` branch; the same files are also deployed on Vercel.

```mermaid
flowchart LR
    M["main branch"] --> G["GitHub Pages: live mockup"]
    M --> S["Static packaging to dist"]
    S --> V["Vercel: same mockup"]
    G --> B["Signed-out browser"]
    V --> B
```

**Planned:** the backend, worker and private storage run behind the web app.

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

### 10-day build plan (11–20 December)

```mermaid
flowchart LR
    A["Days 1–2: Service and data foundations"] --> B["Days 3–4: Satellite evidence and classification"]
    B --> C["Days 5–6: Uncertainty and evidence selection"]
    C --> D["Days 7–8: Verification, scenarios and flood review"]
    D --> E["Days 9–10: Integration, tests, deployment and rehearsal"]
```

| Days | Milestone |
|---|---|
| 1–2 (Dec 11–12) | Backend, database, sign-in, consent and plot intake; satellite access for one area |
| 3–4 (Dec 13–14) | Plot time series; Boro / Aman season model and baselines |
| 5–6 (Dec 15–16) | Uncertainty report and Adaptive Evidence Selection |
| 7–8 (Dec 17–18) | Field checks, supervisor review, tenant-share repayment plan, flood exposure for one event |
| 9–10 (Dec 19–20) | Integration, tests, deployment, offline backup and rehearsal |

**Core first:** plot evidence, next-check recommendation and the decision trail. If time runs short, continuous alerts and extra districts are cut. Every member commits every day from their own GitHub account. Details: [docs/engineering/implementation-roadmap.md](docs/engineering/implementation-roadmap.md)

---

## SDG impact

| Target | How TerraProof helps | What we will measure in the pilot |
|---|---|---|
| **2.3 (main)**, indicator **2.3.2**: income of small-scale food producers | Formal credit at lower interest for tenant farmers, repaid after harvest | First-time formal loans; interest saved compared with MFI or trader credit; farm income after the season |
| 1.4: equal access to financial services | Lending without a land title | Share of approved borrowers without a deed |
| 5.a: women's access to finance | Many tenant farmers are women | Share of women borrowers |
| 1.5: resilience to climate shocks | Flood alerts and early rescheduling | Days of warning; loans rescheduled before default |

---

## Competition rules: how we comply

| Rule | How we comply |
|---|---|
| 3.2: four public links | Live mockup, YouTube video (2:59), this public repository, and the 7-page pitch deck PDF on Google Drive, all viewable signed out |
| 3.2 / 5.3: before 11 Dec only a static mockup and documentation | This repository has only HTML, CSS, JavaScript for the mockup, images and docs. No backend, database schema, API integration or AI code |
| 5.3: repository created on or after 25 Nov 2026 | Created after 25 Nov 2026; no old projects or pre-written code |
| 5.2: commits on at least 8 of 10 build days | Daily commits from each member's own account, 11–20 Dec |
| 7.1: open source | MIT licence ([LICENSE](LICENSE)) |
| 7.2: list AI tools, APIs and open-source tools; label AI images and video | Listed below; AI-generated video scenes and the AI voiceover are labelled on screen; AI-assisted map images are captioned in the mockup |
| 7.3: everyone works | Roles in the [Team](#team) table |

---

## AI tools, APIs and open-source tools used

**AI tools**

| Tool | Used for |
|---|---|
| Claude (Anthropic), through Claude Code | Research support, planning, documentation drafts, code review, small frontend fixes and a labelled synthetic test dataset |
| Codex (OpenAI) | Frontend code, sample records, chart and map images, browser checks and documentation |
| ChatGPT (OpenAI) and Claude (Anthropic) | Pitch video: the dramatised scenes and the voiceover, labelled on screen |

**External APIs:** none in the current mockup. It loads only its own files. Planned: Copernicus Data Space (Sentinel-1 and Sentinel-2) and an SMS gateway.

**Open-source tools:** Anek Bangla font ([SIL Open Font License](assets/fonts/OFL.txt)), Mermaid diagrams in this README, FFmpeg for video encoding. Planned stack: Python, FastAPI, PostgreSQL + PostGIS, Redis, PyTorch, LightGBM, scikit-learn, MAPIE, ONNX Runtime, Leaflet. Full notices: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) · [docs/competition/ai-disclosure.md](docs/competition/ai-disclosure.md)

---

## Team

| Member | Program and institution | Role |
|---|---|---|
| **Md. Meherab Hossain Talukder** (team leader) | CSE, International University of Business Agriculture and Technology | Backend, frontend and deployment · [@meherabmehu](https://github.com/meherabmehu) |
| Md Arif Shekh | CSE, International University of Business Agriculture and Technology | Machine learning and satellite data · [@arifshekhk8](https://github.com/arifshekhk8) |
| Saikat Mondal | CSE, International University of Business Agriculture and Technology | Market research, documentation and QA |
| Irin Khatun | Accounting and Information Systems, Jagannath University | Field research: farmer interviews, test plots and Bangla text |

## More documentation

[Architecture](docs/architecture/overview.md) · [Actor roles](docs/product/actor-roles.md) · [Security and privacy](docs/architecture/security-and-privacy.md) · [Limitations](docs/engineering/limitations.md) · [Run locally](docs/engineering/local-development.md) (`python3 -m http.server 8000`, then open `http://localhost:8000/`)

## Licence

[MIT](LICENSE). Separately licensed resources are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
