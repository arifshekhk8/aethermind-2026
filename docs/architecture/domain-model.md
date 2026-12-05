# Conceptual domain relationships

[Architecture index](overview.md) · [Proposed system](proposed-system.md)

> Proposed domain concepts for the authorized final-round period.

## Domain relationships

**Diagram 12 · Conceptual relationships.** The relation map shows responsibilities and evidence provenance. It specifies no physical storage structure.

```mermaid
flowchart LR
    I["Financial institution"] --> S["Staff"]
    I --> A["Application"]
    F["Farmer"] --> A
    F --> T["Tenancy arrangement"]
    O["Landowner"] --> T
    T --> P["Plot"]
    T --> A
    P --> A
    A --> E["Evidence"]
    A --> V["Verification request"]
    S --> V
    V --> E
    E --> R["Repayment scenario"]
    A --> R
    S --> D["Decision"]
    R --> D
    D --> L["Loan"]
    L --> U["Portfolio alert"]
    P --> U
    A --> X["Audit event"]
    D --> X
    U --> X
```

An institution owns its case records and assigns staff responsibilities. An application links a farmer and the plot under review. A tenancy arrangement records the claim, crop share and the parties’ responses. Evidence is tied to its observation or submission context and verification requests. A supervisor decision uses a reviewed repayment scenario and evidence version. A loan would follow an approved workflow, and its location and balance would inform portfolio alerts. Audit events connect human actions and produced evidence to a case. Coordinates, contact records and uploads are sensitive even when stored separately.
