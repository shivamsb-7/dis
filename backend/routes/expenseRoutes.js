const express = require("express");
const router = express.Router();
const {
  addExpense,
  getExpenses,
  deleteExpense
} = require("../controllers/expenseController.js");

router.post("/", addExpense);
router.get("/:user_id", getExpenses);
router.delete("/:id", deleteExpense);

module.exports = router;