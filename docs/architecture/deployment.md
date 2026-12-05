# Deployment

[Architecture index](overview.md) · [Deployment diagrams](../../README.md#deployment) · [Local setup](../engineering/local-development.md)

The existing [production site](https://terraproof-aethermind-2026.vercel.app/) serves standalone HTML, CSS, JavaScript, fonts and illustrative maps. The [Vercel configuration](../../vercel.json) specifies no framework, an empty install command, `node scripts/build-static.mjs` and output directory `dist`. The packaging script copies the runtime files and excludes repository documentation from the static bundle.

The verified production release for commit `b9f005e` used the Vercel CLI from a clean `main` checkout. The latest source also contains fixed repayment examples added after that deployment. [Production record](https://vercel.com/meherabmehus-projects/terraproof-aethermind-2026/EdNBpzH5hcHPnCk51c8yX1KqErMX) · [QA scope and differences](../engineering/testing.md)

For a future authorized frontend release, verify the target project and branch, build from a clean checkout and deploy to the existing linked Vercel project. An authorized maintainer can deploy with `vercel deploy --prod` after confirming the Vercel scope. Sign out before checking the public alias and render the actor routes in a browser. Git auto-deployment has not been established by the verified release history. A documentation-only change does not alter the static deploy output.

For proposed services, Diagram 14b describes a possible hosting layout with an application service, worker, managed geospatial storage, private object storage and monitoring. Service placement, identity, credentials, retention and deployment controls are decisions for the authorized build period.
