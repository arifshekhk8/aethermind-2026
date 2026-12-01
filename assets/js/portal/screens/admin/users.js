import { photoTask } from "../../data.js";
import { actions, banner, button, card, local, next, searchable, status, t, table, title } from "../../ui.js";

export default {
  route: "admin/users",
  name: title("Users and roles", "ব্যবহারকারী ও রোল"),
  render({ state }) {
    const role = state.staffRole === "reviewer" ? t("Supervisor", "সুপারভাইজার") : t("Loan officer", "ঋণ কর্মকর্তা");
    return card(t("Sample branch staff", "শাখার নমুনা স্টাফ"), banner(t("Role changes affect Tanvir’s sample record in this tab.", "রোল বদলালে এই ট্যাবে তানভীরের নমুনা রেকর্ড বদলাবে।"), "neutral")
      + searchable(t("Illustrative staff directory", "উদাহরণ স্টাফ ডিরেক্টরি"), [t("Name", "নাম"), t("Sample role", "নমুনা রোল"), t("Branch", "শাখা"), t("Status", "অবস্থা")], [
        { current: true, category: "active", cells: [t("Tanvir Hasan", "তানভীর হাসান"), role, t("Baniachong", "বানিয়াচং"), status("active")] },
        { category: "active", cells: [local(photoTask.assignee), t("Field verifier", "মাঠ যাচাইকারী"), t("Habiganj", "হবিগঞ্জ"), status("active")] },
        { category: "active", cells: [t("Farhana Ahmed", "ফারহানা আহমেদ"), t("Supervisor", "সুপারভাইজার"), t("Habiganj", "হবিগঞ্জ"), status("active")] },
        { category: "active", cells: [t("Mahmud Islam", "মাহমুদ ইসলাম"), t("Portfolio manager", "পোর্টফোলিও ম্যানেজার"), t("Habiganj", "হবিগঞ্জ"), status("active")] },
        { category: "pending", cells: [t("Shila Akter", "শিলা আক্তার"), t("Admin", "অ্যাডমিন"), t("Regional office", "আঞ্চলিক অফিস"), status("pending")] },
      ], [["active", t("Active", "সক্রিয়")], ["pending", t("Pending", "অপেক্ষমাণ")]])
      + actions(button(t("Change sample role for Tanvir", "তানভীরের নমুনা রোল বদলান"), "dialog", "staff-role"),
        next("admin/audit", "View audit trail", "অডিট নথি দেখুন")))
      + card(t("Example role responsibilities", "রোলের উদাহরণ দায়িত্ব"),
        table(t("Sample role responsibilities", "নমুনা রোলের দায়িত্ব"), [t("Role", "রোল"), t("Workflow", "কাজ")], [
          { cells: [t("Loan officer", "ঋণ কর্মকর্তা"), t("Records applications and requests evidence", "আবেদন নথিভুক্ত করেন ও প্রমাণ চান")] },
          { cells: [t("Field verifier", "মাঠ যাচাইকারী"), t("Records assigned field findings", "দায়িত্বপ্রাপ্ত মাঠের ফল লেখেন")] },
          { cells: [t("Supervisor", "সুপারভাইজার"), t("Reviews evidence and records decisions", "প্রমাণ দেখে সিদ্ধান্ত লেখেন")] },
          { cells: [t("Portfolio manager", "পোর্টফোলিও ম্যানেজার"), t("Reviews exposure and lending targets", "এক্সপোজার ও ঋণের লক্ষ্য দেখেন")] },
          { cells: [t("Admin", "অ্যাডমিন"), t("Reviews staff roles and audit entries", "স্টাফ রোল ও অডিট দেখেন")] },
        ]));
  },
};
