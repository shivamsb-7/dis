const db = require("../config/db");
const bcrypt = require("bcrypt");

// REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    console.log(req.body)
    // check if user exists
    const checkSql = "SELECT * FROM User WHERE email = ?";
    db.query(checkSql, [email], async (err, results) => {
      if (err) return res.status(500).json(err);

      if (results.length > 0) {
        return res.status(400).json({ message: "User already exists " });
      }

      // hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      const insertSql = `
        INSERT INTO User (name, email, phone, password)
        VALUES (?, ?, ?, ?)
      `;

      db.query(
        insertSql,
        [name, email, phone, hashedPassword],
        (err, result) => {
          if (err) return res.status(500).json(err);

          res.json({
            message: "User registered successfully",
            user_id: result.insertId,
          });
        }
      );

    });
  } catch (error) {
    
    res.status(500).json({ error: "Server error" });
  }
};

// LOGIN
exports.login = (req, res) => {
  try {
    const { email, password } = req.body;

    const sql = "SELECT * FROM User WHERE email = ?";

    db.query(sql, [email], async (err, results) => {
      if (err) return res.status(500).json(err);

      if (results.length === 0) {
        return res.status(400).json({ message: "User not found" });
      }

      const user = results[0];

      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({ message: "Invalid credentials" });
      }

      res.json({
        message: "Login successful",
        user: {
          user_id: user.user_id,
          name: user.name,
          email: user.email,
        },
      });
    });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};