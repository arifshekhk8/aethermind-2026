import { actions, banner, button, card, next, searchable, status, t, title } from "../../ui.js";

export default {
  route: "admin/users",
  name: title("Users and roles", "ব্যবহারকারী ও রোল"),
  render({ state }) {
    const role = state.staffRole === "reviewer" ? t("Supervisor", "সুপারভাইজার") : t("Loan officer", "ঋণ কর্মকর্তা");
    return card(t("Sample branch staff", "শাখার নমুনা স্টাফ"), banner(t("This screen illustrates role assignments. Every workspace stays available in the demo.", "এই স্ক্রিনে রোল দেওয়ার উদাহরণ। ডেমোতে সব ওয়ার্কস্পেস খোলা থাকে।"))
      + searchable(t("Illustrative staff directory", "উদাহরণ স্টাফ ডিরেক্টরি"), [t("Name", "নাম"), t("Sample role", "নমুনা রোল"), t("Branch", "শাখা"), t("Status", "অবস্থা")], [
        { current: true, category: "normal", cells: [t("Tanvir Hasan", "তানভীর হাসান"), role, t("Baniachong", "বানিয়াচং"), status("normal")] },
        { category: "normal", cells: [t("Nusrat Jahan", "নুসরাত জাহান"), t("Field verifier", "মাঠ যাচাইকারী"), t("Habiganj", "হবিগঞ্জ"), status("normal")] },
        { category: "normal", cells: [t("Farhana Ahmed", "ফারহানা আহমেদ"), t("Supervisor", "সুপারভাইজার"), t("Habiganj", "হবিগঞ্জ"), status("normal")] },
        { category: "normal", cells: [t("Mahmud Islam", "মাহমুদ ইসলাম"), t("Portfolio manager", "পোর্টফোলিও ম্যানেজার"), t("Habiganj", "হবিগঞ্জ"), status("normal")] },
        { category: "pending", cells: [t("Shila Akter", "শিলা আক্তার"), t("Admin", "অ্যাডমিন"), t("Regional office", "আঞ্চলিক অফিস"), status("pending")] },
      ], [["normal", t("Active", "সক্রিয়")], ["pending", t("Pending", "অপেক্ষমাণ")]])
      + actions(button(t("Change sample role for Tanvir", "তানভীরের নমুনা রোল বদলান"), "dialog", "staff-role"),
        next("admin/audit", "View audit trail", "অডিট নথি দেখুন")));
  },
};
