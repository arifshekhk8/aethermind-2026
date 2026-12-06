# Judge walkthrough

[Live prototype](https://arifshekhk8.github.io/aethermind-2026/) · [Actor workspaces](../../README.md#try-the-mockup-in-2-minutes) · [All 23 routes](../frontend-routes.md#production-routes) · [Visual walkthrough](visual-walkthrough.md)

Use the same browser tab to preserve the sample story. Open the **Demo guide** from the workspace header for role shortcuts. No account is required. Rahima Begum’s illustrative case is **TP-0271**, plot **P-0456**, **0.27 ha** in Kagapasha, Baniachong, Habiganj. The stated tenant share is **half the harvest** and the requested principal is **Tk 20,000**.

| Step | Screen | Interaction and expected result |
| --- | --- | --- |
| 1 | [Landing](https://arifshekhk8.github.io/aethermind-2026/) | Choose **Explore Demo**. The public intro explains which evidence satellites can support. |
| 2 | [Farmer status](https://arifshekhk8.github.io/aethermind-2026/portal.html#/farmer/status) | Open application status, repayment and alert tabs. Confirm their relationship to TP-0271. |
| 3 | [New application](https://arifshekhk8.github.io/aethermind-2026/portal.html#/officer/application) | Select a loan purpose, continue, check sample consent and tick the box for the outlined plot. Review the tenancy terms and record sample application TP-0271. |
| 4 | [Landowner confirmation](https://arifshekhk8.github.io/aethermind-2026/portal.html#/landowner/confirm) | Check the terms, confirm agreement, enter fictional confirmation code **246810** or **২৪৬৮১০**, and submit. The code is for the form only. The receipt is TP-0271-T. Use **Report a mismatch** in a fresh session to try the alternative response. |
| 5 | [Plot evidence](https://arifshekhk8.github.io/aethermind-2026/portal.html#/officer/evidence) | Change the observation date and compare crop and flood readings. Note the plot outline, sample values and AI-assisted illustration label. |
| 6 | [Evidence cases](https://arifshekhk8.github.io/aethermind-2026/portal.html#/officer/evidence) | Compare P-0456 (unclear boundary), P-0471 (clear readings) and P-0492 (overlapping claim). On the active P-0456 case, choose **Request geotagged photo** and confirm assignment of **EV-014**. |
| 7 | [Assigned tasks](https://arifshekhk8.github.io/aethermind-2026/portal.html#/verifier/tasks) and [report](https://arifshekhk8.github.io/aethermind-2026/portal.html#/verifier/report) | Open the verification report, select a result, check the attachment box and record the report. For the main path, select **Cultivation visible at marked boundary**. This uses the bundled image, with no file upload or visit recorded outside the tab. |
| 8 | [Repayment scenarios](https://arifshekhk8.github.io/aethermind-2026/portal.html#/officer/repayment) | Switch between low, expected and high harvest and compare the [fixed illustrative instalments](#illustrative-repayment). The tenant’s share and costs stay in context. |
| 9 | [Application details](https://arifshekhk8.github.io/aethermind-2026/portal.html#/supervisor/detail) and [credit decision](https://arifshekhk8.github.io/aethermind-2026/portal.html#/supervisor/decision) | Inspect evidence and repayment, then confirm an approval, decline or request for more evidence. Choose a sample reason where offered. |
| 10 | [Flood replay](https://arifshekhk8.github.io/aethermind-2026/portal.html#/portfolio/floods) | Select 17 April, 24 April and 21 May 2026 and compare the map and outstanding exposure. Sample peak exposure is Tk 3.84 lakh across 18 loans. |
| 11 | [Audit log](https://arifshekhk8.github.io/aethermind-2026/portal.html#/admin/audit) | Filter events or search TP-0271 or EV-014 to trace the case. The log combines sample baseline records and actions recorded in this tab. |

**Follow-up path.** If a supervisor requests more evidence, reopen EV-014 from the officer tasks, revisit the verifier report and record a verified finding to return the decision to pending. A declined outcome displays its stated reason, while approval can be viewed from the Farmer portal and followed into the illustrative portfolio.

**Reset.** A reload in the same tab normally restores the sample selections. Open a clean browser session or a fresh private window without duplicating the current tab to start from the defaults. Without browser storage, the portal can continue within the page using in-memory state.

## Illustrative repayment

The fixed examples use **Tk 20,000** principal and **8% annual sample interest** on the outstanding principal, from an illustrative disbursement on **10 December 2026**. The principal and interest reconcile with the two displayed instalments in each scenario.

| Harvest | Due 25 May 2027 | Due 15 December 2027 | Total sample interest | Total instalments |
| --- | ---: | ---: | ---: | ---: |
| Low | Tk 8,728 | Tk 12,537 | Tk 1,265 | Tk 21,265 |
| Expected | Tk 12,728 | Tk 8,358 | Tk 1,086 | Tk 21,086 |
| High | Tk 14,728 | Tk 6,268 | Tk 996 | Tk 20,996 |

Selecting a harvest loads a predefined record from [the sample data](../../assets/js/portal/data.js).
