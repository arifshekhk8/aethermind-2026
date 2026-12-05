# Limitations and engineering risks

[Project README](../../README.md) · [AI evaluation plan](../architecture/ai-architecture.md) · [Security and privacy](../architecture/security-and-privacy.md)

| Area | Current limitation or proposed delivery risk | Handling |
| --- | --- | --- |
| Demo state | Public routes and fixed case values. Audit entries are tab-scoped. | Keep the prototype on sample data. Proposed authenticated access and server audit are later work. |
| Cultivation evidence | Image and chart examples are illustrative. In deployment, small plots, cloudy frames, mixed edges and seasonal shifts may produce weak evidence. | Check quality, report uncertainty and let staff request evidence or abstain. |
| Tenure and identity | A satellite cannot prove ownership, tenancy or cultivator identity. Multiple claims can be legitimate. | Confirm terms separately, evaluate overlap warnings and provide a record correction path. |
| Ground truth | Verified crop labels, individual yields and real defaults may be limited or absent. | Compare baselines, hold out districts/seasons and distinguish synthetic checks from field evaluation. |
| Financial examples | Fixed scenarios do not assess creditworthiness or provide a loan offer. | Verify proposed calculations independently and provide clear staff oversight and documentation. |
| Flood exposure | A footprint can be delayed or misclassify normally flooded rice paddies. Exposure is an outstanding balance measure. | Review imagery against event evidence and use human-approved interventions. |
| Operations | Future quota limits, poor branch connectivity, integrations and private-data stewardship increase effort. | Use licensed caches and restrained milestones. Demonstrate with disclosed fixtures if live inputs fail. |
| QA coverage | Verified in Edge at the reported widths. | Cross-browser, assistive technology, production security, field and finance validation remain separate activities. |
