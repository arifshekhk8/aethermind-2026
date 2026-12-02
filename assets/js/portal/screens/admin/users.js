import { photoTask } from "../../data.js";
import { actions, button, card, facts, local, next, p, searchable, status, t, table, title } from "../../ui.js";

export default {
  route: "admin/users",
  name: title("Users and roles", "ব্যবহারকারী ও ভূমিকা"),
  render({ state }) {
    const role = state.staffRole === "reviewer" ? t("Supervisor", "সুপারভাইজার") : t("Loan officer", "ঋণ কর্মকর্তা");
    const directory = card(t("Branch staff directory", "শাখার স্টাফ তালিকা"),
      searchable(t("Illustrative staff directory", "নমুনা স্টাফ তালিকা"), [t("Name", "নাম"), t("Sample role", "নমুনা ভূমিকা"), t("Branch", "শাখা"), t("Status", "অবস্থা")], [
        { current: true, category: "active", cells: [t("Tanvir Hasan", "তানভীর হাসান"), role, t("Baniachong", "বানিয়াচং"), status("active")] },
        { category: "active", cells: [local(photoTask.assignee), t("Field verifier", "মাঠ যাচাইকারী"), t("Habiganj", "হবিগঞ্জ"), status("active")] },
        { category: "active", cells: [t("Farhana Ahmed", "ফারহানা আহমেদ"), t("Supervisor", "সুপারভাইজার"), t("Habiganj", "হবিগঞ্জ"), status("active")] },
        { category: "active", cells: [t("Mahmud Islam", "মাহমুদ ইসলাম"), t("Portfolio manager", "পোর্টফোলিও ম্যানেজার"), t("Habiganj", "হবিগঞ্জ"), status("active")] },
        { category: "pending", cells: [t("Shila Akter", "শিলা আক্তার"), t("Admin", "অ্যাডমিন"), t("Regional office", "আঞ্চলিক অফিস"), status("pending")] },
      ], [["active", t("Active", "সক্রিয়")], ["pending", t("Pending", "অপেক্ষমাণ")]]), "ops-register");
    const selected = card(t("Selected staff record", "নির্বাচিত স্টাফ রেকর্ড"),
        facts([[t("Staff member", "স্টাফ সদস্য"), t("Tanvir Hasan", "তানভীর হাসান")], [t("Current role", "বর্তমান ভূমিকা"), role]])
        + p("Changes apply to this sample record in the current tab.", "পরিবর্তন শুধু এই ট্যাবের নমুনা রেকর্ডে দেখা যাবে।")
        + actions(button(t("Change sample role for Tanvir", "তানভীরের নমুনা ভূমিকা বদলান"), "dialog", "staff-role"),
          next("admin/audit", "View audit trail", "অডিট নথি দেখুন", true)), "ops-selected");
    const responsibilities = card(t("Role responsibilities", "ভূমিকা অনুযায়ী দায়িত্ব"),
        table(t("Sample role responsibilities", "নমুনা ভূমিকার দায়িত্ব"), [t("Role", "ভূমিকা"), t("Workflow", "কাজ")], [
          { cells: [t("Loan officer", "ঋণ কর্মকর্তা"), t("Records applications and requests evidence", "আবেদন নথিভুক্ত করেন ও প্রমাণ চান")] },
          { cells: [t("Field verifier", "মাঠ যাচাইকারী"), t("Records assigned field findings", "দায়িত্বপ্রাপ্ত মাঠের ফল লেখেন")] },
          { cells: [t("Supervisor", "সুপারভাইজার"), t("Reviews evidence and records decisions", "প্রমাণ দেখে সিদ্ধান্ত লেখেন")] },
          { cells: [t("Portfolio manager", "পোর্টফোলিও ম্যানেজার"), t("Reviews exposure and lending targets", "এক্সপোজার ও ঋণের লক্ষ্য দেখেন")] },
          { cells: [t("Admin", "অ্যাডমিন"), t("Reviews staff roles and audit entries", "স্টাফের ভূমিকা ও অডিট দেখেন")] },
        ]));
    return `<div class="portal-grid portal-grid--primary ops-staff-layout">
      ${directory}<div class="ops-stack">${selected}${responsibilities}</div>
    </div>`;
  },
};
