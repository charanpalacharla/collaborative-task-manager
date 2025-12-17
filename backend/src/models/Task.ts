import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  status: { type: String, default: "To Do" },
  assignedTo: { type: String }
});

export const Task = mongoose.model("Task", taskSchema);
