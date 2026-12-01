import { person } from "../../data.js";
import { actions, banner, button, card, check, field, local, next, p, plotFacts, submit, t, title } from "../../ui.js";

export default {
  route: "landowner/confirm",
  name: title("Confirm tenancy", "বর্গার তথ্য নিশ্চিত করুন"),
  render({ state }) {
    let confirmation;
    if (state.tenancy === "pending") {
      confirmation = `<form data-form="tenancy">
        ${check(t("I confirm the sample tenancy details above are correct.", "উপরের নমুনা বর্গার তথ্য সঠিক বলে নিশ্চিত করছি।"), "agree", false, "required")}
        ${field(t("Six-digit demo code", "৬ সংখ্যার ডেমো কোড"), "code", "", 'inputmode="numeric" autocomplete="off" maxlength="6" pattern="246810" required aria-describedby="demo-code"')}
        <p id="demo-code" class="phone-explanation">${t("Sample code: 246810. Use it to illustrate an SMS confirmation.", "নমুনা কোড: 246810। SMS নিশ্চিতকরণ দেখাতে এটি ব্যবহার করুন।")}</p>
        ${actions(submit("Confirm tenancy", "বর্গা নিশ্চিত করুন"), button(t("Report a mismatch", "অমিল জানান"), "dialog", "tenancy-dispute", "button--secondary"))}</form>`;
    } else {
      confirmation = banner(state.tenancy === "confirmed"
        ? t("Tenancy confirmed in the demo · receipt TP-0271-T.", "ডেমোতে বর্গা নিশ্চিত · রসিদ TP-0271-T।")
        : t("Mismatch recorded in the demo. The loan officer can review the details.", "ডেমোতে অমিল নথিভুক্ত। ঋণ কর্মকর্তা তথ্য দেখে নিতে পারবেন।"),
      state.tenancy === "confirmed" ? "ok" : "error");
    }
    return card(t("Landowner SMS confirmation", "জমির মালিকের SMS নিশ্চিতকরণ"),
      p(`Sample link for ${local(person.owner)} · ${person.ownerPhone}. Confirm the farmer, plot and crop share below.`,
        `${local(person.owner)}-এর নমুনা লিংক · ${person.ownerPhone}। নিচের কৃষক, প্লট ও ফসলের অংশ নিশ্চিত করুন।`)
      + plotFacts() + confirmation
      + actions(next("officer/evidence", "Continue to plot evidence", "প্লটের প্রমাণে যান"), next("farmer/status", "Farmer status", "কৃষকের অবস্থা")));
  },
};
