require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Wellness check-in schema
const checkInSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  mood: { type: String, required: true },
  energyLevel: { type: Number, min: 1, max: 10, required: true },
  notes: String,
  createdAt: { type: Date, default: Date.now },
});

const CheckIn = mongoose.model("CheckIn", checkInSchema);

app.get("/", (req, res) => {
  res.json({
    project: "Wellness Tracker API",
    status: "Server is running smoothly",
  });
});

// Get all check-ins
app.get("/checkins", async (req, res) => {
  try {
    const checkIns = await CheckIn.find().sort({ createdAt: -1 });
    res.json(checkIns);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new check-in
app.post("/checkins", async (req, res) => {
  try {
    const newCheckIn = new CheckIn(req.body);
    const savedCheckIn = await newCheckIn.save();
    res.status(201).json(savedCheckIn);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete a check-in by ID
app.delete("/checkins/:id", async (req, res) => {
  try {
    await CheckIn.findByIdAndDelete(req.params.id);
    res.json({ message: "Check-in deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
