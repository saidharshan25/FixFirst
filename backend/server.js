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
      error: "Database connection is not established. Please check your MongoDB Atlas settings (IP Whitelist, Firewall, etc.)" 
    });
  }
  next();
};

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
})
  .then(() => console.log("Connected to MongoDB ✅"))
  .catch((err) => {
    console.error("MongoDB Connection Error ❌:", err.message);
    if (err.message.includes('querySrv')) {
      console.warn("⚠️ DNS SRV lookup failed. I have attempted to use explicit hostnames in the .env file. Please check if your network blocks port 27017.");
    }
  });

// Auth Routes
app.post("/api/auth/signup", checkDbConnection, async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ error: "Email already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
    });

    await newUser.save();

    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.status(201).json({
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      }
    });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ error: "Signup failed." });
  }
});

app.post("/api/auth/login", checkDbConnection, async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ error: "Invalid credentials." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials." });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      }
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ error: "Login failed." });
  }
});

app.post("/api/auth/forgot-password", checkDbConnection, async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.status(404).json({ error: "User with this email does not exist." });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.resetOtp = otp;
    user.resetOtpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
    await user.save();

    await sendOtpEmail(user.email, otp);

    res.json({ message: "OTP sent to your email." });
  } catch (error) {
    console.error("Forgot Password Error:", error);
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

    if (!user) {
      return res.status(400).json({ error: "Invalid or expired OTP." });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.resetOtp = undefined;
    user.resetOtpExpires = undefined;
    await user.save();

    res.json({ message: "Password updated successfully." });
  } catch (error) {
    console.error("Reset Password Error:", error);
    res.status(500).json({ error: "Failed to reset password." });
  }
});

app.get("/api/auth/me", checkDbConnection, async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "No token provided." });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    
    if (!user) return res.status(404).json({ error: "User not found." });
    
    res.json(user);
  } catch (error) {
    res.status(401).json({ error: "Invalid token." });
  }
});

// Diagnosis History Routes
app.post("/api/diagnosis/save", checkDbConnection, async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Authentication required to save history." });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { title, description, applianceType, diyPossible, cost, tools, laborTime, steps, reply } = req.body;

    if (!applianceType) {
      return res.status(400).json({ error: "applianceType is required." });
    }

    const newDiagnosis = new Diagnosis({
      userId: decoded.id,
      title,
      description,
      applianceType,
      diyPossible,
      cost,
      tools,
      laborTime,
      steps,
      reply
    });

    await newDiagnosis.save();
    res.status(201).json({ message: "Diagnosis saved to history ✅" });
  } catch (error) {
    console.error("Save Diagnosis Error:", error);
    res.status(500).json({ error: "Failed to save diagnosis." });
  }
});

app.get("/api/diagnosis/history", checkDbConnection, async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Authentication required." });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const history = await Diagnosis.find({ userId: decoded.id }).sort({ createdAt: -1 });
    
    res.json(history);
  } catch (error) {
    console.error("Fetch History Error:", error);
    res.status(500).json({ error: "Failed to fetch history." });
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
