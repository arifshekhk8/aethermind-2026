import { person } from "../../data.js";
import { actions, card, facts, link, next, status, t, title } from "../../ui.js";

export default {
  route: "admin/dashboard",
  name: title("Admin dashboard", "অ্যাডমিন ড্যাশবোর্ড"),
  heading: title("Administration dashboard", "প্রশাসন ড্যাশবোর্ড"),
  render() {
    return card(t("Model review queue", "মডেল পর্যালোচনার তালিকা"),
      `<div class="ops-dashboard">
        <div class="ops-work">
          <div class="ops-record"><div><strong>${t("Plot boundary check", "প্লটের সীমানা যাচাই")}</strong>
            <p>${person.plot} · ${t("Baniachong, Habiganj", "বানিয়াচং, হবিগঞ্জ")}</p></div>${status("attention")}</div>
          <p>${t("Compare the flagged boundary with the field report before relying on the sample reading.", "নমুনা স্যাটেলাইট পাঠ ব্যবহার করার আগে চিহ্নিত সীমানা মাঠের রিপোর্টের সঙ্গে মিলিয়ে দেখুন।")}</p>
          ${actions(next("admin/models", "Open model monitoring", "মডেল পর্যবেক্ষণ খুলুন"))}
        </div>
        <div class="ops-counts">${facts([
          [t("Sample model cards", "নমুনা মডেল কার্ড"), "2"],
          [t("Flagged sample", "চিহ্নিত নমুনা"), "1"],
        ])}</div>
      </div>`, "ops-priority")
      + card(t("Staff access and audit", "স্টাফের প্রবেশাধিকার ও অডিট"),
        `<ul class="record-list ops-links ops-directory">
          <li><strong>${link("admin/users", t("Users and roles", "ব্যবহারকারী ও ভূমিকা"))}</strong>${t("Review the branch roster or record a sample role change.", "শাখার স্টাফ তালিকা দেখুন বা নমুনা ভূমিকা বদল নথিভুক্ত করুন।")}
            ${facts([[t("Sample staff accounts", "নমুনা স্টাফ অ্যাকাউন্ট"), "5"]])}</li>
          <li><strong>${link("admin/audit", t("Audit logs", "অডিট লগ"))}</strong>${t("Trace the application, field report and credit decision.", "আবেদন, মাঠের রিপোর্ট ও ঋণ সিদ্ধান্তের রেকর্ড দেখুন।")}</li>
        </ul>`);
  },
};
