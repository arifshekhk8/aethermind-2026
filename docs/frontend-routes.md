# TerraProof preliminary frontend

The repository serves the HTML, CSS, JavaScript and bundled visual assets directly. Use any static file server rooted at the repository. For example, `python -m http.server 8000` opens the prototype at `http://localhost:8000/`.

## Screen routes

The workspace uses browser fragments for deep links. Each link loads the same static shell and renders the selected screen in the browser.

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

## Demonstration

Choose **Explore Demo** on the homepage or open **Demo guide** in any workspace. The guide shows your position in the walkthrough, the next step, and shortcuts to all seven roles. Record sample application **TP-0271**, consent and plot **P-0456**. Use **246810** or **২৪৬৮১০** on the landowner screen. On the plot evidence screen, compare the three fixed verification cases, then assign the boundary photo for P-0456 and record field report **EV-014**. Compare the predefined repayment scenarios, then approve, decline, or request more evidence in supervisor review. Compare the three fixed flood replay dates and follow the guide to the Admin audit log to review the actions from this browser tab.

Sample selections and the sequence shown in the demo audit trail last for the current browser tab. The site makes only same-origin static asset requests. The visualizations use fixed data, with chart geometry drawn from the sample observations. Financial and AI results are illustrative.

## Vercel

Deploy from `main` using the Other framework preset and the repository root. The build command in `vercel.json` copies the three HTML documents and their assets into `dist/`. Vercel serves that directory as static files.
