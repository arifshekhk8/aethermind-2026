# TerraProof AI

**Satellite-verified farm credit evidence for Bangladesh's sharecroppers.**

TerraProof helps bank and MFI loan officers check a farmer's plot from free satellite data, so lending to tenant farmers without land deeds becomes practical. When the model is unsure, the officer is asked for the cheapest extra proof instead of a guess.

> Entry for **Aethermind 2026: The National Innovation Challenge** (BRAC University Computer Club)
> **Category:** 2.1 Agriculture (Agro / Agritech) · **UN SDG target:** 2.3 (indicator 2.3.2)

| | |
|---|---|
| Pitch deck | _link added at submission_ |
| Video pitch | _link added at submission_ |
| Live mockup | [TerraProof AI on Vercel](https://terraproof-aethermind-2026.vercel.app/) |
| Current phase | Round 1: static frontend mockup and documentation only |

## Try the mockup

- Open the [live mockup](https://terraproof-aethermind-2026.vercel.app/) and choose **Explore Demo**. The demo guide follows one sample loan, TP-0271, from the application to the supervisor's decision, a flood alert and the audit log.
- Any of the seven roles can be opened directly from the [sign-in page](https://terraproof-aethermind-2026.vercel.app/signin.html).
- To run it locally, start `python3 -m http.server 8000` in the repository folder and open `http://localhost:8000/`. All screen links are in [docs/frontend-routes.md](docs/frontend-routes.md).
- Every record, map and AI result in the mockup is a fixed sample.

---

## The problem

- About **43% of farmers in Bangladesh are sharecroppers** who farm land they do not own ([IFPRI, 2024](https://bangladesh.ifpri.info/2024/12/too-many-landless-6-large-farmers-command-one-fourth-of-total-land/)). Bangladesh Bank rules let banks lend to tenant and landless farmers through simplified individual or group arrangements. In practice, banks still lend mainly against land documents, because proving who cultivates a plot is slow and costly.
- So farm households borrow elsewhere. NGOs and MFIs make up 76.5% of the farm loan sources they report, and banks 9.3% ([IFPRI analysis of HIES 2022, in The Daily Star](https://www.thedailystar.net/supplements/food-finances/news/the-next-harvest-financing-bangladesh-seed-shelf-4283756)). MFI loans cost around 24% a year; advances from traders (dadon) and moneylenders can cost up to 10% a month.
- At the same time, Bangladesh Bank has set a record **Tk 60,000 crore** farm-loan target for FY2026-27, with refinance funds that cap farmer interest at 7–8% ([TBS](https://www.tbsnews.net/economy/banking/bangladesh-bank-sets-tk60000cr-farm-loan-target-fy27-1517171)). By September 2026 banks had disbursed **only 18%** of it ([The Daily Star](https://www.thedailystar.net/business/economy/news/agri-machinery-irrigation-receive-less-1-farm-credit-4325631)).
- The loans banks already hold are going bad: **42% of outstanding farm loans were overdue** at the end of August 2026, up from 29% in June ([Dhaka Tribune](https://www.dhakatribune.com/business/banks/422812/agri-rural-credit-targets-raised-but)).
- Banks cannot cheaply check **who actually farms a plot, how well it produces, and how risky the season is**. Field visits are slow and costly. As Pubali Bank's managing director put it, *"Banks must distinguish genuine farmers from sharecroppers and identify borrowers properly"* ([bdnews24, Oct 2026](https://bdnews24.com/business/j4j32jupsr)).

## What TerraProof does

1. The loan officer registers the farmer, records the landowner's confirmation, marks the plot on a map, and records the tenancy terms (the tenant's share of the harvest and the costs they pay).
2. TerraProof checks that **no other application has claimed or financed the same plot** for that season. An overlap goes to the officer for review, since joint cultivation can be legitimate.
3. It builds the plot's three-year history from **Sentinel-2 (optical)** and **Sentinel-1 (radar)** satellite data.
4. It reports **crop evidence**: whether the plot is cultivated, which seasons (Boro / Aman), transplant and harvest timing, a productivity band, and flood exposure. Each result comes with a calibrated confidence.
5. If the evidence is uncertain (small plot, mixed pixels, clouds, radar and optical disagree), it **asks for the cheapest extra evidence** that resolves the doubt: a geotagged photo, a landowner call, or, as a last resort, a field visit. Cases close to the planting window get priority.
6. It drafts a **repayment plan with instalments after harvest**, based on the **tenant's share of the harvest** rather than the whole field, with low, expected and high harvest cases and the reasons in plain Bangla. The officer and supervisor make the decision.
7. While the loan is active, it **watches the plot and alerts the bank** to floods or crop stress, and shows **how much outstanding loan money lies inside a flooded area**, so loans can be rescheduled before they go bad.

```mermaid
flowchart TD
    A["Farmer application + landowner confirmation"] --> B["Officer marks the plot and records the tenant's share"]
    B --> B2{"Plot already claimed this season?"}
    B2 -- "Yes" --> B3["Officer reviews the overlap"]
    B3 --> C
    B2 -- "No" --> C["3-year Sentinel-1 / Sentinel-2 history of the plot"]
    C --> D["Crop evidence: cultivated? Boro / Aman seasons, dates, productivity, flood exposure"]
    D --> E{"Confident enough?"}
    E -- "No" --> F["Request the cheapest extra evidence: photo, landowner call, field visit"]
    F --> D
    E -- "Yes" --> G["Repayment plan from the tenant's share, aligned to harvest, with reasons in Bangla"]
    G --> H["Supervisor approves or rejects"]
    H --> I["In-season monitoring, flood alerts and flood exposure"]
```

TerraProof does not make credit decisions, does not establish land rights, and does not identify people from satellite images. It gives loan officers evidence and a recommendation.

## System architecture (planned)

Rule 5.3 of the competition does not allow backend, database or AI code before 11 December 2026, 12:00 PM. This is the planned design. It will be built from 11 to 20 December.

```mermaid
flowchart LR
    subgraph Users
        O["Loan officer / supervisor / portfolio manager<br/>web app in Bangla and English"]
        F["Farmer<br/>SMS in Bangla"]
    end

    O --> FE["Frontend<br/>static web app: HTML, CSS, JavaScript modules"]
    FE -->|"REST + JWT"| API["Backend API<br/>FastAPI"]
    API --> DB[("PostgreSQL + PostGIS<br/>plots, evidence, decisions, audit log")]
    API --> Q["Job queue<br/>Redis"]
    Q --> W["Worker<br/>satellite fetch, model inference, daily monitoring"]
    W --> SAT["Copernicus Data Space<br/>Sentinel-1 and Sentinel-2"]
    W --> M["Models (ONNX)<br/>season detection, calibration,<br/>evidence policy, flood detection"]
    W --> DB
    API --> ST["Object storage<br/>photos, cached time series"]
    API --> SMS["SMS service<br/>(simulated in the demo)"]
    SMS --> F
```

| Component | Role |
|---|---|
| Frontend (static web app) | The Round 1 mockup extended in the build window: application, plot drawing, evidence page, repayment plan, portfolio map. Bangla and English. Works on low-end phones. |
| Backend API (FastAPI) | Accounts and roles, farmers, consent, plots, evidence requests, repayment plans, decisions, alerts |
| Database (PostgreSQL + PostGIS) | Plot boundaries, cached satellite series, model results, audit trail |
| Worker + queue (Redis) | Fetches satellite data, runs the models, checks active loans every day |
| Satellite data (Copernicus) | Sentinel-2 optical indices (NDVI, EVI, LSWI) and Sentinel-1 radar (VV, VH) per plot |
| Object storage | Evidence photos, cached series, reports |

## AI components (planned)

| Model | What it does | Approach |
|---|---|---|
| Plot time series | Clean history for each plot polygon | Sentinel-1 + Sentinel-2 aggregated over the plot, cloud masking, 10-day composites |
| Season detection | Cultivated or fallow; Boro and Aman seasons; transplant and harvest dates | Temporal CNN on fused radar + optical series; Random Forest / LightGBM baselines |
| Calibrated uncertainty | How far to trust each result | Temperature scaling, conformal prediction sets, error-risk model using plot size, edge pixels, cloud gaps and radar/optical disagreement |
| Evidence policy | Which extra proof to ask for, if any | Ranks evidence types by expected reduction in error per taka of cost, with extra priority near the planting deadline |
| Overlapping-claim check | Flag a plot already claimed or financed for the same season | Polygon and season overlap rules in PostGIS; a flag for review, not a fraud verdict |
| Productivity band | Low / medium / high yield and an income estimate | Plot greenness compared with neighbouring plots, calibrated to BBS district yields |
| Flood and crop-stress alerts | Early warning during the loan, and the outstanding balance inside a flooded area | Sentinel-1 water detection + drop in greenness against the plot's normal curve; exposure summed over financed plots in the flood footprint |
| Repayment plan | Suggested amount and instalments after harvest | Tenant income = area × yield band × price × tenant share − tenant costs, with low / expected / high cases; transparent scorecard with reasons; the officer decides |

**Evaluation:** whole districts are held out for testing, and plots reported by the farmers we interviewed form a separate test set. We report results by plot size, plus a model card with limitations.

## Data sources (planned)

| Dataset | Use | Licence |
|---|---|---|
| [Sentinel-2 L2A](https://dataspace.copernicus.eu/) | Optical vegetation and water indices | Copernicus free and open |
| [Sentinel-1](https://dataspace.copernicus.eu/) | Radar backscatter (cloud-free monsoon view, flood detection) | Copernicus free and open |
| [Singha et al. 2019 paddy rice maps](https://doi.org/10.6084/m9.figshare.7873157.v1) | Training labels for rice seasons (2017) | CC BY 4.0 |
| [bangladesh-rice-seasons](https://github.com/deluair/bangladesh-rice-seasons) | Rice-season maps for 2017, 2022 and 2023; BBS district figures (used as data only, none of its code) | Code MIT; maps derived from Singha et al. (CC BY 4.0) and Copernicus data, used with credit |
| [ESA WorldCover](https://esa-worldcover.org/en) | Cropland mask | CC BY 4.0 |
| [BAMIS crop calendar](https://www.bamis.gov.bd/calendar) | Boro sowing and harvest windows by crop zone | Government of Bangladesh |
| [BBS Yearbook of Agricultural Statistics](https://bbs.gov.bd/) | District rice yields | Government of Bangladesh |
| [WFP food prices, Bangladesh](https://data.humdata.org/dataset/wfp-food-prices-for-bangladesh) | Rice prices for income estimates | CC BY-IGO |
| [Fields of The World](https://source.coop/ftw/global-data-2e) | Optional field boundary suggestions | Open |
| [geoBoundaries](https://www.geoboundaries.org/) | District and upazila boundaries | CC BY 3.0 IGO |
| Our farmer interviews | Test set of real plots (anonymised, consent taken) | Not published |
| Synthetic farmer records (made by us) | Testing the pipeline and the demo. Every row is labelled synthetic and is never reported as a field result | Ours |

## Tech stack (planned)

- **Frontend:** HTML, CSS and JavaScript modules with no framework, as in the Round 1 mockup; Leaflet for plot maps; canvas charts; built-in Bangla / English text
- **Backend:** Python, FastAPI, SQLAlchemy, PostgreSQL + PostGIS, Redis
- **Geospatial:** sentinelhub-py, rasterio, shapely, geopandas
- **Machine learning:** PyTorch, LightGBM, scikit-learn, MAPIE, SHAP, ONNX Runtime
- **Hosting:** Vercel (frontend), a container host for the API and worker, managed PostgreSQL

## Market and alternatives

| Level | Estimate per year | How it is calculated |
|---|---|---|
| Total market | about Tk 127 crore | About 7.3 million farm households rent or sharecrop land (43% of 16.9 million farm holdings in the [2019 Agriculture Census](https://microdata.fao.org/index.php/catalog/2821)) × Tk 175 per plot assessment |
| Serviceable market | about Tk 20 crore | Households that already take a farm loan in a year (10.6% of marginal farmers in HIES 2022, [IFPRI](http://bangladesh.ifpri.info/files/2024/11/IFPRI_Food-Security-in-Bangladesh_Report_November-2024.pdf)): about 0.77 million × Tk 175, plus monitoring at Tk 12 a month for 7 months |
| Target by year 3 | about Tk 2 crore | 80,000 assessed loans a year through 3 partner banks or MFIs, about 10% of the serviceable market |

These are estimates; prices will be checked with bank and MFI officers. The serviceable market grows as banks lend more of their Tk 60,000 crore target to tenant farmers.

| Alternative | What it does | What is missing |
|---|---|---|
| Field visit and land deed (current practice) | The officer visits the plot and checks documents | Slow and costly for small loans; leaves out tenants without deeds |
| MFI group loans | Group guarantee, weekly or monthly instalments | Around 24% a year; instalments are not tied to the harvest |
| BRAC tenant-farmer programme (BCUP) | Loans to about 291,000 tenant farmers, 80% of them women, in 46 districts ([BRAC / 3ie](http://3ieimpact.org/sites/default/files/2019-02/impact_assessment_of_credit_programme_for_the_tenant_farmers_in_bangladesh.pdf)) | Confirms cultivation through loan officers and group meetings; a possible first partner rather than a rival |
| Satellite crop analytics (BDCrops, Farmonaut) | Crop monitoring from satellite images | Not a loan workflow: no tenant share, evidence requests or repayment plan |
| iFarmer | Farm finance through its own platform | Its own lending channel, not a tool for bank and MFI officers |
| ICICI Bank, India | Uses satellite data in farm credit checks, taking a few days instead of up to 15 ([ICICI Bank, 2020](https://www.icicibank.com/about-us/article/news-icici-bank-introduces-use-of-satellite-data-to-power-credit-assessment-of-farmers-20202508150716236)) | Shows that banks use this approach; not available in Bangladesh |

## Business model

- **Customers:** banks' agricultural lending teams (every scheduled bank has a Bangladesh Bank farm-loan target), microfinance institutions, crop insurers.
- **Pricing (to be validated):** about Tk 150–200 per plot assessment, plus Tk 10–15 per active loan per month for monitoring.
- **Unit cost (estimate):** about Tk 20–35 per assessment for satellite data, computing, SMS and support, which leaves a margin above 80% at Tk 175. The bank avoids at least one field visit, which we estimate at Tk 500–1,000 and will check with bank officers.
- **Value:** fewer field visits, faster approvals, early warning on flood-hit loans, and a new group of borrowers banks can reach.
- **First step:** a pilot with one bank branch or MFI, for example BRAC's tenant-farmer programme, for the Boro 2027 season.
- **Scale:** Sentinel-1 and Sentinel-2 cover every district every few days at no cost, so adding a district needs local crop calendars and test plots, not new hardware.

## Impact (SDG 2.3)

| Target | What we measure |
|---|---|
| **2.3**: income of small-scale food producers, including access to financial services (indicator 2.3.2) | Tenant farmers getting their first formal loan; interest saved compared with MFI or trader credit |
| 1.4 / 5.a: equal access to financial services, including for women | Share of approved borrowers without land title; share of women borrowers |
| 1.5: resilience to climate shocks | Days of warning before flood losses; loans rescheduled before default |

## Repository structure

```
aethermind-2026/
├── README.md     this file
├── LICENSE       MIT
├── index.html    public landing page
├── signin.html   demo login and role links
├── portal.html   seven actor workspaces
├── assets/       styles, scripts, local fonts, and illustrative maps
├── docs/         screen routes and demo walkthrough
└── scripts/      static packaging for Vercel
```

Backend, ML and full frontend folders are added during the build window (11–20 December 2026).

## Timeline

| Date (2026) | Milestone |
|---|---|
| 5 Dec | Round 1 submission: deck, video, this repository, static mockup |
| 9 Dec | Round 1 results |
| 11–20 Dec | Build window: backend, data pipeline, models and full app, with commits every day |
| 21 Dec | Demo Day at BRAC University (code freeze at 2:00 PM) |

## 10-day build plan (11–20 December)

| Day | Machine learning and satellite data | Platform and frontend |
|---|---|---|
| 11 | Sampling design; Sentinel-1 and Sentinel-2 series extraction | Repository layout, FastAPI skeleton, PostGIS, sign-in; frontend shell |
| 12 | Training samples and labels from rice-season maps and crop calendars | Farmer, consent and plot APIs with tenancy terms; claim check; plot drawing map |
| 13 | Random Forest and LightGBM baselines; temporal CNN; district hold-out tests | Satellite series cache and job queue; application flow end to end |
| 14 | Calibration, conformal sets, plot error-risk model | Plot evidence page with timeline chart; model inference in the worker |
| 15 | Evidence policy, tested against simpler review rules | Evidence requests; photo upload with a location check |
| 16 | Productivity band; Sentinel-1 flood detection | Repayment scenarios from the tenant's share, with reasons in Bangla; supervisor queue |
| 17 | Test on the plots of farmers we interviewed; fairness check | Portfolio map, flood alerts and exposure; daily monitoring job |
| 18 | Model card and metrics | Demo data, end-to-end tests, staging deployment |
| 19 | Fix model issues; flood replay data | Production deployment and offline fallback; README update |
| 20 | Rehearsal and final commits | Rehearsal and final commits |

The core is the plot evidence page and the repayment plan. If time runs short, portfolio monitoring is cut back first. Every member commits every day from their own account.

## Team

| Name | Role | GitHub |
|---|---|---|
| Md Arif Shekh | Machine learning and satellite data | [@arifshekhk8](https://github.com/arifshekhk8) |
| Md. Meherab Hossain Talukder | Backend, frontend and deployment | [@meherabmehu](https://github.com/meherabmehu) |
| Irin Khatun | Field research: farmer and landowner interviews, test plots, Bangla text | — |

BRAC University

## AI tools, APIs and open-source tools used

Rule 7.2 of the competition asks every team to list here all AI tools used to write code, create data or make audio, and all external APIs and open-source tools. This list is updated as the project grows.

**AI tools**

| Tool | Used for |
|---|---|
| Claude (Anthropic), through Claude Code | Research support, planning, documentation drafts, code review, small frontend fixes and a labelled synthetic test dataset |
| Codex (OpenAI) | Preliminary frontend code, illustrative records, chart and map assets, and browser checks |

**External APIs and data services:** the preliminary frontend uses bundled fixed sample records and map assets. The planned services are listed under Data sources.

**Open-source assets:** Anek Bangla, served locally under the [SIL Open Font License](assets/fonts/OFL.txt). The planned stack is listed under Tech stack.

Any image or video in our submission made fully by AI will be labelled as AI-generated.

## License

[MIT](LICENSE)
