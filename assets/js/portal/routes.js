import farmerStatus from "./screens/farmer/status.js";
import tenancy from "./screens/landowner/confirm.js";
import officerDashboard from "./screens/officer/dashboard.js";
import application from "./screens/officer/application.js";
import evidence from "./screens/officer/evidence.js";
import repayment from "./screens/officer/repayment.js";
import officerTasks from "./screens/officer/tasks.js";
import verifierTasks from "./screens/verifier/tasks.js";
import verification from "./screens/verifier/report.js";
import queue from "./screens/supervisor/queue.js";
import detail from "./screens/supervisor/detail.js";
import decision from "./screens/supervisor/decision.js";
import overview from "./screens/portfolio/overview.js";
import floods from "./screens/portfolio/floods.js";
import exposure from "./screens/portfolio/exposure.js";
import targets from "./screens/portfolio/targets.js";
import analytics from "./screens/portfolio/analytics.js";
import adminDashboard from "./screens/admin/dashboard.js";
import users from "./screens/admin/users.js";
import models from "./screens/admin/models.js";
import audit from "./screens/admin/audit.js";
import { title } from "./ui.js";

export const groups = [
  { name: title("Farmer", "কৃষক"), screens: [farmerStatus], sms: true },
  { name: title("Landowner", "জমির মালিক"), screens: [tenancy], sms: true },
  { name: title("Loan officer", "ঋণ কর্মকর্তা"), screens: [officerDashboard, application, evidence, repayment, officerTasks] },
  { name: title("Field verifier", "মাঠ যাচাইকারী"), screens: [verifierTasks, verification] },
  { name: title("Supervisor", "সুপারভাইজার"), screens: [queue, detail, decision] },
  { name: title("Portfolio manager", "পোর্টফোলিও ম্যানেজার"), screens: [overview, floods, exposure, targets, analytics] },
  { name: title("Admin", "অ্যাডমিন"), screens: [adminDashboard, users, models, audit] },
];

export const routes = new Map(groups.flatMap((group) =>
  group.screens.map((screen) => [screen.route, { screen, group }])));
