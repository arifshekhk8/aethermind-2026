# Proposed final-round system

> Proposed architecture — implementation reserved for the authorized final-round development period.

[Architecture index](overview.md) · [Container diagram](../../README.md#proposed-final-round-system) · [Domain model](domain-model.md) · [Trust boundaries](security-and-privacy.md)

| Container or capability | Proposed responsibility | Candidate technology and rationale |
| --- | --- | --- |
| Frontend and notifications | Bilingual staff case desk, farmer and landowner interactions, and delivery of consent and status messages | Extend the existing HTML/CSS/JS interface. Evaluate Leaflet for plot geometry and an authorized SMS provider for short notifications. |
| Application API | Authenticate requests, scope institutional resources, coordinate consent, tenancy, plot registration, recommendations and reviews | Python and FastAPI match the evidence stack and provide typed request validation. Evaluate SQLAlchemy as the application storage layer. |
| Case and geometry storage | Associate institutions, applications, plot versions, evidence, consent, decisions and audit events | PostgreSQL and PostGIS support transactions and spatial queries for R1 and flood intersection. |
| Task queue and worker | Retrieve observations, cache results, run approved evidence processing jobs and prepare monitoring alerts | Redis and a Python worker would isolate slow workloads from user requests. Plan bounded retries and deduplication. |
| Evidence and time series | Store photos and derived artifacts with tenant-aware access | Private object storage with expiring access and retention policies. Keep bulky artifacts apart from case metadata. |
| Evidence pipeline and model registry | Prepare plot time series, classify seasons, record model and data versions, and return uncertainty and supporting reasons | Evaluate rasterio, Shapely and GeoPandas for geospatial work. Compare scikit-learn and LightGBM baselines with PyTorch, MAPIE for conformal experiments and ONNX Runtime if deployment warrants it. |
| Review and monitoring | Route missing evidence to staff, retain the signed decision and show flood balances and audit history | Service-owned authorization, traceable state changes and operational monitoring. Human staff own consequential actions. |

For the first pilot, keep the API modular within one service. Put long-running acquisition and inference behind a worker boundary. Workers receive scoped identifiers. Service-owned records bind outputs to the input, policy and model version. Limit external notifications to the minimum information needed to direct a recipient to an authorized flow.

## End-to-end data flow

**Diagram 15 · Proposed data flow.** Applications, identity details, tenancy and photos stay inside the institution-scoped service boundary. The satellite provider receives the observation request, and notifications receive an approved display payload.

```mermaid
flowchart LR
    A["Farmer, landowner and lender inputs"] --> IN["Authorized application intake"]
    subgraph Protected["Institution-scoped services and data"]
        IN --> C[("Case and consent records")]
        C --> P["Plot observation request"]
        E["Versioned evidence assessment"] --> R["Staff evidence request and review"]
        R --> O[("Restricted field evidence")]
        O --> E
        R --> D["Supervisor decision"]
        D --> L["Active loan and portfolio review"]
        D --> U[("Restricted audit history")]
        L --> U
    end
    P --> SAP["Satellite products and timestamps"]
    SAP --> E
    L --> N["Minimal approved notification"]
```

A worker would resolve a scoped plot geometry and link satellite outputs back to the case. Portfolio outputs combine authorized outstanding balances with intersecting plot footprints. The [limitations](../engineering/limitations.md) describe conditions under which staff should record insufficient evidence.
