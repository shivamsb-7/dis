import { useState, useEffect } from "react";
import { addExpense, getCategories } from "../api/api";

function ExpenseForm({ refresh }) {
  const [form, setForm] = useState({
    amount: "",
    date: "",
    description: "",
    category_id: "",
  });

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const user_id = localStorage.getItem("user_id");

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  const handleSubmit = async () => {
    if (!user_id) return alert("Please log in again.");
    if (!form.amount || !form.date || !form.category_id)
      return alert("Amount, date, and category are required.");

    try {
      setLoading(true);
      await addExpense({ ...form, user_id });
      setForm({ amount: "", date: "", description: "", category_id: "" });
      refresh?.();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/60 backdrop-blur p-6 shadow-xl shadow-black/30">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-zinc-100">Add expense</h3>
        <p className="mt-1 text-sm text-zinc-400">
          Enter the details below to log a new expense.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-200">
            Amount
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
              $
            </span>
            <input
              inputMode="decimal"
              placeholder="0.00"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-zinc-950/40 py-3 pl-8 pr-4 text-zinc-100 placeholder:text-zinc-500 outline-none transition
                         focus:border-indigo-500/60 focus:ring-4 focus:ring-indigo-500/15"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-200">
            Date
          </label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-zinc-950/40 px-4 py-3 text-zinc-100 outline-none transition
                       focus:border-indigo-500/60 focus:ring-4 focus:ring-indigo-500/15"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-200">
            Description <span className="text-zinc-500">(optional)</span>
          </label>
          <input
            placeholder="Coffee, groceries, rent..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-zinc-950/40 px-4 py-3 text-zinc-100 placeholder:text-zinc-500 outline-none transition
                       focus:border-indigo-500/60 focus:ring-4 focus:ring-indigo-500/15"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-200">
            Category
          </label>
          <select
            value={form.category_id}
            onChange={(e) => setForm({ ...form, category_id: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-zinc-950/40 px-4 py-3 text-zinc-100 outline-none transition
                       focus:border-indigo-500/60 focus:ring-4 focus:ring-indigo-500/15"
          >
            <option value="" disabled>
              Select a category
            </option>
            {categories.map((c) => (
              <option key={c.category_id} value={c.category_id}>
                {c.category_name}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="mt-1 inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-3 font-medium text-white shadow-lg shadow-indigo-600/20 transition
                     hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60
                     focus:outline-none focus:ring-4 focus:ring-indigo-500/25"
        >
          {loading ? "Adding..." : "Add expense"}
        </button>
      </div>
    </div>
  );
}

export default ExpenseForm;