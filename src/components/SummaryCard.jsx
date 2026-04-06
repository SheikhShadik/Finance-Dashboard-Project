import { useTheme } from "../context/AppContext";
import Icon         from "./Icon";

export default function SummaryCard({ label, value, sub, icon, color, trend }) {
  const { dark } = useTheme();

  const fmt = (n) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency", currency: "INR", maximumFractionDigits: 0,
    }).format(Math.abs(n));

  return (
    <div
      style={{
        background: dark ? "#0f1628" : "#ffffff",
        border: `1px solid ${dark ? "#1e2a3a" : "#e5e7eb"}`,
        borderRadius: "16px", padding: "24px",
        display: "flex", flexDirection: "column", gap: "12px",
        transition: "transform 0.2s, box-shadow 0.2s",
        cursor: "default",
        boxShadow: dark ? "none" : "0 1px 3px rgba(0,0,0,0.05)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = `0 8px 24px ${color}22`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "";
        e.currentTarget.style.boxShadow = dark ? "none" : "0 1px 3px rgba(0,0,0,0.05)";
      }}
    >
      {/* Label + Icon */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{
          fontSize: "12px", fontWeight: 600, textTransform: "uppercase",
          letterSpacing: "0.08em", color: dark ? "#64748b" : "#9ca3af",
        }}>
          {label}
        </span>
        <div style={{
          width: 36, height: 36, borderRadius: "10px",
          background: `${color}20`,
          display: "flex", alignItems: "center", justifyContent: "center", color,
        }}>
          <Icon name={icon} size={18} />
        </div>
      </div>

      {/* Value */}
      <div>
        <div style={{
          fontSize: "28px", fontWeight: 800,
          color: dark ? "#f1f5f9" : "#0f172a",
          fontFamily: "Georgia, serif", lineHeight: 1.1,
        }}>
          {fmt(value)}
        </div>
        {sub && (
          <div style={{ fontSize: "12px", color: dark ? "#64748b" : "#9ca3af", marginTop: "4px" }}>
            {sub}
          </div>
        )}
      </div>

      {/* Trend */}
      {trend !== undefined && (
        <div style={{
          display: "flex", alignItems: "center", gap: "4px",
          fontSize: "12px", fontWeight: 600,
          color: trend >= 0 ? "#10b981" : "#ef4444",
        }}>
          <Icon name={trend >= 0 ? "arrow_up" : "arrow_down"} size={14} />
          {Math.abs(trend).toFixed(1)}% vs last month
        </div>
      )}
    </div>
  );
}