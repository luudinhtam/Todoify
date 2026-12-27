import mongoose from "mongoose";

// This is Schema
const taskSchema = new mongoose.Schema(
  // Receive 2 object
  // Object to define data structure for a task
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["active", "complete"],
      default: "active",
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    // Object to config Schema
    timestamps: true, // mongoose will automatically add createdAt and updatedAt
  },
);

// This is Model. Model has some common functions: find(), findById(),...
const Task = mongoose.model("Task", taskSchema);

export default Task;
