const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const Student = require("./models/Student");
const app = express();
// Middleware
app.use(express.json());
app.use(
  cors({ origin: "*", methods: ["GET", "POST", "DELETE"], credentials: true }),
);
// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Atlas Connected"))
  .catch((err) => console.log(err));
// API Routes
app.post("/api/admission", async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.status(201).json({ message: "Admission Form Submitted Successfully!" });
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
});
// Root route for Vercel testing
app.get("/", (req, res) => res.send("Backend is running..."));
const PORT = process.env.PORT || 5000;
// app.listen(PORT, () =>console.log(`Server running on port ${PORT}`));

if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => console.log(`Server running ${PORT}`));
}
module.exports = app; // Vercel ke liye zaroori hai
