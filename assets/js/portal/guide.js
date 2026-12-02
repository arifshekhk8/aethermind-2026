import { person } from "./data.js";
import { numberText, path, t } from "./ui.js";

const steps = [
  ["farmer/status", "Farmer status", "কৃষকের আবেদন", "Start with Rahima’s SMS view.", "রহিমার SMS দিয়ে শুরু করুন।"],
  ["officer/application", "Record the application", "আবেদন নথিভুক্ত করুন", "Record consent and mark the sample plot.", "সম্মতি লিখে নমুনা প্লট চিহ্নিত করুন।"],
  ["landowner/confirm", "Confirm the tenancy", "বর্গা নিশ্চিত করুন", "Check the crop share and enter the demo code.", "ফসলের ভাগ দেখে ডেমো কোড দিন।"],
  ["officer/evidence", "Review the plot", "প্লটের প্রমাণ দেখুন", "Compare seasons and request a photo if needed.", "মৌসুম তুলনা করে প্রয়োজনে ছবি চান।"],
  ["verifier/report", "Record the field report", "মাঠের রিপোর্ট লিখুন", "Attach the included sample and choose a finding.", "দেওয়া নমুনা ছবি যুক্ত করে ফল বাছুন।"],
  ["officer/repayment", "Compare repayment scenarios", "কিস্তির দৃশ্যপট তুলনা করুন", "See how the instalments vary with harvest.", "ফসলের পরিমাণে কিস্তি কীভাবে বদলায় দেখুন।"],
  ["supervisor/detail", "Review and record a decision", "পর্যালোচনা করে সিদ্ধান্ত লিখুন", "Read the evidence trail before making a choice.", "সিদ্ধান্তের আগে প্রমাণের ইতিহাস পড়ুন।"],
  ["portfolio/floods", "Replay the flood and check the audit", "বন্যার সময়রেখা ও অডিট দেখুন", "Compare the maps and balances, then check the audit log.", "মানচিত্র ও বকেয়া মিলিয়ে শেষে অডিট লগ দেখুন।"],
];

const relatedSteps = {
  "officer/dashboard": "officer/application",
  "officer/tasks": "officer/evidence",
  "verifier/tasks": "verifier/report",
  "supervisor/queue": "supervisor/detail",
  "supervisor/decision": "supervisor/detail",
  "portfolio/overview": "portfolio/floods",
  "portfolio/exposure": "portfolio/floods",
  "portfolio/targets": "portfolio/floods",
  "portfolio/analytics": "portfolio/floods",
  "admin/audit": "portfolio/floods",
};

export function demoGuide(route, groups) {
  const heading = t("Demo guide", "ডেমোর ধাপ");
  const current = steps.findIndex(([destination]) => destination === (relatedSteps[route] || route));
  const isLast = current === steps.length - 1;
  const [stepRoute, nextEn, nextBn] = steps[isLast ? 0 : current + 1];
  const inAudit = route === "admin/audit";
  const destination = isLast && !inAudit ? "admin/audit" : stepRoute;
  const position = current < 0
    ? t("Sample application walkthrough", "নমুনা আবেদনের ধাপ")
    : t(`Step ${current + 1} of ${steps.length}`, `${numberText(steps.length)} ধাপের মধ্যে ${numberText(current + 1)} নম্বর`);
  const nextLabel = current < 0 ? t("Start with farmer status", "কৃষকের আবেদন দিয়ে শুরু করুন")
    : inAudit ? t("Back to farmer status", "কৃষকের আবেদনে ফিরুন")
    : isLast ? t("Finish at the audit log", "অডিট লগ দেখে শেষ করুন")
    : t(`Next: ${nextEn}`, `পরের ধাপ: ${nextBn}`);
  return `<dialog id="demo-guide" class="portal-dialog guide" aria-labelledby="demo-guide-title">
    <header>
      <div><h2 id="demo-guide-title">${heading}</h2><p>${person.application} · ${person.plot}</p></div>
      <form method="dialog"><button type="submit" class="button utility" autofocus>${t("Close", "বন্ধ করুন")}</button></form>
    </header>
    <div class="guide-next"><p class="guide-position">${position}</p>
      <a class="button" href="${path(destination)}">${nextLabel}</a></div>
    <details class="guide-roles"><summary>${t("Jump to a role", "সরাসরি একটি ওয়ার্কস্পেস খুলুন")}</summary>
      <ul>${groups.map(({ name, screens }) =>
        `<li><a href="${path(screens[0].route)}">${t(name.en, name.bn)}</a></li>`).join("")}</ul>
    </details>
    <ol class="demo-guide-list">${steps.map(([destination, en, bn, description, translation], index) =>
      `<li><a href="${path(destination)}"${current === index ? ' aria-current="step"' : ""}>
        <span class="guide-step" aria-hidden="true">${numberText(index + 1)}.</span><span><strong>${t(en, bn)}</strong><small>${t(description, translation)}</small></span>
      </a></li>`).join("")}</ol>
  </dialog>`;
}
