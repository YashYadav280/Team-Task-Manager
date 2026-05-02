const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  priority: String,
  status: { type: String, default: "pending" },
  dueDate: Date,
  assignedTo: String,
  projectId: String
});

module.exports = mongoose.model("Task", taskSchema);