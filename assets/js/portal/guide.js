import { person } from "./data.js";
import { path, t } from "./ui.js";

const steps = [
  ["farmer/status", "Farmer status", "কৃষকের আবেদন", "Start with Rahima’s SMS view.", "রহিমার SMS দিয়ে শুরু করুন।"],
  ["officer/application", "Record the application", "আবেদন নথিভুক্ত করুন", "Record consent and mark the sample plot.", "সম্মতি লিখে নমুনা প্লট চিহ্নিত করুন।"],
  ["landowner/confirm", "Confirm the tenancy", "বর্গা নিশ্চিত করুন", "Check the crop share and enter the demo code.", "ফসলের ভাগ দেখে ডেমো কোড দিন।"],
  ["officer/evidence", "Review the plot", "প্লটের প্রমাণ দেখুন", "Compare seasons and request a photo if needed.", "মৌসুম তুলনা করে প্রয়োজনে ছবি চান।"],
  ["verifier/report", "Record the field report", "মাঠের রিপোর্ট লিখুন", "Attach the included sample and choose a finding.", "দেওয়া নমুনা ছবি যুক্ত করে ফল বাছুন।"],
  ["officer/repayment", "Compare repayment scenarios", "কিস্তির দৃশ্যপট তুলনা করুন", "See how the instalments vary with harvest.", "ফসলের পরিমাণে কিস্তি কীভাবে বদলায় দেখুন।"],
  ["supervisor/detail", "Review and record a decision", "পর্যালোচনা করে সিদ্ধান্ত লিখুন", "Read the evidence trail before making a choice.", "সিদ্ধান্তের আগে প্রমাণের ইতিহাস পড়ুন।"],
  ["portfolio/floods", "Replay the flood", "বন্যার দৃশ্য আবার দেখুন", "Compare three fixed maps and sample balances.", "তিনটি নির্ধারিত মানচিত্র ও নমুনা বকেয়া দেখুন।"],
];

export function demoGuide(route) {
  const heading = t("Demo guide", "ডেমোর ধাপ");
  return `<dialog id="demo-guide" class="portal-dialog guide" aria-labelledby="demo-guide-title">
    <header>
      <div><h2 id="demo-guide-title">${heading}</h2><p>${person.application} · ${person.plot}</p></div>
      <form method="dialog"><button type="submit" class="button utility" autofocus>${t("Close", "বন্ধ করুন")}</button></form>
    </header>
    <ol class="demo-guide-list">${steps.map(([destination, en, bn, description, translation], index) =>
      `<li><a href="${path(destination)}"${route === destination ? ' aria-current="step"' : ""}>
        <span class="guide-step" aria-hidden="true">${index + 1}.</span><span><strong>${t(en, bn)}</strong><small>${t(description, translation)}</small></span>
      </a></li>`).join("")}</ol>
  </dialog>`;
}
