# Frontend routes

[Live Demo](../README.md#try-the-mockup-in-2-minutes) · [Local development](engineering/local-development.md) · [Judge walkthrough](product/demo-guide.md)

## Production routes

Open any of the 23 screens directly in a signed-out browser. The two public pages and seven workspaces are served by GitHub Pages; the same files also run on Vercel.

| Actor | Page | Purpose | Production URL |
| --- | --- | --- | --- |
| Public | Landing | Product overview, sample plot timeline and demo entry | <https://arifshekhk8.github.io/aethermind-2026/> |
| Public | Demo workspaces | Links to the seven workspaces | <https://arifshekhk8.github.io/aethermind-2026/workspaces.html> |
| Farmer | Status, payments and alerts | View the case, sample instalments and flood alert | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/farmer/status> |
| Landowner | Tenancy confirmation | Review the tenancy and record a response | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/landowner/confirm> |
| Loan Officer | Applications | Browse the Boro application register and deadlines | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/officer/dashboard> |
| Loan Officer | New application | Record sample intake, consent, plot and tenancy terms | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/officer/application> |
| Loan Officer | Plot evidence | Inspect observations and compare evidence cases | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/officer/evidence> |
| Loan Officer | Repayment scenarios | Compare three prewritten harvest scenarios | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/officer/repayment> |
| Loan Officer | Evidence tasks | Review evidence assignments and follow-up | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/officer/tasks> |
| Field Verifier | Assigned tasks | Identify the priority visit and deadline | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/verifier/tasks> |
| Field Verifier | Verification report | Record a sample finding and attach the bundled reference image | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/verifier/report> |
| Supervisor | Review queue | Find cases by review status | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/supervisor/queue> |
| Supervisor | Application details | Review evidence and instalment schedule | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/supervisor/detail> |
| Supervisor | Credit decision | Record approval, decline or an evidence return | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/supervisor/decision> |
| Portfolio & Risk Manager | Portfolio overview | Inspect district balances and a sample plot map | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/portfolio/overview> |
| Portfolio & Risk Manager | Flood replay | Compare three fixed flood frames | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/portfolio/floods> |
| Portfolio & Risk Manager | Flood exposure | Inspect sample affected loan balances | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/portfolio/exposure> |
| Portfolio & Risk Manager | Lending targets | Compare illustrative targets and disbursement | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/portfolio/targets> |
| Portfolio & Risk Manager | Analytics | Compare loan counts and evidence pathways | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/portfolio/analytics> |
| Admin | Administration dashboard | Open model review, staff and audit work | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/admin/dashboard> |
| Admin | Users and roles | Browse the roster and record the sample role change | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/admin/users> |
| Admin | AI model monitoring | Review illustrative model cards and coverage | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/admin/models> |
| Admin | Audit logs | Inspect sample and current-tab events | <https://arifshekhk8.github.io/aethermind-2026/portal.html#/admin/audit> |

## Local routes

The 21 workspace links share the static portal shell. The browser uses the fragment to render the selected screen. With the static preview running, use these paths relative to the repository root.

| Role | Screens |
| --- | --- |
| Public | [Landing](../index.html), [workspace selection](../workspaces.html) |
| Farmer | [Application status, repayment and alerts](../portal.html#/farmer/status) |
| Landowner | [Tenancy confirmation](../portal.html#/landowner/confirm) |
| Loan officer | [Dashboard](../portal.html#/officer/dashboard), [new application](../portal.html#/officer/application), [plot evidence](../portal.html#/officer/evidence), [repayment scenario](../portal.html#/officer/repayment), [evidence tasks](../portal.html#/officer/tasks) |
| Field verifier | [Assigned tasks](../portal.html#/verifier/tasks), [verification report](../portal.html#/verifier/report) |
| Supervisor | [Review queue](../portal.html#/supervisor/queue), [application details](../portal.html#/supervisor/detail), [credit decision](../portal.html#/supervisor/decision) |
| Portfolio and risk manager | [Overview and map](../portal.html#/portfolio/overview), [flood alerts and replay](../portal.html#/portfolio/floods), [exposure](../portal.html#/portfolio/exposure), [lending targets](../portal.html#/portfolio/targets), [analytics](../portal.html#/portfolio/analytics) |
| Admin | [Dashboard](../portal.html#/admin/dashboard), [users and roles](../portal.html#/admin/users), [model monitoring](../portal.html#/admin/models), [audit logs](../portal.html#/admin/audit) |

For the public deployment process and checks, see [deployment](architecture/deployment.md) and [testing](engineering/testing.md).
