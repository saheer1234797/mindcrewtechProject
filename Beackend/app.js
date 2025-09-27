
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from "./routes/authRoutes.js";
import  expenseRoutes from "./routes/expenseRoutes.js"
import    budgetRoutes from "./routes/expenseRoutes.js"





dotenv.config();
const app = express();


app.use(express.json());

app.use(cors({
  origin: "http://localhost:3001", 
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));


app.get("/", (req, res) => {
  res.json({ message: "Backend is running with CORS enabled " });
});

app.use("/api/auth", authRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/budget", budgetRoutes);


mongoose
  .connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => {
    console.log("Database connected");
    app.listen(process.env.PORT || 3000, () => {
      console.log(` Server running on port ${process.env.PORT || 3000}`);
    });
  })
  .catch((error) => {
    console.error("Database not connected", error);
  });
