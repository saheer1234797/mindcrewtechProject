
import express from "express";
import Budget from "../Models/Budget.js";
import Expense from "../Models/Expense.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();


router.post("/", protect, async (req, res) => {
    try {
        const { amount, month } = req.body;

   
        if (!amount || !month) {
            return res.status(400).json({ message: "Amount and month are required" });
        }

     
        const budget = await Budget.create({
            user: req.user._id,
            amount,
            month
        });

        res.status(201).json(budget);
    } catch (error) {
        console.error("POST /api/budget Error:", error);
        res.status(500).json({ message: "Server Error" });
    }
});


router.get("/", protect, async (req, res) => {
    try {
        const { month } = req.query;

        const budget = await Budget.findOne({ user: req.user._id, month });
        if (!budget) return res.json({ message: "No budget set" });


        const expenses = await Expense.find({ user: req.user._id });


        const totalSpent = expenses.reduce((acc, curr) => acc + (curr.amount || 0), 0);
        const remaining = budget.amount - totalSpent;

  
        const daysPassed = new Date().getDate();
        const avgDailySpend = totalSpent / daysPassed;
        const estimatedMonthSpend = avgDailySpend * 30;
        let predictionMsg = "You are on track!";
        if (estimatedMonthSpend > budget.amount) {
            predictionMsg = `At this rate, you will overspend your budget by around ₹${Math.round(estimatedMonthSpend - budget.amount)}`;
        }

        res.json({
            budget: budget.amount,
            totalSpent,
            remaining,
            prediction: predictionMsg
        });
    } catch (error) {
        console.error("GET /api/budget Error:", error);
        res.status(500).json({ message: "Server Error" });
    }
});

export default router;
