import { actions, card, grid, next, p, stat, stats, status, t, title } from "../../ui.js";

export default {
  route: "admin/dashboard",
  name: title("Admin dashboard", "অ্যাডমিন ড্যাশবোর্ড"),
  heading: title("Administration dashboard", "প্রশাসন ড্যাশবোর্ড"),
  render() {
    return stats(stat(t("Sample staff accounts", "নমুনা স্টাফ অ্যাকাউন্ট"), "5"),
      stat(t("Sample model cards", "নমুনা মডেল কার্ড"), "2"),
      stat(t("Sample review alerts", "নমুনা পর্যালোচনা সতর্কতা"), "1", "attention"))
      + grid(card(t("Staff and permissions", "স্টাফ ও অনুমতি"), p("Review example roles for staff in the Habiganj branch.", "হবিগঞ্জ শাখার স্টাফের উদাহরণ রোল দেখুন।")
        + actions(next("admin/users", "Open users and roles", "ব্যবহারকারী ও রোল খুলুন"))),
      card(t("Prototype health", "প্রোটোটাইপ অবস্থা"), status("attention")
        + p("The sample model card flags lower coverage in mixed field boundaries. The audit example shows how a review would be recorded.", "নমুনা মডেল কার্ড মিশ্র মাঠের সীমানায় কম কভারেজ চিহ্নিত করে। অডিটের উদাহরণে পর্যালোচনা কীভাবে রাখা হবে দেখানো হয়েছে।")
        + actions(next("admin/models", "Open model monitoring", "মডেল পর্যবেক্ষণ খুলুন"), next("admin/audit", "Open audit logs", "অডিট লগ খুলুন"))));
  },
};
