import { decisionReasons, person } from "./data.js";
import { local, select, t } from "./ui.js";

const dialogs = {
  request: {
    title: ["Request a geotagged photo", "অবস্থানসহ ছবি চান"],
    message: ["Assign sample task EV-014 to field verifier Nusrat Jahan for plot P-0456.", "প্লট P-0456-এর নমুনা কাজ EV-014 যাচাইকারী নুসরাত জাহানকে দিন।"],
    confirm: ["Assign sample task", "নমুনা কাজ বরাদ্দ করুন"],
  },
  "tenancy-dispute": {
    title: ["Report a tenancy mismatch", "বর্গার অমিল জানান"],
    message: ["Flag the sample tenancy for the loan officer to review.", "ঋণ কর্মকর্তার পর্যালোচনার জন্য নমুনা বর্গা চিহ্নিত করুন।"],
    confirm: ["Record mismatch", "অমিল নথিভুক্ত করুন"],
  },
  approved: {
    title: ["Approve demo application", "ডেমো আবেদন অনুমোদন করুন"],
    message: ["Record an illustrative decision for TP-0271.", "TP-0271-এর জন্য একটি উদাহরণ সিদ্ধান্ত নথিভুক্ত করুন।"],
    confirm: ["Confirm demo approval", "ডেমো অনুমোদন নিশ্চিত করুন"],
  },
  rejected: {
    title: ["Decline demo application", "ডেমো আবেদন প্রত্যাখ্যান করুন"],
    message: ["Record why sample application TP-0271 would need to be declined.", "নমুনা আবেদন TP-0271 কেন প্রত্যাখ্যান হবে তা নথিভুক্ত করুন।"],
    confirm: ["Confirm demo decline", "ডেমো প্রত্যাখ্যান নিশ্চিত করুন"],
  },
  "needs-evidence": {
    title: ["Send back for more evidence", "আরও প্রমাণের জন্য ফেরত দিন"],
    message: ["Return TP-0271 for a follow-up on sample field task EV-014.", "নমুনা মাঠের কাজ EV-014 আবার দেখার জন্য TP-0271 ফেরত দিন।"],
    confirm: ["Request follow-up", "আবার যাচাই চান"],
  },
  "staff-role": {
    title: ["Change sample staff role", "নমুনা স্টাফ রোল বদলান"],
    message: ["Select an example role for Tanvir Hasan.", "তানভীর হাসানের জন্য একটি উদাহরণ রোল বাছুন।"],
    confirm: ["Record sample role", "নমুনা রোল নথিভুক্ত করুন"],
  },
};

export function showDialog(dialog, action, state) {
  const configuration = dialogs[action];
  if (!configuration) return;
  const isDecision = action === "approved" || action === "rejected";
  const reasons = action === "approved" ? ["evidence"] : ["tenancy", "field"];
  const detail = isDecision
    ? select(t("Reason for the record", "নথির জন্য কারণ"), "reason", reasons.map((key) => [key, local(decisionReasons[key])]), state.decisionReason)
    : action === "staff-role"
      ? select(t("Sample role", "নমুনা রোল"), "role", [["officer", t("Loan officer", "ঋণ কর্মকর্তা")], ["reviewer", t("Supervisor", "সুপারভাইজার")]], state.staffRole)
      : "";
  dialog.innerHTML = `<form data-form="dialog" data-dialog-action="${action}">
    <h2 id="dialog-title">${local(configuration.title)}</h2><p>${local(configuration.message)}</p>${detail}
    <div class="button-group"><button class="button button--secondary" type="button" data-action="cancel-dialog" autofocus>${t("Cancel", "বাতিল")}</button>
    <button class="button ${action === "rejected" ? "button--danger" : ""}" type="submit">${local(configuration.confirm)}</button></div></form>`;
  dialog.showModal();
}

export function recordDialog(action, data, state) {
  switch (action) {
    case "request":
      state.evidence = true;
      return t(`Sample photo request ${person.task} assigned to Nusrat Jahan.`, `নমুনা ছবির কাজ ${person.task} নুসরাত জাহানকে দেওয়া হয়েছে।`);
    case "tenancy-dispute":
      state.tenancy = "declined";
      return t("Sample mismatch recorded.", "নমুনা অমিল নথিভুক্ত।");
    case "needs-evidence":
      state.decision = action;
      state.decisionReason = "field";
      state.evidence = true;
      state.visit = "followup";
      return t("Sample case returned for field evidence. Open EV-014 to follow up.", "নমুনা আবেদন মাঠের প্রমাণের জন্য ফেরত গেছে। আবার দেখতে EV-014 খুলুন।");
    case "approved":
    case "rejected":
      state.decision = action;
      state.decisionReason = data.get("reason");
      return t("Sample credit decision recorded.", "নমুনা ঋণ সিদ্ধান্ত নথিভুক্ত।");
    case "staff-role":
      state.staffRole = data.get("role");
      return t("Sample staff role recorded.", "নমুনা স্টাফ রোল নথিভুক্ত।");
    default:
      return "";
  }
}
