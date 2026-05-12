import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "./models/User.js";
import Diagnosis from "./models/Diagnosis.js";
import { analyzeProblem } from "./module/ai.js";
import { sendOtpEmail } from "./module/email.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
// Middleware to check MongoDB connection status
const checkDbConnection = (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ 
      error: "Database connection is not established. Please check your MongoDB Atlas settings." 
    });
  }
  next();
};

// Authentication Middleware
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];
  
  if (!token) return res.status(401).json({ error: "Authentication required." });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid or expired token." });
  }
};

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 5000,
})
  .then(() => console.log("Connected to MongoDB ✅"))
  .catch((err) => console.error("MongoDB Connection Error ❌:", err.message));

// Auth Routes
app.post("/api/auth/signup", checkDbConnection, async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const emailLower = email.toLowerCase();
    
    if (await User.findOne({ email: emailLower })) {
      return res.status(400).json({ error: "Email already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email: emailLower, password: hashedPassword });
    await newUser.save();

    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.status(201).json({
      token,
      user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role }
    });
  } catch (error) {
    res.status(500).json({ error: "Signup failed." });
  }
});

app.post("/api/auth/login", checkDbConnection, async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ error: "Invalid credentials." });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ error: "Login failed." });
  }
});

app.post("/api/auth/forgot-password", checkDbConnection, async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) return res.status(404).json({ error: "User not found." });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.resetOtp = otp;
    user.resetOtpExpires = Date.now() + 10 * 60 * 1000;
    await user.save();

    await sendOtpEmail(user.email, otp);
    res.json({ message: "OTP sent to your email." });
  } catch (error) {
    res.status(500).json({ error: "Failed to send OTP." });
  }
});

app.post("/api/auth/reset-password", checkDbConnection, async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    const user = await User.findOne({
      email: email.toLowerCase(),
      resetOtp: otp,
      resetOtpExpires: { $gt: Date.now() },
    });

    if (!user) return res.status(400).json({ error: "Invalid or expired OTP." });

    user.password = await bcrypt.hash(newPassword, 10);
    user.resetOtp = undefined;
    user.resetOtpExpires = undefined;
    await user.save();

    res.json({ message: "Password updated successfully." });
  } catch (error) {
    res.status(500).json({ error: "Failed to reset password." });
  }
});

app.get("/api/auth/me", checkDbConnection, authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ error: "User not found." });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch user." });
  }
});

app.put("/api/auth/profile", checkDbConnection, authenticate, async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: "User not found." });

    if (email && email.toLowerCase() !== user.email) {
      if (await User.findOne({ email: email.toLowerCase() })) {
        return res.status(400).json({ error: "Email already in use." });
      }
      user.email = email.toLowerCase();
    }

    if (name) user.name = name;
    await user.save();

    res.json({
      message: "Profile updated successfully ✅",
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to update profile." });
  }
});

app.put("/api/auth/change-password", checkDbConnection, authenticate, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id);

    if (!user || !(await bcrypt.compare(currentPassword, user.password))) {
      return res.status(400).json({ error: "Incorrect current password." });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ message: "Password updated successfully ✅" });
  } catch (error) {
    res.status(500).json({ error: "Failed to update password." });
  }
});

// Diagnosis History Routes
app.post("/api/diagnosis/save", checkDbConnection, authenticate, async (req, res) => {
  try {
    const { title, description, applianceType, diyPossible, cost, tools, laborTime, steps, reply } = req.body;

    if (!applianceType) return res.status(400).json({ error: "applianceType is required." });

    const newDiagnosis = new Diagnosis({
      userId: req.user.id,
      title, description, applianceType, diyPossible, cost, tools, laborTime, steps, reply
    });

    await newDiagnosis.save();
    res.status(201).json({ message: "Diagnosis saved to history ✅" });
  } catch (error) {
    res.status(500).json({ error: "Failed to save diagnosis." });
  }
});

app.get("/api/diagnosis/history", checkDbConnection, authenticate, async (req, res) => {
  try {
    const history = await Diagnosis.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch history." });
  }
});

app.delete("/api/diagnosis/:id", checkDbConnection, authenticate, async (req, res) => {
  try {
    const diagnosis = await Diagnosis.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!diagnosis) return res.status(404).json({ error: "Diagnosis not found." });
    res.json({ message: "Diagnosis deleted successfully ✅" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete diagnosis." });
  }
});

app.delete("/api/auth/account", checkDbConnection, authenticate, async (req, res) => {
  try {
    await Diagnosis.deleteMany({ userId: req.user.id });
    const user = await User.findByIdAndDelete(req.user.id);
    if (!user) return res.status(404).json({ error: "User not found." });
    res.json({ message: "Account deleted successfully ✅" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete account." });
  }
});

// AI Analysis Route
app.post("/analyze", async (req, res) => {
  try {
    const { problem, applianceType, image } = req.body;
    console.log("🤖 Received AI analysis request for:", applianceType || "Unknown Appliance");

    if (!problem) {
      return res.status(400).json({ error: "Problem description is required." });
    }

    const result = await analyzeProblem(req.body);
    console.log("✅ AI Analysis completed successfully");
    res.json(result);

  } catch (error) {
    console.error("❌ Server Error:", error);
    res.status(500).json({ error: "AI analysis failed." });
  }
});

app.get("/", (req, res) => {
  res.send("FixFirst AI Server Running ✅");
});

app.listen(PORT, () => {
  console.log(`🚀 FixFirst server running on http://localhost:${PORT}`);
});
