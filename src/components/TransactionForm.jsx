import { useState }  from "react";
import { useTheme }  from "../context/AppContext";

const EXPENSE_CATEGORIES = ["Food", "Housing", "Entertainment", "Utilities", "Shopping", "Health"];

export default function TransactionForm({ initial = {}, onSave, onClose }) {
  const { dark } = useTheme();

  const [form, setForm] = useState({
    date:        initial.date        || new Date().toISOString().slice(0, 10),
    description: initial.description || "",
    amount:      initial.amount      ? Math.abs(initial.amount) : "",
    category:    initial.category    || "Food",
    type:        initial.type        || "expense",
  });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const inputStyle = {
    width: "100%", padding: "10px 14px", borderRadius: "8px",
    fontSize: "14px",
    border: `1px solid ${dark ? "#1e2a3a" : "#d1d5db"}`,
    background: dark ? "#0a0d19" : "#f9fafb",
    color: dark ? "#f1f5f9" : "#0f172a",
    boxSizing: "border-box", outline: "none",
  };

  const labelStyle = {
    fontSize: "12px", fontWeight: 600, letterSpacing: "0.05em",
    textTransform: "uppercase", color: dark ? "#64748b" : "#6b7280",
    display: "block", marginBottom: "6px",
  };

  const handleSubmit = () => {
    if (!form.description.trim() || !form.amount || !form.date) return;
    const amt = parseFloat(form.amount);
    onSave({
      ...initial,
      ...form,
      amount: form.type === "expense" ? -amt : amt,
      id: initial.id || Date.now(),
    });
    onClose();
  };

  // Auto-set category to "Income" when type is income
  const handleTypeChange = (t) => {
    setForm((f) => ({
      ...f,
      type: t,
      category: t === "income" ? "Income" : (f.category === "Income" ? "Food" : f.category),
    }));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* Type toggle */}
      <div>
        <label style={labelStyle}>Type</label>
        <div style={{ display: "flex", gap: "8px" }}>
          {["income", "expense"].map((t) => (
            <button
              key={t}
              onClick={() => handleTypeChange(t)}
              style={{
                flex: 1, padding: "8px", borderRadius: "8px",
                fontSize: "13px", fontWeight: 600, cursor: "pointer",
                textTransform: "capitalize",
                background: form.type === t
                  ? (t === "income" ? "#10b981" : "#ef4444")
                  : (dark ? "#0a0d19" : "#f3f4f6"),
                color: form.type === t ? "#fff" : (dark ? "#94a3b8" : "#6b7280"),
                border: `1px solid ${form.type === t ? "transparent" : (dark ? "#1e2a3a" : "#d1d5db")}`,
                transition: "all 0.2s",
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Description */}
      <div>
        <label style={labelStyle}>Description</label>
        <input
          style={inputStyle}
          value={form.description}
          onChange={set("description")}
          placeholder="e.g. Salary, Grocery..."
        />
      </div>

      {/* Amount + Date */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        <div>
          <label style={labelStyle}>Amount (₹)</label>
          <input
            style={inputStyle}
            type="number"
            min="0"
            value={form.amount}
            onChange={set("amount")}
            placeholder="0"
          />
        </div>
        <div>
          <label style={labelStyle}>Date</label>
          <input
            style={{ ...inputStyle, colorScheme: dark ? "dark" : "light" }}
            type="date"
            value={form.date}
            onChange={set("date")}
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <label style={labelStyle}>Category</label>
        <select
          style={inputStyle}
          value={form.category}
          onChange={set("category")}
          disabled={form.type === "income"}
        >
          {form.type === "income"
            ? <option>Income</option>
            : EXPENSE_CATEGORIES.map((c) => <option key={c}>{c}</option>)
          }
        </select>
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        style={{
          width: "100%", padding: "12px", borderRadius: "8px",
          border: "none", cursor: "pointer",
          background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
          color: "#fff", fontSize: "14px", fontWeight: 700,
          marginTop: "4px",
        }}
      >
        Save Transaction
      </button>
    </div>
  );
}