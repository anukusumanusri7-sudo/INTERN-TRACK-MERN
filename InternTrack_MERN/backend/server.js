require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const applicationRoutes = require("./routes/applicationRoutes");

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/", (req, res) => res.send("InternTrack Backend is running!"));
app.use("/api/applications", applicationRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  if (err.name === "ValidationError") return res.status(400).json({ message: err.message });
  res.status(500).json({ message: "Server error. Please try again." });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
}).catch((err) => {
  console.error("Could not start backend:", err.message);
  process.exit(1);
});
