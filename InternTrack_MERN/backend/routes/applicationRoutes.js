const express = require("express");
const mongoose = require("mongoose");
const Application = require("../models/Application");
const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const term = (req.query.search || "").trim();
    const filter = term ? { $or: [
      { company: { $regex: term, $options: "i" } },
      { role: { $regex: term, $options: "i" } },
      { location: { $regex: term, $options: "i" } }
    ] } : {};
    res.json(await Application.find(filter).sort({ createdAt: -1 }));
  } catch (err) { next(err); }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid application ID" });
    const item = await Application.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Application not found" });
    res.json(item);
  } catch (err) { next(err); }
});

router.post("/", async (req, res, next) => {
  try {
    const { company, role, location, applicationDate, status, jobLink, notes } = req.body;
    if (!company?.trim() || !role?.trim()) return res.status(400).json({ message: "Company and role are required" });
    const item = await Application.create({ company, role, location, applicationDate, status, jobLink, notes });
    res.status(201).json(item);
  } catch (err) { next(err); }
});

router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid application ID" });
    const fields = ["company", "role", "location", "applicationDate", "status", "jobLink", "notes"];
    const updates = {};
    fields.forEach((key) => { if (req.body[key] !== undefined) updates[key] = req.body[key]; });
    const item = await Application.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: "Application not found" });
    res.json(item);
  } catch (err) { next(err); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid application ID" });
    const item = await Application.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Application not found" });
    res.json({ message: "Application deleted successfully" });
  } catch (err) { next(err); }
});

module.exports = router;
