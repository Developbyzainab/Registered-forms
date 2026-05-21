const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/studentForm", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("MongoDB Error:", err));

// Schema
const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  phone: String,
  course: String,
  dob: Date,
  gender: String,
  address: String,
});

const Student = mongoose.model("Student", studentSchema);

// CRUD APIs

// Create
app.post("/students", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.json({ message: "Student Saved Successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Error saving student" });
  }
});

// Read all
app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// Read single
app.get("/students/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    res.json(student);
  } catch {
    res.status(404).json({ message: "Student not found" });
  }
});

// Update
app.put("/students/:id", async (req, res) => {
  try {
    await Student.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Student Updated Successfully!" });
  } catch {
    res.status(500).json({ message: "Error updating student" });
  }
});

// Delete
app.delete("/students/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student Deleted Successfully!" });
  } catch {
    res.status(500).json({ message: "Error deleting student" });
  }
});

// Server Run
app.listen(5000, () => console.log("Server running on http://localhost:5000"));
