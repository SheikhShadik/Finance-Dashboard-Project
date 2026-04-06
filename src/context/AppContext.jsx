import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { INITIAL_TRANSACTIONS } from "../data/transactions";

// ─── Theme Context ─────────────────────────────────────────────────────────────
export const ThemeContext = createContext();
export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(true);
  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ─── App Context ───────────────────────────────────────────────────────────────
export const AppContext = createContext();
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem("fin_txns");
      return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
    } catch {
      return INITIAL_TRANSACTIONS;
    }
  });

  const [role, setRole]               = useState("admin");
  const [activeTab, setActiveTab]     = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Persist transactions to localStorage
  useEffect(() => {
    try { localStorage.setItem("fin_txns", JSON.stringify(transactions)); } catch {}
  }, [transactions]);

  const addTransaction = useCallback(
    (t) => setTransactions((prev) => [t, ...prev]),
    []
  );

  const editTransaction = useCallback(
    (t) => setTransactions((prev) => prev.map((x) => (x.id === t.id ? t : x))),
    []
  );

  const deleteTransaction = useCallback(
    (id) => setTransactions((prev) => prev.filter((x) => x.id !== id)),
    []
  );

  return (
    <AppContext.Provider
      value={{
        transactions,
        role, setRole,
        activeTab, setActiveTab,
        sidebarOpen, setSidebarOpen,
        addTransaction,
        editTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
