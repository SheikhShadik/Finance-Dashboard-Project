// Format number as Indian Rupee currency
export const fmt = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.abs(n));

// Short format: 1,00,000 → ₹1.0L
export const fmtShort = (n) => {
  if (Math.abs(n) >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  if (Math.abs(n) >= 1000)   return `₹${(n / 1000).toFixed(0)}K`;
  return `₹${n}`;
};

// "2025-01-15" → "Jan"
export const getMonthName = (dateStr) =>
  new Date(dateStr).toLocaleString("en", { month: "short" });

// "2025-01-15" → "2025-01"
export const getMonth = (dateStr) => dateStr.slice(0, 7);

// Build monthly summary map from transactions array
export const buildMonthlyMap = (transactions) => {
  const map = {};
  transactions.forEach((t) => {
    const m = getMonth(t.date);
    if (!map[m]) map[m] = { label: getMonthName(t.date), income: 0, expense: 0 };
    if (t.type === "income") map[m].income += t.amount;
    else map[m].expense += Math.abs(t.amount);
  });
  return map;
};
