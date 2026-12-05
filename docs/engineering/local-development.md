# Local development

[Project README](../../README.md) · [Local screen directory](../frontend-routes.md) · [Static deployment](../architecture/deployment.md)

Requirements are Git, a modern web browser and Python 3 for the example preview. A recent Node.js runtime is needed only for packaging. The application has no package install step, runtime secrets or external service configuration.

```sh
git clone https://github.com/arifshekhk8/aethermind-2026.git
cd aethermind-2026
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://localhost:8000/). Choose **Explore Demo**, use the [direct local routes](../frontend-routes.md), or open the demo login. An authorized GitHub account is needed to clone while the repository is private.

To preview the generated static bundle, stop the existing server, then run:

```sh
node scripts/build-static.mjs
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

The runtime is HTML, CSS and ES modules, so a static HTTP server correctly resolves module and asset URLs. `dist/` is ignored by Git. For the demo use one tab, switch between Bangla and English and run the [testing checklist](testing.md). No in-repository automated test runner was present during the preliminary documentation audit.
