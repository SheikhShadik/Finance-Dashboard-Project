import { ThemeProvider, AppProvider, useTheme, useApp } from "./context/AppContext";
import Navbar           from "./components/Navbar";
import DashboardPage    from "./pages/DashboardPage";
import TransactionsPage from "./pages/TransactionsPage";
import InsightsPage     from "./pages/InsightsPage";

function Shell() {
  const { dark }      = useTheme();
  const { activeTab } = useApp();

  return (
    <div style={{ minHeight: "100vh", background: dark ? "#0a0d19" : "#f8fafc" }}>
      <Navbar />
      <main style={{
        maxWidth: "1280px",
        margin: "0 auto",
        padding: "32px 24px",
        boxSizing: "border-box",
      }}>
        {/* Page heading */}
        <div style={{ marginBottom: "28px" }}>
          <h1 style={{
            margin: 0,
            fontSize: "26px", fontWeight: 800,
            letterSpacing: "-0.03em",
            background: "linear-gradient(90deg, #60a5fa, #a78bfa, #34d399)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            fontFamily: "Georgia, serif",
          }}>
            {activeTab === "dashboard"    && "Overview"}
            {activeTab === "transactions" && "Transactions"}
            {activeTab === "insights"     && "Insights"}
          </h1>
          <p style={{
            margin: "4px 0 0",
            fontSize: "13px",
            color: dark ? "#64748b" : "#9ca3af",
          }}>
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long", year: "numeric", month: "long", day: "numeric",
            })}
          </p>
        </div>

        {activeTab === "dashboard"    && <DashboardPage    />}
        {activeTab === "transactions" && <TransactionsPage />}
        {activeTab === "insights"     && <InsightsPage     />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <Shell />
      </AppProvider>
    </ThemeProvider>
  );
}