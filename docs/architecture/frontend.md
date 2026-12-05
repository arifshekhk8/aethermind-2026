# Implemented preliminary frontend

[Architecture index](overview.md) · [Frontend routes](../frontend-routes.md) · [Testing](../engineering/testing.md)

Vercel serves three static documents. `index.html` contains the product story and interactive sample timeline. `signin.html` contains the simulated lender form and direct workspace links. `portal.html` loads the portal shell and module entry point. The [frontend diagram](../../README.md#current-frontend) shows all runtime boundaries.

| Area | Source | Responsibility |
| --- | --- | --- |
| Styles and identity | [Stylesheets](../../assets/css) and [local fonts](../../assets/fonts) | Shared theme tokens, responsive layout, component styling and Anek Bangla. |
| Public pages | [Landing timeline](../../assets/js/evidence.js), [public language](../../assets/js/public-language.js), [login form](../../assets/js/signin.js) | Canvas chart and map-frame controls, public language preference and simulated sign-in feedback. |
| Workspace routing | [main.js](../../assets/js/portal/main.js), [routes.js](../../assets/js/portal/routes.js) | Read `#/actor/page`, find its screen, render the shell and delegate input handlers. Unknown fragments fall back to the officer dashboard. |
| Page modules | [screens](../../assets/js/portal/screens) | Twenty-one view modules organized by seven actors. Routes point to page render functions and interactive views. |
| Common presentation | [ui.js](../../assets/js/portal/ui.js), [dialogs](../../assets/js/portal/dialogs.js), [guide](../../assets/js/portal/guide.js) | Tables, labels, actions, accessible tabs, fixed chart and map views, decisions and a guided walkthrough. |
| Sample data and state | [data.js](../../assets/js/portal/data.js), [session.js](../../assets/js/portal/session.js) | Illustrative records and tab-scoped state, with defensive normalization and a memory fallback. |
| Static visual assets | [maps](../../assets/maps) | Bundled WebP frames with AI-assistance disclosures in the interface. |
| Packaging | [build-static.mjs](../../scripts/build-static.mjs), [Vercel settings](../../vercel.json) | Copy HTML and public assets to `dist/` for static hosting. |

Selected controls write the simulated application, tenancy, evidence, scenario, decision and activity fields to browser `sessionStorage`. A reload in that tab normally restores the sample case. Navigation resets transient controls such as the flood replay position. Language selection is stored separately in the same browser tab.

The map changes by switching between bundled images. The landing timeline plots fixed observations in Canvas 2D. Portal charts render fixed values with CSS bars. Choosing a repayment scenario selects a predefined record. The deployed frontend has no runtime external library dependencies, data API, account service or generated model output.
