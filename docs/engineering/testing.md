# Frontend and documentation verification

[Project README](../../README.md) · [Frontend architecture](../architecture/frontend.md) · [Walkthrough](../product/demo-guide.md)

## Fresh checks

On 5 December 2026, a clean Microsoft Edge session rendered **23 routes × 6 viewport widths × 2 languages**, or **276 checks** on the signed-out Vercel site. The same matrix was exercised on the packaged source locally. Widths were 320, 390, 768, 1024, 1440 and 1920 px. Each actor route was checked against its rendered heading and active route. The browser checks covered page overflow, duplicate IDs, labels, button clipping, table width, image availability and image proportions, internal navigation and browser errors.

The end-to-end demo exercised the guide, application intake, Bangla code, all three evidence cases, EV-014 field follow-up, harvest selection, supervisor approval/decline/return, flood replay, analytics tabs, sample role change and audit filters. Request logs were checked for same-origin static asset reads. [Visual evidence](../product/visual-walkthrough.md)

## Production and main

The verified deployment predates newer tracked **fixed** repayment values. The deployed expected example shows Tk 12,000 and Tk 8,000. Source commit `a7b8629` includes a fixed annual interest assumption of 8% and expected example instalments of Tk 12,728 and Tk 8,358, with Tk 1,086 total illustrative interest. Tk 20,000 principal and the low, expected and high choices are present in both. This docs-only release preserves the public prototype as deployed. The Vercel and local walkthroughs account for the two copies' differences.

## Historical evidence and limits

The earlier production pass at `b9f005e` reported the same 276-combination matrix and journey. The 5 December report above is a fresh run. The browser runner and temporary document renderer were used for verification outside this project. The repository has no tracked test runner, coverage or benchmark report. Cross-browser comparison, assistive-technology user testing, security testing, model evaluation and calculation validation remain outside this preliminary check.

To reproduce the main behavior, preview `dist/` as described in [local development](local-development.md), visit each [route](../../README.md#live-route-directory), switch both languages, resize to the listed widths and run the [case walkthrough](../product/demo-guide.md).
