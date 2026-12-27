import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [100, "Title must be 100 characters or fewer"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [1000, "Description must be 1000 characters or fewer"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: ["Electrical", "Plumbing", "Internet", "Cleaning", "Other"],
        message: "{VALUE} is not a valid category",
      },
    },
    status: {
      type: String,
      required: [true, "Status is required"],
      enum: {
        values: ["Open", "In Progress", "Resolved"],
        message: "{VALUE} is not a valid status",
      },
      default: "Open",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Complaint", complaintSchema);