const db = require("../config/db");

// Get all categories
exports.getCategories = (req, res) => {
  db.query("SELECT * FROM Category", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// Add category
exports.addCategory = (req, res) => {
  const { category_name, type, payment_method } = req.body;

  const sql = `
    INSERT INTO Category (category_name, type, payment_method)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [category_name, type, payment_method], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Category added" });
  });
};