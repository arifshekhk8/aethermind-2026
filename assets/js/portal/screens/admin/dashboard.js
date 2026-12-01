import { card, link, stat, stats, status, t, title } from "../../ui.js";

export default {
  route: "admin/dashboard",
  name: title("Admin dashboard", "অ্যাডমিন ড্যাশবোর্ড"),
  heading: title("Administration dashboard", "প্রশাসন ড্যাশবোর্ড"),
  render() {
    return stats(stat(t("Sample staff accounts", "নমুনা স্টাফ অ্যাকাউন্ট"), "5"),
      stat(t("Sample model cards", "নমুনা মডেল কার্ড"), "2"),
      stat(t("Sample review alerts", "নমুনা পর্যালোচনা সতর্কতা"), "1", "attention"))
      + card(t("Administration work", "প্রশাসনের কাজ"), `<ul class="record-list">
        <li><strong>${link("admin/users", t("Users and roles", "ব্যবহারকারী ও রোল"))}</strong>${t("Review the sample branch roster and record an example role change.", "শাখার নমুনা তালিকা দেখে রোল বদলের উদাহরণ লিখুন।")}</li>
        <li><strong>${link("admin/models", t("AI model monitoring", "AI মডেল পর্যবেক্ষণ"))}</strong>${t("Review the flagged plot boundary in the example model cards.", "উদাহরণ মডেল কার্ডে চিহ্নিত প্লটের সীমানা দেখুন।")} ${status("attention")}</li>
        <li><strong>${link("admin/audit", t("Audit logs", "অডিট লগ"))}</strong>${t("Trace the sample application, verification and credit decision.", "নমুনা আবেদন, যাচাই ও ঋণ সিদ্ধান্তের ধাপ দেখুন।")}</li>
      </ul>`);
  },
};
