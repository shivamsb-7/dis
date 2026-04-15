const db = require("../config/db");
const bcrypt = require("bcrypt");

// Register
exports.register = async (req, res) => {
  const { name, email, phone, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = "INSERT INTO User (name, email, phone, password) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, phone, hashedPassword], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "User registered successfully" });
  });
};

// Login
exports.login = (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM User WHERE email = ?";

  db.query(sql, [email], async (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0)
      return res.status(400).json({ message: "User not found" });

    const user = results[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    res.json({ message: "Login successful", user });
  });
};