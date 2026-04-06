import { useTheme } from "../context/AppContext";
import { fmtShort } from "../utils/formatters";

export default function ChartTooltip({ active, payload, label }) {
  const { dark } = useTheme();

  if (!active || !payload?.length) return null;

  return (
    <div
      style={{
        background: dark ? "#1a1f2e" : "#fff",
        border: `1px solid ${dark ? "#2d3548" : "#e5e7eb"}`,
        borderRadius: "10px", padding: "10px 14px",
        fontSize: "13px", boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
      }}
    >
      <div style={{ fontWeight: 700, color: dark ? "#f1f5f9" : "#0f172a", marginBottom: "6px" }}>
        {label}
      </div>
      {payload.map((p, i) => (
        <div
          key={i}
          style={{ color: p.color, display: "flex", gap: "8px", alignItems: "center" }}
        >
          <span style={{ fontWeight: 600 }}>{p.name}:</span>
          <span>{fmtShort(p.value)}</span>
        </div>
      ))}
    </div>
  );
}
