# TerraProof frontend routes

Open `index.html` and `signin.html` from the repo root or serve that folder with a static file server. Both pages use the shared tokens in `assets/css/base.css` and the layout and component classes in `assets/css/components.css`. Page-specific styles and scripts sit next to those shared assets.

## Public pages

| Route | Screen |
| --- | --- |
| `/index.html` | Landing, sample field map and evidence timeline |
| `/signin.html` | Demo sign-in, staff role selection and SMS access explanation |

## Planned actor screens

This inventory assigns 23 future screens to the seven roles in the master plan. The paths reserve a layout for future static prototypes. The public pages link only to available pages.

| Actor | Path prefix | Planned screens |
| --- | --- | --- |
| Farmer | `/farmer/` | Application status, repayment schedule, flood and crop alerts |
| Landowner | `/landowner/` | Tenancy confirmation, confirmation receipt |
| Loan officer | `/officer/` | Application queue, farmer and consent intake, plot marking, evidence review, evidence request, repayment scenario |
| Field verifier | `/verifier/` | Assigned visits, task details, field evidence capture |
| Supervisor | `/supervisor/` | Review queue, application review, decision record |
| Portfolio manager | `/portfolio/` | Portfolio map, flood alerts, exposure details |
| Admin | `/admin/` | Staff directory, role assignment, audit log |

Farmer and landowner routes represent phone-sized SMS entry points. Staff screens can share the app layout, navigation, form controls, tables and status badge styles.
