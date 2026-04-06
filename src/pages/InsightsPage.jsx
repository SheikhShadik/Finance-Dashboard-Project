import {
  BarChart, Bar, LineChart, Line, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

import { useTheme }      from "../context/AppContext";
import { useApp }        from "../context/AppContext";
import Icon              from "../components/Icon";
import ChartTooltip      from "../components/ChartTooltip";
import { fmt, fmtShort, getMonth, getMonthName } from "../utils/formatters";
import { CATEGORY_COLORS } from "../data/transactions";

export default function InsightsPage() {
  const { dark }         = useTheme();
  const { transactions } = useApp();

  const tc       = dark ? "#f1f5f9" : "#0f172a";
  const ms       = dark ? "#64748b" : "#9ca3af";
  const gridLine = dark ? "#1a2035" : "#f0f4f8";

  const panel = {
    background: dark ? "#0f1628" : "#ffffff",
    border: `1px solid ${dark ? "#1e2a3a" : "#e5e7eb"}`,
    borderRadius: "16px", padding: "24px",
    boxShadow: dark ? "0 4px 24px rgba(0,0,0,0.3)" : "0 1px 3px rgba(0,0,0,0.05)",
  };
  const sectionTitle = { margin: "0 0 20px", fontSize: "15px", fontWeight: 700, color: tc, fontFamily: "Georgia, serif" };

  // ── Category spending ──
  const catMap = {};
  transactions.filter((t) => t.type === "expense").forEach((t) => {
    catMap[t.category] = (catMap[t.category] || 0) + Math.abs(t.amount);
  });
  const catList    = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
  const totalExp   = catList.reduce((s, [, v]) => s + v, 0);
  const topCat     = catList[0];
  const catBarData = catList.map(([name, value]) => ({ name, value }));

  // ── Frequency ──
  const freqMap = {};
  transactions.filter((t) => t.type === "expense").forEach((t) => {
    freqMap[t.category] = (freqMap[t.category] || 0) + 1;
  });
  const mostFrequent = Object.entries(freqMap).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";

  // ── Monthly savings ──
  const monthlyMap = {};
  transactions.forEach((t) => {
    const m = getMonth(t.date);
    if (!monthlyMap[m]) monthlyMap[m] = { label: getMonthName(t.date), income: 0, expense: 0 };
    if (t.type === "income") monthlyMap[m].income += t.amount;
    else monthlyMap[m].expense += Math.abs(t.amount);
  });
  const months       = Object.entries(monthlyMap).sort(([a], [b]) => a.localeCompare(b));
  const savingsRates = months.map(([, v]) => v.income > 0 ? +((v.income - v.expense) / v.income * 100).toFixed(1) : 0);
  const avgSavings   = savingsRates.length ? (savingsRates.reduce((a, b) => a + b, 0) / savingsRates.length).toFixed(1) : 0;
  const bestMonth    = months.length
    ? months.reduce((best, [, v]) => (v.income - v.expense) > (best.income - best.expense) ? v : best, months[0][1]).label
    : "—";
  const savingsLineData = months.map(([, v], i) => ({ month: v.label, rate: savingsRates[i] }));

  // ── Insight cards ──
  const insightCards = [
    { icon: "trending_down", color: "#f87171", label: "Highest Spending",       value: topCat ? topCat[0] : "—",   sub: topCat ? `${fmt(topCat[1])} — ${(topCat[1]/totalExp*100).toFixed(0)}% of total` : "No data" },
    { icon: "percent",       color: "#60a5fa", label: "Avg. Savings Rate",      value: `${avgSavings}%`,            sub: "Percentage of income saved per month" },
    { icon: "calendar",      color: "#34d399", label: "Best Saving Month",      value: bestMonth,                   sub: "Month with the highest net surplus" },
    { icon: "tag",           color: "#a78bfa", label: "Most Frequent Category", value: mostFrequent,               sub: "Category with the most transactions" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

      {/* Insight cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
        {insightCards.map((ins, i) => (
          <div key={i} style={{ ...panel, display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ width: 40, height: 40, borderRadius: "12px", background: `${ins.color}20`, display: "flex", alignItems: "center", justifyContent: "center", color: ins.color }}>
              <Icon name={ins.icon} size={20} />
            </div>
            <div>
              <div style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: ms, marginBottom: "4px" }}>{ins.label}</div>
              <div style={{ fontSize: "22px", fontWeight: 800, color: tc, fontFamily: "Georgia, serif" }}>{ins.value}</div>
              <div style={{ fontSize: "12px", color: ms, marginTop: "4px" }}>{ins.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Category bar */}
      <div style={panel}>
        <h3 style={sectionTitle}>Spending by Category</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={catBarData} layout="vertical" margin={{ top: 0, right: 20, left: 60, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridLine} horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 10, fill: ms }} axisLine={false} tickLine={false} tickFormatter={fmtShort} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: tc }} axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTooltip />} />
            <Bar dataKey="value" name="Spent" radius={[0, 6, 6, 0]}>
              {catBarData.map((e, i) => <Cell key={i} fill={CATEGORY_COLORS[e.name] || "#94a3b8"} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Savings rate line */}
      <div style={panel}>
        <h3 style={sectionTitle}>Monthly Savings Rate (%)</h3>
        <ResponsiveContainer width="100%" height={160}>
          <LineChart data={savingsLineData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridLine} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: ms }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: ms }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
            <Tooltip formatter={(v) => [`${v}%`, "Savings Rate"]} />
            <Line type="monotone" dataKey="rate" stroke="#a78bfa" strokeWidth={2.5} dot={{ r: 5, fill: "#a78bfa" }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}