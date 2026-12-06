# Workflows

[Architecture index](overview.md) · [Business workflow](../../README.md#our-solution) · [Judge walkthrough](../product/demo-guide.md)

## Loan application sequence

**Diagram 6 · Proposed application sequence.** The named services represent intended responsibilities. The applicant provides consent, the landowner responds, and the supervisor can request further evidence.

```mermaid
sequenceDiagram
    actor F as Farmer
    actor O as Loan officer
    actor L as Landowner
    participant A as Proposed application service
    participant E as Proposed evidence assessment
    actor V as Field verifier
    actor S as Supervisor

    F->>O: Request seasonal credit and provide consent
    O->>A: Record application, plot and consent
    A->>L: Request tenancy confirmation
    L->>A: Confirm or flag tenancy terms
    A->>E: Request plot and season assessment
    E-->>O: Evidence, quality flags and uncertainty
    alt Evidence missing or unclear
        O->>V: Assign a scoped field check
        V->>A: Submit evidence and finding
        A->>E: Reassess with verified evidence
        E-->>O: Updated evidence and reasons
    else Evidence sufficient
        O->>O: Review evidence and repayment assumptions
    end
    O->>S: Send recommendation and scenario
    S->>A: Record approval, decline or evidence return
    A-->>F: Send authorized status update
```

## Tenant-share repayment

**Diagram 9 · Proposed scenario process.** Candidate schedules would use the tenant’s share of the harvest and expenses, with assumptions kept visible for human review. The demo selects prewritten cases.

```mermaid
flowchart LR
    A["Plot area and estimated yield range"] --> D["Estimate tenant receipts"]
    B["Crop price and tenant harvest share"] --> D
    C["Rent and tenant-paid expenses"] --> E["Estimate tenant cash after costs"]
    D --> E
    E --> F["Low, expected and high harvest scenarios"]
    F --> G["Proposed harvest-aligned instalments"]
    G --> R["Officer and supervisor review"]
```

## Simulated application states

**Diagram 10 · Implemented conceptual view of the demo.** The browser tracks separate fields for application recorded, tenancy, evidence requested, verification and decision. The view below follows the recommended journey. The demo does not impose production state guards.

```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Recorded: Record sample application
    Recorded --> EvidenceRequested: Assign the boundary photo
    EvidenceRequested --> FollowUp: Record an unclear boundary
    FollowUp --> EvidenceComplete: Record a later verified field report
    EvidenceRequested --> EvidenceComplete: Record verified field report
    EvidenceComplete --> PendingDecision: Review the sample case
    PendingDecision --> Approved: Confirm demo approval
    PendingDecision --> Declined: Confirm demo decline
    PendingDecision --> Returned: Request more evidence
    Returned --> PendingDecision: Record a verified field report
```

Landowner response is recorded separately as pending, confirmed or disputed. A recorded field finding can be verified or follow-up needed. The decision field can be pending, approved, declined or needs more evidence. The demo lets a reviewer try another decision. An eventual live lifecycle would add authenticated submission, controlled review stages, transition access checks, activation and closure. Those are proposed rules.

## Flood monitoring

**Diagram 11 · Proposed portfolio workflow.** Exposure describes outstanding balances associated with intersecting plots. A portfolio manager reviews any proposed intervention.

```mermaid
flowchart LR
    S["Historical or new satellite observations"] --> F["Estimate flood extent"]
    F --> I["Intersect with financed plots"]
    L["Authorized loan balances"] --> I
    I --> E["Outstanding balance exposure"]
    E --> A["Portfolio risk alert"]
    A --> P["Portfolio manager review"]
    P --> H["Human-approved follow-up"]
    H --> U["Audit history"]
```

The current replay shows three sample frames with fixed balances and example spectral readings. Exposure is not a default probability, a quantified loss or proof of crop damage.
