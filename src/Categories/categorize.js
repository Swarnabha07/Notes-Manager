export const categorizeLocal = (text) => {
  const lower = text.toLowerCase();

  // Shopping
  if (
    lower.includes("buy") || lower.includes("shop") || lower.includes("order") ||
    lower.includes("purchase") || lower.includes("gift") || lower.includes("sale")
  ) return "Shopping";

  // Work
  if (
    lower.includes("meeting") || lower.includes("project") || lower.includes("email") ||
    lower.includes("deadline") || lower.includes("presentation") || lower.includes("report")
  ) return "Work";

  // Health & Fitness
  if (
    lower.includes("gym") || lower.includes("doctor") || lower.includes("medicine") ||
    lower.includes("run") || lower.includes("yoga") || lower.includes("workout") ||
    lower.includes("exercise") || lower.includes("checkup")
  ) return "Health";

  // Learning / Education
  if (
    lower.includes("study") || lower.includes("learn") || lower.includes("course") ||
    lower.includes("practice") || lower.includes("read") || lower.includes("exam") ||
    lower.includes("homework") || lower.includes("assignment") || lower.includes("code")
  ) return "Learning";

  // Entertainment
  if (
    lower.includes("movie") || lower.includes("game") || lower.includes("music") ||
    lower.includes("concert") || lower.includes("netflix") || lower.includes("party")
  ) return "Entertainment";

  // Finance
  if (
    lower.includes("bill") || lower.includes("payment") || lower.includes("invoice") ||
    lower.includes("salary") || lower.includes("tax") || lower.includes("budget")
  ) return "Finance";

  // Travel
  if (
    lower.includes("trip") || lower.includes("travel") || lower.includes("flight") ||
    lower.includes("train") || lower.includes("hotel") || lower.includes("booking")
  ) return "Travel";

  // Household / Chores
  if (
    lower.includes("clean") || lower.includes("cook") || lower.includes("laundry") ||
    lower.includes("groceries") || lower.includes("repair") || lower.includes("garden")
  ) return "Household";

  // Social
  if (
    lower.includes("call") || lower.includes("meet") || lower.includes("message") ||
    lower.includes("invite") || lower.includes("visit") || lower.includes("birthday")
  ) return "Social";

  // Default
  return "Personal";
};


// Category to Color Map (customized for your app aesthetic)
export const categoryColors = {
  Shopping: "bg-[#f3d6f3] text-[#4a2c4a] border-[#dba6db]",
  Work: "bg-[#d8c1e3] text-[#2f184b] border-[#b494c4]",
  Health: "bg-[#c1e3d1] text-[#103b29] border-[#8ec7a7]",
  Learning: "bg-[#f2e2c4] text-[#4a3812] border-[#d3b982]",
  Entertainment: "bg-[#dec1e3] text-[#341a41] border-[#b98cbf]",
  Finance: "bg-[#f4d0b2] text-[#4d2410] border-[#d9a87f]",
  Travel: "bg-[#c1dee3] text-[#10363c] border-[#8ab6bb]",
  Household: "bg-[#e0d5e3] text-[#2d2431] border-[#b9a7c0]",
  Social: "bg-[#f1c6c6] text-[#4a1a1a] border-[#d38c8c]",
  Personal: "bg-[#c9c1e3] text-[#1f1a3d] border-[#9a91bf]",
};
