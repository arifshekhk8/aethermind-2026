import { person } from "../../data.js";
import { actions, banner, button, card, check, field, figure, local, next, p, plotFacts, select, submit, t, title } from "../../ui.js";

export default {
  route: "officer/application",
  name: title("New application", "নতুন আবেদন"),
  render({ state, step }) {
    const steps = [t("Farmer", "কৃষক"), t("Consent and landowner", "সম্মতি ও জমির মালিক"), t("Mark the plot", "প্লট চিহ্নিত করুন"), t("Tenancy terms", "বর্গার শর্ত")];
    const panels = [
      p("Use this sample record to demonstrate intake at the branch. The same applicant appears throughout the demo.", "শাখায় আবেদন নেওয়া দেখাতে এই নমুনা ব্যবহার করুন। পুরো ডেমোতে একই আবেদনকারী থাকবেন।")
        + `<div class="form-grid">${field(t("Full name", "পুরো নাম"), "farmer", local(person.name), "readonly")}
          ${field(t("Masked mobile", "আংশিক গোপন মোবাইল"), "mobile", person.phone, "readonly")}
          ${field(t("Sample NID, last four", "নমুনা NID, শেষ চার সংখ্যা"), "nid", "5521", "readonly")}
          ${field(t("Krishok Card", "কৃষক কার্ড"), "card", "KC-HBJ-0042718", "readonly")}
          ${field(t("Loan requested", "চাওয়া ঋণ"), "amount", local(person.amount), "readonly")}
          ${select(t("Loan purpose", "ঋণের উদ্দেশ্য"), "purpose", [["boro", t("Boro inputs: seed, fertiliser and irrigation", "বোরোর বীজ, সার ও সেচ")], ["irrigation", t("Boro inputs: irrigation only", "বোরোর সেচ")]], state.draft.purpose)}</div>`,
      p("Review the landowner details and record the farmer's illustrative consent.", "জমির মালিকের তথ্য দেখুন এবং কৃষকের উদাহরণ সম্মতি নথিভুক্ত করুন।")
        + `<div class="form-grid">${field(t("Landowner name", "জমির মালিকের নাম"), "owner", local(person.owner), "readonly")}
          ${field(t("Masked mobile", "আংশিক গোপন মোবাইল"), "owner-phone", person.ownerPhone, "readonly")}</div>`
        + check(t("Record the farmer’s consent to review satellite evidence for this application.", "এই আবেদনের স্যাটেলাইট প্রমাণ দেখতে কৃষকের সম্মতি নথিভুক্ত করুন।"), "consent", state.draft.consent, "required"),
      figure("growth", t("Kagapasha mauza · Dag 1147 · Choose the outlined sample plot", "কাগাপাশা মৌজা · দাগ ১১৪৭ · চিহ্নিত নমুনা প্লট বাছুন"))
        + check(t("Use sample plot P-0456 for this application.", "এই আবেদনে নমুনা প্লট P-0456 ব্যবহার করুন।"), "plot", state.draft.plot, "required"),
      plotFacts() + p("Tenancy recorded since 2019. Sample cash rent Tk 0 and uncovered harvest costs Tk 3,000.", "২০১৯ থেকে বর্গা। নমুনা নগদ ভাড়া ৳০ এবং ঋণের বাইরের ফসল কাটার খরচ ৳৩,০০০।"),
    ];
    const progress = `<ol class="wizard-steps">${steps.map((label, index) =>
      `<li${step === index ? ' aria-current="step"' : index < step ? ' class="done"' : ""}>${index + 1}. ${label}</li>`).join("")}</ol>`;
    return progress + card(steps[step], `<form data-form="application">${panels[step]}${actions(
      step > 0 ? button(t("Back", "আগে যান"), "previous-step", "", "button--secondary") : "",
      step === steps.length - 1 ? submit("Record sample application", "নমুনা আবেদন নথিভুক্ত করুন") : submit("Continue", "পরের ধাপ"))}</form>`)
      + (state.application ? banner(t("Sample application TP-0271 is recorded. Open the SMS confirmation to continue.", "নমুনা আবেদন TP-0271 নথিভুক্ত। এগোতে SMS নিশ্চিতকরণ খুলুন।"), "ok")
        + actions(next("landowner/confirm", "Open landowner SMS demo", "জমির মালিকের SMS ডেমো খুলুন"), next("officer/evidence", "Open plot evidence", "প্লটের প্রমাণ দেখুন")) : "");
  },
};
