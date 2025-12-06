import express from "express";
import { Employee } from "../models/Employee.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// all routes protected
router.use(protect);

// CREATE
router.post("/", async (req, res) => {
  try {
    const { name, email, position, department, salary } = req.body;
    const emp = await Employee.create({
      name,
      email,
      position,
      department,
      salary,
      createdBy: req.user._id
    });
    res.status(201).json(emp);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// READ all
router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find({ createdBy: req.user._id }).sort({
      createdAt: -1
    });
    res.json(employees);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const emp = await Employee.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user._id },
      req.body,
      { new: true }
    );
    if (!emp) return res.status(404).json({ message: "Employee not found" });
    res.json(emp);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const emp = await Employee.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user._id
    });
    if (!emp) return res.status(404).json({ message: "Employee not found" });
    res.json({ message: "Employee removed" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
