import express from "express";
import Expense from "../Models/Expense.js";
import protect from "../middleware/authMiddleware.js";
const router = express.Router();

router.post("/", protect, async (req, res) => {
    const { amount, category } = req.body;
    const expense = await Expense.create({ user: req.user._id, amount, category });
    res.json(expense);
});


router.get("/", protect, async (req, res) => {
    const expenses = await Expense.find({ user: req.user._id });
    res.json(expenses);
});


export default router;
