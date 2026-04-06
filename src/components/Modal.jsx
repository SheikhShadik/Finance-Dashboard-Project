import { useTheme } from "../context/AppContext";
import Icon         from "./Icon";

export default function Modal({ open, onClose, title, children }) {
  const { dark } = useTheme();

  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 50,
        display: "flex", alignItems: "center",
        justifyContent: "center", padding: "16px",
      }}
    >
      {/* backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "absolute", inset: 0,
          background: "rgba(0,0,0,0.5)",
          backdropFilter: "blur(4px)",
        }}
      />

      {/* panel */}
      <div
        style={{
          position: "relative", zIndex: 10,
          width: "100%", maxWidth: "480px",
          background: dark ? "#1a1f2e" : "#ffffff",
          border: `1px solid ${dark ? "#2d3548" : "#e5e7eb"}`,
          borderRadius: "16px", padding: "28px",
          boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
        }}
      >
        {/* header */}
        <div style={{
          display: "flex", alignItems: "center",
          justifyContent: "space-between", marginBottom: "24px",
        }}>
          <h3 style={{
            margin: 0, fontSize: "18px", fontWeight: 700,
            color: dark ? "#f1f5f9" : "#0f172a",
            fontFamily: "Georgia, serif",
          }}>
            {title}
          </h3>
          <button
            onClick={onClose}
            style={{
              background: "none", border: "none", cursor: "pointer",
              color: dark ? "#94a3b8" : "#6b7280", padding: "4px",
            }}
          >
            <Icon name="x" size={18} />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}
