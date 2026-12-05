# Frontend and documentation verification

[Project README](../../README.md) · [Frontend architecture](../architecture/frontend.md) · [Walkthrough](../product/demo-guide.md)

## Browser checks

On 5 December 2026, a clean Microsoft Edge session rendered **23 routes × 6 viewport widths × 2 languages**, or **276 checks** on the signed-out Vercel site. The same matrix was exercised on the packaged source locally. Widths were 320, 390, 768, 1024, 1440 and 1920 px. Each actor route was checked against its rendered heading and active route. The browser checks covered page overflow, duplicate IDs, labels, button clipping, table width, image availability and image proportions, internal navigation and browser errors.

The end-to-end demo exercised the guide, application intake, Bangla code, all three evidence cases, EV-014 field follow-up, harvest selection, supervisor approval/decline/return, flood replay, analytics tabs, sample role change and audit filters. Request logs were checked for same-origin static asset reads. [Visual evidence](../product/visual-walkthrough.md)

## Production and main

Verify a release by comparing the files served by the production alias with the static package built from the exact checkout recorded in Vercel. In the browser, check the loan officer repayment screen and the supervisor summary, including the expected example of Tk 12,728 and Tk 8,358 with Tk 1,086 total sample interest. The [walkthrough](../product/demo-guide.md#illustrative-repayment) lists all three fixed scenarios. [Deployment process](../architecture/deployment.md)

## Historical evidence and limits

The earlier `b9f005e` production baseline passed the same matrix and showed pre-interest repayment examples. Browser and document verification utilities run outside this repository. Cross-browser comparison, assistive-technology user testing, security testing and model evaluation remain outside this preliminary check.

To reproduce the main behavior, preview `dist/` as described in [local development](local-development.md), visit each [route](../frontend-routes.md#production-routes), switch both languages, resize to the listed widths and run the [case walkthrough](../product/demo-guide.md).
