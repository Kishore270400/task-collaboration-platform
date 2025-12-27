
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  priority: { type: String, enum: ["Low", "Medium", "High"] },
  status: { type: String, enum: ["Todo", "In Progress", "Blocked", "Done"], default: "Todo" },
  assignedUser: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  dueDate: Date
}, { timestamps: true });

taskSchema.index({ assignedUser: 1 });
taskSchema.index({ status: 1 });

export default mongoose.model("Task", taskSchema);
