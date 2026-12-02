export const person = {
  name: ["Rahima Begum", "রহিমা বেগম"],
  owner: ["Abdul Malek", "আবদুল মালেক"],
  id: "F-0123",
  phone: "+880 17•• ••3307",
  ownerPhone: "+880 18•• ••4821",
  application: "TP-0271",
  task: "EV-014",
  plot: "P-0456",
  location: ["Kagapasha, Baniachong, Habiganj", "কাগাপাশা, বানিয়াচং, হবিগঞ্জ"],
  share: ["Half of the harvest", "ফসলের অর্ধেক"],
  size: ["0.27 ha", "০.২৭ হেক্টর"],
  season: ["Boro 2027", "বোরো ২০২৭"],
  amount: ["Tk 20,000", "৳২০,০০০"],
};

export const defaults = {
  application: false,
  tenancy: "pending",
  evidence: false,
  visit: "pending",
  scenario: "expected",
  decision: "pending",
  draft: { purpose: "boro", consent: false, plot: false },
  decisionReason: "",
  staffRole: "",
  activity: [],
};

export const photoTask = {
  assignee: ["Nusrat Jahan", "নুসরাত জাহান"],
  due: ["12 Dec 2026", "১২ ডিসেম্বর ২০২৬"],
};

export function taskStatus(state) {
  if (state.visit !== "pending") return state.visit;
  return state.evidence ? "requested" : "available";
}

export const activityKinds = ["application", "tenancy", "photo", "report", "decision", "staff"];

export const decisionReasons = {
  evidence: ["Evidence and seasonal schedule reviewed", "প্রমাণ ও মৌসুমি কিস্তি পর্যালোচনা করা হয়েছে"],
  tenancy: ["Tenancy details need another review", "বর্গার তথ্য আবার দেখতে হবে"],
  field: ["Field evidence needs another visit", "মাঠের প্রমাণের জন্য আরেকবার যেতে হবে"],
};

export const tags = {
  pending: ["Pending", "অপেক্ষমাণ", "attention"],
  planned: ["Planned", "পরিকল্পিত", "neutral"],
  saved: ["Recorded", "নথিভুক্ত", "ok"],
  confirmed: ["Confirmed", "নিশ্চিত", "ok"],
  declined: ["Disputed", "আপত্তি আছে", "error"],
  available: ["Ready for assignment", "বরাদ্দের জন্য প্রস্তুত", "neutral"],
  requested: ["Photo requested", "ছবি চাওয়া হয়েছে", "attention"],
  verified: ["Evidence complete", "প্রমাণ সম্পূর্ণ", "ok"],
  followup: ["Follow-up needed", "আবার যাচাই প্রয়োজন", "attention"],
  "needs-evidence": ["More evidence requested", "আরও প্রমাণ চাওয়া হয়েছে", "attention"],
  overlap: ["Possible plot overlap", "প্লট আংশিক মিলে যেতে পারে", "attention"],
  approved: ["Approved in demo", "ডেমোতে অনুমোদিত", "ok"],
  rejected: ["Declined in demo", "ডেমোতে প্রত্যাখ্যাত", "error"],
  flooded: ["Flood alert", "বন্যা সতর্কতা", "water"],
  attention: ["Needs review", "পর্যালোচনা প্রয়োজন", "attention"],
  normal: ["Normal", "স্বাভাবিক", "ok"],
  active: ["Active", "সক্রিয়", "ok"],
};

export const portfolioTotals = { loans: "296", outstanding: ["Tk 66.2 lakh", "৳৬৬.২ লাখ"] };

export const portfolio = [
  { district: ["Habiganj", "হবিগঞ্জ"], loans: "126", balance: ["Tk 28.6 lakh", "৳২৮.৬ লাখ"], exposed: "18", risk: "flooded" },
  { district: ["Sunamganj", "সুনামগঞ্জ"], loans: "94", balance: ["Tk 21.4 lakh", "৳২১.৪ লাখ"], exposed: "11", risk: "attention" },
  { district: ["Kishoreganj", "কিশোরগঞ্জ"], loans: "76", balance: ["Tk 16.2 lakh", "৳১৬.২ লাখ"], exposed: "4", risk: "normal" },
];

