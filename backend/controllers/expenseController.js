const db = require("../config/db");

// Add Expense
exports.addExpense = (req, res) => {
  const { amount, date, description, user_id, category_id } = req.body;

  const sql = `
    INSERT INTO Expense (amount, date, description, user_id, category_id)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [amount, date, description, user_id, category_id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Expense added" });
  });
};

// Get Expenses by User
exports.getExpenses = (req, res) => {
  const user_id = req.params.user_id;
  console.log("USER ID:", req.params);

  const sql = `
    SELECT e.*, c.category_name, c.type
    FROM Expense e
    JOIN Category c ON e.category_id = c.category_id
    WHERE e.user_id = ?
    ORDER BY e.date DESC
  `;

  db.query(sql, [user_id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// Delete Expense
exports.deleteExpense = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM Expense WHERE expense_id = ?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Expense deleted" });
  });
};