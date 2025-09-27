
import express from "express";
import jwt from "jsonwebtoken";
import User from "../Models/User.js";

const router = express.Router();


const generateToken = (id) => jwt.sign({ id }, "mysecretkey", { expiresIn: "30d" });


router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const userExists = await User.findOne({ email });
  if (userExists) return res.status(400).json({ message: "User already exists" });

  const user = await User.create({ name, email, password });
  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    token: generateToken(user._id),
  });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  console.log("Login attempt:", email, password);

  const user = await User.findOne({ email });
  console.log("User found:", user);

  if (!user) {
    console.log("User does not exist");
    return res.status(401).json({ message: "Invalid Email or Password" });
  }

  const isMatch = await user.matchPassword(password);
  console.log("Password match:", isMatch);

  if (!isMatch) {
    console.log("Password incorrect");
    return res.status(401).json({ message: "Invalid Email or Password" });
  }

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    token: generateToken(user._id),
    user: { name: user.name, email: user.email },
  });
});


export default router;