export const replay = [
  { date: ["17 Apr 2026", "১৭ এপ্রিল ২০২৬"], phase: ["Before the flood", "বন্যার আগে"], map: "growth", loans: "0", balance: ["Tk 0", "৳০"], ndvi: "0.62", radar: "−14.3 dB", status: "normal" },
  { date: ["24 Apr 2026", "২৪ এপ্রিল ২০২৬"], phase: ["Flash flood", "আকস্মিক বন্যা"], map: "flood", loans: "18", balance: ["Tk 3.84 lakh", "৳৩.৮৪ লাখ"], ndvi: "0.06", radar: "−24.0 dB", status: "flooded" },
  { date: ["21 May 2026", "২১ মে ২০২৬"], phase: ["Water recedes", "পানি নেমে যাচ্ছে"], map: "stubble", loans: "5", balance: ["Tk 1.12 lakh", "৳১.১২ লাখ"], ndvi: "0.16", radar: "−18.4 dB", status: "attention" },
];

export const scenarios = {
  low: { name: ["Low harvest", "কম ফলন"], revenue: ["Tk 25,500", "৳২৫,৫০০"], costs: ["Tk 3,000", "৳৩,০০০"], net: ["Tk 22,500", "৳২২,৫০০"], first: ["Tk 8,728", "৳৮,৭২৮"], second: ["Tk 12,537", "৳১২,৫৩৭"], interest: ["Tk 1,265", "৳১,২৬৫"], message: ["Allow a smaller instalment after Boro. Recheck after Aman.", "বোরোর পর ছোট কিস্তি রাখুন। আমনের পর আবার দেখুন।"] },
  expected: { name: ["Expected harvest", "প্রত্যাশিত ফলন"], revenue: ["Tk 31,000", "৳৩১,০০০"], costs: ["Tk 3,000", "৳৩,০০০"], net: ["Tk 28,000", "৳২৮,০০০"], first: ["Tk 12,728", "৳১২,৭২৮"], second: ["Tk 8,358", "৳৮,৩৫৮"], interest: ["Tk 1,086", "৳১,০৮৬"], message: ["Set both instalments after harvest to match seasonal income.", "মৌসুমি আয়ের সঙ্গে মিলিয়ে ফসল কাটার পর দুটি কিস্তি রাখুন।"] },
  high: { name: ["High harvest", "বেশি ফলন"], revenue: ["Tk 36,000", "৳৩৬,০০০"], costs: ["Tk 3,000", "৳৩,০০০"], net: ["Tk 33,000", "৳৩৩,০০০"], first: ["Tk 14,728", "৳১৪,৭২৮"], second: ["Tk 6,268", "৳৬,২৬৮"], interest: ["Tk 996", "৳৯৯৬"], message: ["A stronger Boro harvest can cover the larger first instalment.", "ভালো বোরো ফলন হলে প্রথম কিস্তি বড় রাখা যায়।"] },
};

export const seasons = [
  { label: "2024", boro: "0.78", aman: "0.75", radar: "−12.2 dB", result: ["Two seasons", "দুই মৌসুম"], status: "verified" },
  { label: "2025", boro: "0.76", aman: "0.73", radar: "−12.3 dB", result: ["Two seasons", "দুই মৌসুম"], status: "verified" },
  { label: "2026", boro: "0.77", aman: "0.74", radar: "−24.0 dB", result: ["Boro flood loss", "বন্যায় বোরোর ক্ষতি"], status: "flooded" },
];

export const repaymentDates = [
  ["25 May 2027", "২৫ মে ২০২৭"],
  ["15 Dec 2027", "১৫ ডিসেম্বর ২০২৭"],
];
