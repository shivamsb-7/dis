import { deleteExpense } from "../api/api";

function ExpenseList({ expenses = [], refresh }) {
  const handleDelete = async (id) => {
    await deleteExpense(id);
    refresh?.();
  };

  const formatDate = (d) => {
    if (!d) return "";
    // works for "YYYY-MM-DD" or ISO strings
    const dt = new Date(d);
    if (Number.isNaN(dt.getTime())) return String(d);
    return dt.toLocaleDateString();
  };

  const formatMoney = (n) => {
    const num = Number(n);
    if (Number.isNaN(num)) return n;
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: "USD",
    }).format(num);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/60 backdrop-blur p-6 shadow-xl shadow-black/30">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-zinc-100">Expenses</h3>
          <p className="mt-1 text-sm text-zinc-400">
            {expenses.length === 0
              ? "No expenses yet."
              : `Showing ${expenses.length} expense${expenses.length === 1 ? "" : "s"}.`}
          </p>
        </div>

        <button
          type="button"
          onClick={() => refresh?.()}
          className="rounded-xl border border-white/10 bg-zinc-950/40 px-3 py-2 text-sm font-medium text-zinc-200 transition
                     hover:bg-zinc-950/60 focus:outline-none focus:ring-4 focus:ring-indigo-500/20"
        >
          Refresh
        </button>
      </div>

      {expenses.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/10 bg-zinc-950/20 p-6 text-sm text-zinc-400">
          Add an expense to see it here.
        </div>
      ) : (
        <div className="divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10">
          {expenses.map((e) => (
            <div
              key={e.expense_id}
              className="flex items-start justify-between gap-4 bg-zinc-950/30 p-4"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <p className="text-sm font-semibold text-zinc-100">
                    {formatMoney(e.amount)}
                  </p>

                  <span className="text-xs text-zinc-400">•</span>

                  <p className="text-sm text-zinc-200">
                    {e.category_name || "Uncategorized"}
                  </p>

                  {e.date ? (
                    <>
                      <span className="text-xs text-zinc-400">•</span>
                      <p className="text-xs text-zinc-400">{formatDate(e.date)}</p>
                    </>
                  ) : null}
                </div>

                {e.description ? (
                  <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
                    {e.description}
                  </p>
                ) : (
                  <p className="mt-1 text-sm text-zinc-500 italic">No description</p>
                )}
              </div>

              <button
                onClick={() => handleDelete(e.expense_id)}
                className="shrink-0 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm font-medium text-red-200 transition
                           hover:bg-red-500/20 focus:outline-none focus:ring-4 focus:ring-red-500/20"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExpenseList;