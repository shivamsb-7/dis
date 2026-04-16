import { useEffect, useState } from "react";
import { getExpenses } from "../api/api";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const user_id = Number(localStorage.getItem("user_id"));

  const loadExpenses = async () => {
    const data = await getExpenses(user_id);
    setExpenses(data);
  };

  useEffect(() => {
    loadExpenses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="border-b border-white/10 bg-zinc-950/60 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <h2 className="text-2xl font-semibold tracking-tight">
            Expense Tracker
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Add expenses and see them update instantly.
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: form */}
          <section className="lg:col-span-4">
            <div className="lg:sticky lg:top-6">
              <ExpenseForm refresh={loadExpenses} />
            </div>
          </section>

          {/* Right: list */}
          <section className="lg:col-span-8">
            <ExpenseList expenses={expenses} refresh={loadExpenses} />
          </section>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;