// const mongoose = require("mongoose");
import mongoose from "mongoose";

const budgetSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    amount: { type: Number, required: true },
    month: { type: String, required: true } // e.g. "2025-09"
});

const Budget = mongoose.model("Budget", budgetSchema);
export default Budget;
