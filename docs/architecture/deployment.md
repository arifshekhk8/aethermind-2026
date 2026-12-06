# Deployment

[Architecture index](overview.md) · [Deployment diagrams](../../README.md#deployment) · [Local setup](../engineering/local-development.md)

The [live mockup](https://arifshekhk8.github.io/aethermind-2026/) is served by **GitHub Pages** straight from the `main` branch of this repository. An empty `.nojekyll` file makes GitHub serve the HTML, CSS, JavaScript, fonts and illustrative maps exactly as committed, so every push to `main` updates the site within about a minute.

The same files also run on [Vercel](https://terraproof-aethermind-2026.vercel.app/). The [Vercel configuration](../../vercel.json) specifies no framework, an empty install command, `node scripts/build-static.mjs` and output directory `dist`, and redirects the old `/signin.html` address to `/workspaces.html`. The Vercel project is not connected to Git yet, so a maintainer redeploys it from the project dashboard after changes.

Before a release, build with `node scripts/build-static.mjs`, open both addresses in a signed-out browser and check the seven actor routes.

For proposed services, Diagram 14b describes a possible hosting layout with an application service, worker, managed geospatial storage, private object storage and monitoring. Service placement, identity, credentials, retention and deployment controls are decisions for the authorized build period.
