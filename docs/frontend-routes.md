# Local frontend routes

[Live actor workspaces](../README.md#live-demo--actor-workspaces) · [All 23 production routes](../README.md#live-route-directory) · [Local development](engineering/local-development.md) · [Judge walkthrough](product/demo-guide.md)

The 21 workspace links share the static portal shell. The browser uses the fragment to render the selected screen. Open these local paths with the static preview running.

| Role | Screens |
| --- | --- |
| Public | [Landing](../index.html), [sign-in and role selection](../signin.html) |
| Farmer | [Application status, repayment and alerts](../portal.html#/farmer/status) |
| Landowner | [Tenancy confirmation](../portal.html#/landowner/confirm) |
| Loan officer | [Dashboard](../portal.html#/officer/dashboard), [new application](../portal.html#/officer/application), [plot evidence](../portal.html#/officer/evidence), [repayment scenario](../portal.html#/officer/repayment), [evidence tasks](../portal.html#/officer/tasks) |
| Field verifier | [Assigned tasks](../portal.html#/verifier/tasks), [verification report](../portal.html#/verifier/report) |
| Supervisor | [Review queue](../portal.html#/supervisor/queue), [application details](../portal.html#/supervisor/detail), [credit decision](../portal.html#/supervisor/decision) |
| Portfolio and risk manager | [Overview and map](../portal.html#/portfolio/overview), [flood alerts and replay](../portal.html#/portfolio/floods), [exposure](../portal.html#/portfolio/exposure), [lending targets](../portal.html#/portfolio/targets), [analytics](../portal.html#/portfolio/analytics) |
| Admin | [Dashboard](../portal.html#/admin/dashboard), [users and roles](../portal.html#/admin/users), [model monitoring](../portal.html#/admin/models), [audit logs](../portal.html#/admin/audit) |

For the public deployment process and checks, see [deployment](architecture/deployment.md) and [testing](engineering/testing.md).
