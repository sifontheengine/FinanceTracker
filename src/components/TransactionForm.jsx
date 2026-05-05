import { useState } from "react";
import { useFinance } from "../context/FinanceContext";

export default function TransactionForm() {
  const { addTransaction } = useFinance();

  const [form, setForm] = useState({
    text: "",
    amount: "",
    type: "expense",
    category: "food",
    date: new Date().toISOString().slice(0, 10),
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.text || !form.amount) return;

    addTransaction({
      ...form,
      amount: Number(form.amount),
    });

    setForm({ text: "", amount: "", type: "expense" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Description"
        value={form.text}
        onChange={(e) => setForm({ ...form, text: e.target.value })}
      />

      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />

      <select
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
        <option value="food">Food</option>
        <option value="rent">Rent</option>
        <option value="transport">Transport</option>
        <option value="entertainment">Entertainment</option>
        <option value="salary">Salary</option>
      </select>

      <input
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />

      <button>Add</button>
    </form>
  );
}