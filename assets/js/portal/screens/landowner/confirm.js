import { person } from "../../data.js";
import { actions, banner, button, card, check, facts, field, local, next, p, submit, t, title } from "../../ui.js";

export default {
  route: "landowner/confirm",
  name: title("Confirm tenancy", "বর্গার তথ্য নিশ্চিত করুন"),
  render({ state }) {
    let confirmation;
    if (state.tenancy === "pending") {
      confirmation = `<form data-form="tenancy">
        ${check(t("I confirm the sample tenancy details above are correct.", "উপরের নমুনা বর্গার তথ্য সঠিক বলে নিশ্চিত করছি।"), "agree", false, "required")}
        ${field(t("Six-digit demo code", "৬ অঙ্কের ডেমো কোড"), "code", "", 'inputmode="numeric" autocomplete="off" maxlength="6" pattern="(?:246810|২৪৬৮১০)" required aria-describedby="demo-code demo-code-error"')}
        <p id="demo-code" class="phone-explanation">${t("Enter the sample code", "নমুনা কোড দিন")} <strong>${t("246810", "২৪৬৮১০")}</strong>.</p>
        <p id="demo-code-error" class="inline-error" role="alert" hidden>${t("Use the six digits shown above.", "ওপরে দেওয়া ছয়টি অঙ্ক লিখুন।")}</p>
        ${actions(submit("Confirm tenancy", "বর্গা নিশ্চিত করুন"), button(t("Report a mismatch", "অমিল জানান"), "dialog", "tenancy-dispute", "button--secondary"))}</form>`;
    } else {
      confirmation = banner(state.tenancy === "confirmed"
        ? t("Tenancy confirmed in the demo · receipt TP-0271-T.", "ডেমোতে বর্গা নিশ্চিত · রসিদ TP-0271-T।")
        : t("Mismatch recorded. Ask the branch to review the sample tenancy details.", "অমিল নথিভুক্ত হয়েছে। নমুনা বর্গার তথ্য দেখার জন্য শাখায় বলুন।"),
      state.tenancy === "confirmed" ? "ok" : "error");
    }
    return card(t("Landowner SMS confirmation", "জমির মালিকের SMS নিশ্চিতকরণ"),
      p(`Check the borga terms for application ${person.application}.`, `${person.application} আবেদনের বর্গার শর্ত দেখুন।`)
      + facts([
        [t("Landowner", "জমির মালিক"), local(person.owner)],
        [t("Farmer", "কৃষক"), local(person.name)],
        [t("Farmer’s share", "কৃষকের ফসলের ভাগ"), local(person.share)],
        [t("Sample plot", "নমুনা প্লট"), person.plot + " · " + local(person.location)],
      ])
      + `<p class="contact-row"><span>${t("Demo SMS recipient", "ডেমো SMS-এর প্রাপক")}</span><bdi>${person.ownerPhone}</bdi></p>`
      + `<section class="review-section"><h3>${t("Tenancy response", "বর্গা সম্পর্কে উত্তর")}</h3>${confirmation}</section>`
      + actions(next("officer/evidence", "Continue to plot evidence", "প্লটের প্রমাণে যান", state.tenancy === "pending"),
        next("farmer/status", "Farmer status", "কৃষকের অবস্থা", true)), "phone-summary");
  },
};
