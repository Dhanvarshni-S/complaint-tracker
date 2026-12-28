import express from "express";
import Complaint from "../models/Complaint.js";

const router = express.Router();

function sendError(res, error) {
  if (error.name === "ValidationError") {
    return res.status(400).json({ message: error.message });
  }
  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid complaint id" });
  }
  console.error(error);
  res.status(500).json({ message: "Something went wrong" });
}

// Create a complaint
router.post("/", async (req, res) => {
  try {
    const { title, description, category } = req.body || {};
    const complaint = await Complaint.create({ title, description, category });
    res.status(201).json(complaint);
  } catch (error) {
    sendError(res, error);
  }
});

// Get all complaints, newest first
router.get("/", async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    sendError(res, error);
  }
});

// Change a complaint's status
router.patch("/:id", async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }
    complaint.status = req.body?.status;
    await complaint.save();
    res.json(complaint);
  } catch (error) {
    sendError(res, error);
  }
});

// Delete a complaint
router.delete("/:id", async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndDelete(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }
    res.json({ message: "Complaint deleted" });
  } catch (error) {
    sendError(res, error);
  }
});

export default router;