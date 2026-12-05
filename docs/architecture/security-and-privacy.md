# Security, privacy and responsible AI

[Architecture index](overview.md) · [Actor permissions](../product/actor-roles.md) · [Reporting a security concern](../../SECURITY.md)

The preliminary frontend exposes its demo screens publicly by design. Its records, phone masks, map assets and fixed demonstration code are illustrative. The role switch and demo form do not establish an account or protect a route. The browser stores sample actions within the tab. This build is intended for evaluation with fictional inputs.

## Proposed trust boundaries

**Diagram 13 · Proposed security boundary.** Public-facing interactions use narrowly scoped access. Institutional staff and administrators enter through authenticated routes. Protected records and audit history remain service-scoped.

```mermaid
flowchart LR
    P["Farmer and landowner"] --> E["Scoped consent and status entry"]
    S["Institutional staff"] --> G["Authentication and authorization"]
    AD["Admin functions"] --> G
    E --> API
    G --> API
    subgraph R["Protected institutional boundary"]
        API["Application services"]
        API --> D[("Case and personal data")]
        API --> F[("Private evidence uploads")]
        API --> A[("Restricted audit history")]
    end
    X["Satellite data provider"] --> W["Scoped observation job"]
    W --> API
    API --> N["Notification gateway with minimal payload"]
```

- **Identity and data isolation.** Authenticate staff, enforce institution and resource scope server-side, expire public invitations and separate officer, supervisor and admin privileges.
- **Consent and minimization.** Capture consent and purpose before use. Limit the identity, position and evidence collected. Give the tenant a path to correct inaccurate records. Confirm retention and deletion policy with participating institutions before any real-data pilot.
- **Evidence uploads.** Plan type and size checks, private access, short-lived links, safe processing, location data controls and retention limits.
- **Service controls.** Validate inputs, rate-limit public actions, store secrets in managed server-side configuration, restrict audit exports and record actor, action, time, reason and evidence version.
- **Model governance.** Monitor plot-size and regional errors, false rejection and unnecessary verification. Evaluate gender effects with lawful, consented data and sufficient group coverage. Show uncertainty, review reasons and data limits. Only an authorized human records a consequential credit outcome.

These are intended controls. No production security, certification, penetration test or regulatory conformance assessment has been established for this prototype.
