import { useState, useMemo } from "react";

import { useTheme }          from "../context/AppContext";
import { useApp }            from "../context/AppContext";
import Icon                  from "../components/Icon";
import Modal                 from "../components/Modal";
import TransactionForm       from "../components/TransactionForm";
import { fmt }               from "../utils/formatters";
import { CATEGORIES, CATEGORY_COLORS } from "../data/transactions";

export default function TransactionsPage() {
  const { dark }                                    = useTheme();
  const { transactions, role, addTransaction,
          editTransaction, deleteTransaction }       = useApp();

  const [search,    setSearch]    = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [filterType,setFilterType]= useState("All");
  const [sortField, setSortField] = useState("date");
  const [sortDir,   setSortDir]   = useState("desc");
  const [addOpen,   setAddOpen]   = useState(false);
  const [editTx,    setEditTx]    = useState(null);

  const tc = dark ? "#f1f5f9" : "#0f172a";
  const ms = dark ? "#64748b" : "#9ca3af";

  // ── Filtered + Sorted list ──────────────────────────────────────────────────
  const filtered = useMemo(() => {
    let list = transactions.filter((t) => {
      const q    = search.toLowerCase();
      const text = t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
      const cat  = filterCat  === "All" || t.category === filterCat;
      const type = filterType === "All" || t.type     === filterType;
      return text && cat && type;
    });

    list.sort((a, b) => {
      let av = a[sortField];
      let bv = b[sortField];
      if (sortField === "amount") { av = Math.abs(av); bv = Math.abs(bv); }
      if (av < bv) return sortDir === "asc" ? -1 :  1;
      if (av > bv) return sortDir === "asc" ?  1 : -1;
      return 0;
    });

    return list;
  }, [transactions, search, filterCat, filterType, sortField, sortDir]);

  // ── CSV export ──────────────────────────────────────────────────────────────
  const exportCSV = () => {
    const header = "Date,Description,Category,Type,Amount\n";
    const rows   = filtered
      .map((t) => `${t.date},${t.description},${t.category},${t.type},${t.amount}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const a    = document.createElement("a");
    a.href     = URL.createObjectURL(blob);
    a.download = "transactions.csv";
    a.click();
  };

  // ── Helpers ─────────────────────────────────────────────────────────────────
  const inputStyle = {
    padding: "9px 14px", borderRadius: "8px", fontSize: "13px",
    border: `1px solid ${dark ? "#1e2a3a" : "#d1d5db"}`,
    background: dark ? "#0a0d19" : "#f9fafb",
    color: dark ? "#f1f5f9" : "#0f172a", outline: "none",
  };

  const handleSort = (field) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("desc"); }
  };

  const SortBtn = ({ field, label }) => (
    <button
      onClick={() => handleSort(field)}
      style={{
        background: "none", border: "none", cursor: "pointer",
        fontSize: "11px", fontWeight: 700,
        letterSpacing: "0.05em", textTransform: "uppercase",
        color: sortField === field ? "#60a5fa" : ms,
        display: "flex", alignItems: "center", gap: "3px", padding: 0,
      }}
    >
      {label}
      {sortField === field && (
        <Icon name={sortDir === "asc" ? "arrow_up" : "arrow_down"} size={11} />
      )}
    </button>
  );

  const colStyle = { display: "grid", gridTemplateColumns: "110px 1fr 120px 90px 120px auto", gap: "12px", alignItems: "center" };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

      {/* ── Controls bar ── */}
      <div style={{
        background: dark ? "#0f1628" : "#ffffff",
        border: `1px solid ${dark ? "#1e2a3a" : "#e5e7eb"}`,
        borderRadius: "16px", padding: "20px",
        display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center",
        boxShadow: dark ? "none" : "0 1px 3px rgba(0,0,0,0.05)",
      }}>
        {/* Search */}
        <div style={{ position: "relative", flex: "1 1 200px" }}>
          <span style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: ms }}>
            <Icon name="search" size={16} />
          </span>
          <input
            style={{ ...inputStyle, paddingLeft: "34px", width: "100%", boxSizing: "border-box" }}
            placeholder="Search transactions…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Category filter */}
        <select style={inputStyle} value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>

        {/* Type filter */}
        <select style={inputStyle} value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          {["All", "income", "expense"].map((t) => <option key={t}>{t}</option>)}
        </select>

        {/* Actions */}
        <div style={{ display: "flex", gap: "8px", marginLeft: "auto" }}>
          <button
            onClick={exportCSV}
            style={{
              display: "flex", alignItems: "center", gap: "6px",
              padding: "9px 16px", borderRadius: "8px",
              border: `1px solid ${dark ? "#1e2a3a" : "#d1d5db"}`,
              background: "none", color: ms, fontSize: "13px", fontWeight: 600, cursor: "pointer",
            }}
          >
            <Icon name="download" size={15} /> Export
          </button>

          {role === "admin" && (
            <button
              onClick={() => setAddOpen(true)}
              style={{
                display: "flex", alignItems: "center", gap: "6px",
                padding: "9px 16px", borderRadius: "8px", border: "none",
                background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
                color: "#fff", fontSize: "13px", fontWeight: 600, cursor: "pointer",
              }}
            >
              <Icon name="plus" size={15} /> Add
            </button>
          )}
        </div>
      </div>

      {/* ── Table ── */}
      <div style={{
        background: dark ? "#0f1628" : "#ffffff",
        border: `1px solid ${dark ? "#1e2a3a" : "#e5e7eb"}`,
        borderRadius: "16px", overflow: "hidden",
        boxShadow: dark ? "none" : "0 1px 3px rgba(0,0,0,0.05)",
      }}>
        {/* Header row */}
        <div style={{
          ...colStyle,
          padding: "12px 20px",
          borderBottom: `1px solid ${dark ? "#1e2a3a" : "#e5e7eb"}`,
          background: dark ? "#0a0d19" : "#f8fafc",
        }}>
          <SortBtn field="date"        label="Date"        />
          <SortBtn field="description" label="Description" />
          <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: ms }}>Category</span>
          <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: ms }}>Type</span>
          <SortBtn field="amount"      label="Amount"      />
          {role === "admin" && (
            <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: ms }}>
              Actions
            </span>
          )}
        </div>

        {/* Empty state */}
        {filtered.length === 0 ? (
          <div style={{ padding: "48px", textAlign: "center", color: ms }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>🔍</div>
            <div style={{ fontWeight: 600, color: tc }}>No transactions found</div>
            <div style={{ fontSize: "13px", marginTop: "4px" }}>Try adjusting your filters</div>
          </div>
        ) : (
          filtered.map((t, i) => (
            <div
              key={t.id}
              style={{
                ...colStyle,
                padding: "14px 20px",
                borderBottom: i < filtered.length - 1
                  ? `1px solid ${dark ? "#1e2a3a" : "#f0f4f8"}`
                  : "none",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = dark ? "#1e2a3a" : "#f8fafc")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "")}
            >
              <span style={{ fontSize: "13px", color: ms, fontVariantNumeric: "tabular-nums" }}>{t.date}</span>

              <span style={{ fontSize: "13px", fontWeight: 600, color: tc, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {t.description}
              </span>

              <span>
                <span style={{
                  fontSize: "11px", fontWeight: 600, padding: "3px 8px", borderRadius: "999px",
                  background: `${CATEGORY_COLORS[t.category] || "#94a3b8"}22`,
                  color: CATEGORY_COLORS[t.category] || "#94a3b8",
                }}>
                  {t.category}
                </span>
              </span>

              <span>
                <span style={{
                  fontSize: "11px", fontWeight: 600, padding: "3px 8px", borderRadius: "999px",
                  background: t.type === "income" ? "#10b98120" : "#ef444420",
                  color: t.type === "income" ? "#10b981" : "#ef4444",
                  textTransform: "capitalize",
                }}>
                  {t.type}
                </span>
              </span>

              <span style={{
                fontSize: "14px", fontWeight: 700,
                color: t.type === "income" ? "#10b981" : "#ef4444",
                fontVariantNumeric: "tabular-nums",
              }}>
                {t.type === "income" ? "+" : "-"}{fmt(t.amount)}
              </span>

              {role === "admin" && (
                <div style={{ display: "flex", gap: "6px" }}>
                  <button onClick={() => setEditTx(t)}       style={{ background: "none", border: "none", cursor: "pointer", color: "#60a5fa", padding: "4px" }}><Icon name="edit"  size={15} /></button>
                  <button onClick={() => deleteTransaction(t.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#ef4444", padding: "4px" }}><Icon name="trash" size={15} /></button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Modals */}
      <Modal open={addOpen}  onClose={() => setAddOpen(false)} title="Add Transaction">
        <TransactionForm onSave={addTransaction}  onClose={() => setAddOpen(false)} />
      </Modal>
      <Modal open={!!editTx} onClose={() => setEditTx(null)}  title="Edit Transaction">
        {editTx && <TransactionForm initial={editTx} onSave={editTransaction} onClose={() => setEditTx(null)} />}
      </Modal>
    </div>
  );
}