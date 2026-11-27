import express from "express";
import Progress from "../models/Progress.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { studentName, courseName, completionPercentage } = req.body;

    const newProgress = new Progress({
      studentName,
      courseName,
      completionPercentage,
    });

    const savedProgress = await newProgress.save();

    res.status(201).json(savedProgress);
  } catch (error) {
    res.status(500).json({
      message: "Error adding progress",
      error: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const progress = await Progress.find();

    res.json(progress);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching progress",
      error: error.message,
    });
  }
});


export default router;