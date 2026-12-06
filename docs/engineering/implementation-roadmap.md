# Proposed ten-day implementation plan

[Roadmap diagram](../../README.md#10-day-build-plan-1120-december) · [Proposed system](../architecture/proposed-system.md) · [Rulebook](../competition/rulebook-compliance.md)

The official window is **11 December 2026, 12:00 PM through 20 December 2026, 11:59 PM**, Bangladesh time. This plan is conditional on finalist confirmation and the organizer’s current instructions. The preliminary repository contains the static demonstration.

| Days | Must-have milestone | Dependencies and exit evidence |
| --- | --- | --- |
| 1–2 · Dec 11–12 | Establish authorized API, institution-scoped case storage, consent and plot intake. Confirm licensed Sentinel inputs for one area. | Verified access boundaries, sample plot and documented observation request. |
| 3–4 · Dec 13–14 | Construct one usable plot time series and a Boro/Aman cultivation baseline. | Time/quality flags, reproducible split, interpretable baseline and uncertain examples. |
| 5–6 · Dec 15–16 | Add uncertainty report and an explainable next-evidence selection policy. | Holdout results where available, compare budgeted policies and test unclear boundaries. |
| 7–8 · Dec 17–18 | Record field findings and human review, compare tenant scenarios, demonstrate scoped flood exposure for one event. | Consent and role workflow, request-to-review test and independent checks for fixed scenario and exposure arithmetic. |
| 9–10 · Dec 19–20 | Integrate, test, document data/model status, deploy authorized build and rehearse fallback. | One end-to-end walkthrough, assessed access rules, resource disclosure and an offline replay rehearsed. |

**MVP boundary.** Prioritize a plot observation history, quality flags, a next-evidence recommendation and a lender decision trail. Optional work includes continuous notifications, richer calendar inference, multi-district product coverage and more extensive modelling.

**Fallbacks.** If online satellite access stalls, use duly licensed observations cached during the authorized window or operate with explicitly illustrative fixtures. If labels or training resources are insufficient, use an interpretable benchmark or present evidence as insufficient. If network access fails on demo day, use a reviewed local build with disclosed cached samples. Prioritize case isolation and a complete central flow before expanding feature breadth.
