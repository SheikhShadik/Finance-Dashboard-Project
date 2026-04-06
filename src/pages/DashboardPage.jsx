import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

import { useTheme }      from "../context/AppContext";
import { useApp }        from "../context/AppContext";
import SummaryCard       from "../components/SummaryCard";
import ChartTooltip      from "../components/ChartTooltip";
import { fmt, fmtShort, getMonth, getMonthName } from "../utils/formatters";
import { CATEGORY_COLORS } from "../data/transactions";

export default function DashboardPage() {
  const { dark }         = useTheme();
  const { transactions } = useApp();

  const tc       = dark ? "#f1f5f9" : "#0f172a";
  const ms       = dark ? "#64748b" : "#9ca3af";
  const gridLine = dark ? "#1a2035" : "#f0f4f8";

  // ── Totals ──
  const totalIncome  = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + Math.abs(t.amount), 0);
  const balance      = totalIncome - totalExpense;

  // ── Monthly map ──
  const monthlyMap = {};
  transactions.forEach((t) => {
    const m = getMonth(t.date);
    if (!monthlyMap[m]) monthlyMap[m] = { month: getMonthName(t.date), income: 0, expense: 0 };
    if (t.type === "income") monthlyMap[m].income += t.amount;
    else monthlyMap[m].expense += Math.abs(t.amount);
  });
  const monthlyData = Object.values(monthlyMap).map((m) => ({ ...m, balance: m.income - m.expense }));

  // ── Category pie ──
  const catMap = {};
  transactions.filter((t) => t.type === "expense").forEach((t) => {
    catMap[t.category] = (catMap[t.category] || 0) + Math.abs(t.amount);
  });
  const catData = Object.entries(catMap).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);

  // ── Trend ──
  const months  = Object.keys(monthlyMap).sort();
  const prev    = months.length > 1 ? monthlyMap[months[months.length - 2]] : null;
  const curr    = months.length > 0 ? monthlyMap[months[months.length - 1]] : null;
  const prevBal = prev ? prev.income - prev.expense : null;
  const currBal = curr ? curr.income - curr.expense : null;
  const trend   = prevBal && currBal ? ((currBal - prevBal) / Math.abs(prevBal)) * 100 : 0;

  const panel = {
    background: dark ? "#0f1628" : "#ffffff",
    border: `1px solid ${dark ? "#1e2a3a" : "#e5e7eb"}`,
    borderRadius: "16px", padding: "24px",
    boxShadow: dark ? "0 4px 24px rgba(0,0,0,0.3)" : "0 1px 3px rgba(0,0,0,0.05)",
  };

  const sectionTitle = { margin: "0 0 20px", fontSize: "15px", fontWeight: 700, color: tc, fontFamily: "Georgia, serif" };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

      {/* Summary cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", alignItems: "stretch" }}>
        <SummaryCard label="Total Balance"   value={balance}      icon="coins"         color="#60a5fa" trend={trend} sub={`${transactions.length} total transactions`} />
        <SummaryCard label="Total Income"    value={totalIncome}  icon="trending_up"   color="#34d399" sub={`${transactions.filter((t) => t.type === "income").length} income entries`} />
        <SummaryCard label="Total Expenses"  value={totalExpense} icon="trending_down"  color="#f87171" sub={`${transactions.filter((t) => t.type === "expense").length} expense entries`} />
      </div>

      {/* Area + Pie */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>

        <div style={panel}>
          <h3 style={sectionTitle}>Monthly Overview</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyData} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#34d399" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0}   />
                </linearGradient>
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#f87171" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f87171" stopOpacity={0}   />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridLine} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: ms }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: ms }} axisLine={false} tickLine={false} tickFormatter={fmtShort} />
              <Tooltip content={<ChartTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 12 }} />
              <Area type="monotone" dataKey="income"  name="Income"  stroke="#34d399" strokeWidth={2} fill="url(#incomeGrad)"  />
              <Area type="monotone" dataKey="expense" name="Expense" stroke="#f87171" strokeWidth={2} fill="url(#expenseGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={panel}>
          <h3 style={sectionTitle}>Spending Breakdown</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={catData} cx="40%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                {catData.map((entry, i) => <Cell key={i} fill={CATEGORY_COLORS[entry.name] || "#94a3b8"} />)}
              </Pie>
              <Tooltip formatter={(v) => fmt(v)} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "8px" }}>
            {catData.map((d) => (
              <div key={d.name} style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "11px", color: ms }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: CATEGORY_COLORS[d.name] }} />
                {d.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bar chart */}
      <div style={panel}>
        <h3 style={sectionTitle}>Net Balance by Month</h3>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={monthlyData} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridLine} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: ms }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: ms }} axisLine={false} tickLine={false} tickFormatter={fmtShort} />
            <Tooltip content={<ChartTooltip />} />
            <Bar dataKey="balance" name="Net Balance" radius={[6, 6, 0, 0]}>
              {monthlyData.map((entry, i) => (
                <Cell key={i} fill={entry.balance >= 0 ? "#60a5fa" : "#f87171"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}