import { useState }   from "react";
import { useTheme }   from "../context/AppContext";
import { useApp }     from "../context/AppContext";
import Icon           from "./Icon";

const NAV_ITEMS = [
  { id: "dashboard",    label: "Dashboard"    },
  { id: "transactions", label: "Transactions" },
  { id: "insights",     label: "Insights"     },
];

export default function Navbar() {
  const { dark, setDark }                           = useTheme();
  const { activeTab, setActiveTab, role, setRole }  = useApp();
  const [mobileOpen, setMobileOpen]                 = useState(false);

  const bg     = dark ? "rgba(10,13,25,0.95)"  : "rgba(255,255,255,0.95)";
  const border = dark ? "#1e2a3a"              : "#e5e7eb";
  const tc     = dark ? "#f1f5f9"              : "#0f172a";
  const ms     = dark ? "#94a3b8"              : "#6b7280";

  return (
    <>
      <header style={{
        position: "sticky", top: 0, zIndex: 40,
        background: bg,
        borderBottom: `1px solid ${border}`,
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}>
        <div style={{
          maxWidth: "1280px", margin: "0 auto",
          padding: "0 24px",
          height: "64px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          gap: "24px",
        }}>

          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%"   stopColor="#60a5fa" />
                  <stop offset="50%"  stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
              </defs>
              <path d="M6 24 C8 18, 14 14, 16 8 C18 14, 24 18, 26 24" stroke="url(#logoGrad)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              <path d="M10 28 C12 22, 16 20, 16 16 C16 20, 20 22, 22 28" stroke="url(#logoGrad)" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6"/>
            </svg>
            <div>
              <div style={{
                fontSize: "24px", fontWeight: 800, letterSpacing: "-0.03em",
                background: "linear-gradient(90deg, #60a5fa, #a78bfa, #34d399)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                backgroundClip: "text", lineHeight: 1.1,
              }}>
                zorvyn
              </div>
              <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: ms, lineHeight: 1 }}>
                FINTECH
              </div>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav style={{ display: "flex", alignItems: "center", gap: "4px" }} className="desktop-nav">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  style={{
                    padding: "7px 18px", borderRadius: "8px", border: "none",
                    cursor: "pointer", fontSize: "14px", fontWeight: active ? 700 : 500,
                    background: active
                      ? (dark ? "rgba(96,165,250,0.12)" : "rgba(96,165,250,0.08)")
                      : "transparent",
                    color: active ? "#60a5fa" : ms,
                    position: "relative", transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { if (!active) e.currentTarget.style.color = tc; }}
                  onMouseLeave={(e) => { if (!active) e.currentTarget.style.color = ms; }}
                >
                  {item.label}
                  {active && (
                    <span style={{
                      position: "absolute", bottom: "-1px", left: "18px", right: "18px",
                      height: "2px", borderRadius: "1px",
                      background: "linear-gradient(90deg, #60a5fa, #a78bfa)",
                    }} />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>

            {/* Role switcher - desktop */}
            <div
              className="desktop-nav"
              style={{
                display: "flex", alignItems: "center",
                background: dark ? "#0d1117" : "#f3f4f6",
                border: `1px solid ${border}`,
                borderRadius: "8px", padding: "3px", gap: "2px",
              }}
            >
              {["admin", "viewer"].map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  style={{
                    padding: "5px 12px", borderRadius: "6px", border: "none",
                    cursor: "pointer", fontSize: "12px", fontWeight: 600,
                    background: role === r
                      ? "linear-gradient(135deg, #60a5fa, #a78bfa)"
                      : "transparent",
                    color: role === r ? "#fff" : ms,
                    display: "flex", alignItems: "center", gap: "4px",
                    transition: "all 0.2s", textTransform: "capitalize",
                  }}
                >
                  <Icon name={r === "admin" ? "shield" : "eye"} size={12} />
                  {r}
                </button>
              ))}
            </div>

            {/* Theme toggle */}
            <button
              onClick={() => setDark((d) => !d)}
              title={dark ? "Light mode" : "Dark mode"}
              style={{
                width: 36, height: 36, borderRadius: "8px",
                border: `1px solid ${border}`,
                background: dark ? "#0d1117" : "#f3f4f6",
                color: ms, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.2s",
              }}
            >
              <Icon name={dark ? "sun" : "moon"} size={16} />
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="mobile-menu-btn"
              style={{
                display: "none",
                width: 36, height: 36, borderRadius: "8px",
                border: `1px solid ${border}`,
                background: dark ? "#0d1117" : "#f3f4f6",
                color: ms, cursor: "pointer",
                alignItems: "center", justifyContent: "center",
              }}
            >
              <Icon name={mobileOpen ? "x" : "menu"} size={18} />
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div style={{
            borderTop: `1px solid ${border}`,
            background: dark ? "#0a0d19" : "#ffffff",
            padding: "12px 24px 16px",
          }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginBottom: "12px" }}>
              {NAV_ITEMS.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => { setActiveTab(item.id); setMobileOpen(false); }}
                    style={{
                      padding: "10px 14px", borderRadius: "8px", border: "none",
                      cursor: "pointer", fontSize: "14px", fontWeight: active ? 700 : 500,
                      background: active ? (dark ? "rgba(96,165,250,0.12)" : "rgba(96,165,250,0.08)") : "transparent",
                      color: active ? "#60a5fa" : ms, textAlign: "left",
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div style={{ display: "flex", gap: "6px" }}>
              {["admin", "viewer"].map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  style={{
                    flex: 1, padding: "8px", borderRadius: "8px", border: "none",
                    cursor: "pointer", fontSize: "13px", fontWeight: 600,
                    background: role === r
                      ? "linear-gradient(135deg, #60a5fa, #a78bfa)"
                      : (dark ? "#1a1f2e" : "#f3f4f6"),
                    color: role === r ? "#fff" : ms,
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
                    textTransform: "capitalize",
                  }}
                >
                  <Icon name={r === "admin" ? "shield" : "eye"} size={13} />
                  {r}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}

