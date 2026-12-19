const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  company: { type: String, required: [true, "Company name is required"], trim: true, maxlength: 100 },
  role: { type: String, required: [true, "Role is required"], trim: true, maxlength: 100 },
  location: { type: String, trim: true, default: "" },
  applicationDate: { type: Date, default: Date.now },
  status: { type: String, enum: ["Applied", "Interview", "Offer", "Rejected"], default: "Applied" },
  jobLink: { type: String, trim: true, default: "" },
  notes: { type: String, trim: true, maxlength: 1000, default: "" }
}, { timestamps: true });

module.exports = mongoose.model("Application", applicationSchema);
