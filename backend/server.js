import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import complaintRoutes from "./routes/complaints.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Complaint Tracker API is running" });
});
app.use("/api/complaints", complaintRoutes);
try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
} catch (error) {
  console.error("Could not connect to MongoDB:", error.message);
  process.exit(1);
}