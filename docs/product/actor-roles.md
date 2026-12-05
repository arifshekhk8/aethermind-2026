# Actor responsibilities and planned permissions

[Project README](../../README.md) · [Production route directory](../frontend-routes.md#production-routes)

## Actor interaction map

**Diagram 5 · Intended use cases.** Public actors interact with their own case in the proposed product. Staff responsibilities follow the verification and decision process.

```mermaid
flowchart LR
    subgraph Public["Farmer-facing interactions"]
        F["Farmer"] --> I["Request credit and view status"]
        L["Landowner"] --> T["Respond to tenancy request"]
    end
    subgraph Staff["Institutional responsibilities"]
        O["Loan officer"] --> E["Record plot, assess evidence and recommend"]
        V["Field verifier"] --> P["Record assigned field finding"]
        S["Supervisor"] --> D["Review and decide"]
        R["Portfolio and risk manager"] --> M["Review portfolio and exposure"]
        A["Admin"] --> U["Manage access and inspect audit"]
    end
    I --> E
    T --> E
    E --> P
    P --> D
    E --> D
    D --> M
    D --> U
```

| Actor | Evidence or data needed | Available demo action | Proposed access scope |
| --- | --- | --- | --- |
| [Farmer](https://terraproof-aethermind-2026.vercel.app/portal.html#/farmer/status) | Application reference, status, instalments and flood alerts | View case tabs and open related demo journeys | Own application and borrower-facing messages |
| [Landowner](https://terraproof-aethermind-2026.vercel.app/portal.html#/landowner/confirm) | Plot identity, tenancy and share | Confirm with sample code or record mismatch | Only the invited tenancy request and necessary details |
| [Loan Officer](https://terraproof-aethermind-2026.vercel.app/portal.html#/officer/dashboard) | Farmer consent, plot, records and uncertain evidence | Record intake, select scenario, assign evidence task | Institution- and branch-scoped assigned cases |
| [Field Verifier](https://terraproof-aethermind-2026.vercel.app/portal.html#/verifier/tasks) | Assigned request, location, due date and reference image | Submit bundled image with a verified or follow-up result | Assigned task and the minimum case details required |
| [Supervisor](https://terraproof-aethermind-2026.vercel.app/portal.html#/supervisor/queue) | Evidence trail, costs, proposed instalments and review reason | Record approve, decline or return | Assigned institutional review queue and decision rights |
| [Portfolio & Risk Manager](https://terraproof-aethermind-2026.vercel.app/portal.html#/portfolio/overview) | Area loan totals, outstanding balance, overlays and alerts | Replay flood frames and compare sample loan figures | Institution portfolio and authorized case drill-downs |
| [Admin](https://terraproof-aethermind-2026.vercel.app/portal.html#/admin/dashboard) | Staff roster, model references and event history | Try sample role change and search the audit | Scoped administration, with access and exports audited |

## Proposed authorization matrix

**V** means view within the scope above. **W** means submit or change only the assigned resource. A dash indicates no routine access. These are design constraints for a future system. Every demo URL is public.

| Resource or action | Farmer | Landowner | Officer | Verifier | Supervisor | Portfolio | Admin |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Farmer record and consent | V/W own | — | V/W | — | V | — | — |
| Tenancy confirmation | V own | V/W invited | V/W request | — | V | — | — |
| Plot registration and overlap | V own | V invited | V/W | V task | V | V scoped | — |
| Evidence assessment | V summary | — | V/W request | V task | V | V summary | V model review |
| Verification report | — | — | V | V/W assigned | V | — | — |
| Repayment scenarios | V approved schedule | — | V/W propose | — | V | V aggregates | — |
| Officer recommendation | — | — | V/W | — | V | — | — |
| Credit decision | V outcome | — | V | — | V/W | V outcome context | V audit |
| Portfolio monitoring | V own notices | — | V scoped | — | V scoped | V/W follow-up | V audit |
| Staff administration | — | — | — | — | — | — | V/W |
| Audit records | — | — | V case events | V own tasks | V case events | V portfolio events | V authorized |
