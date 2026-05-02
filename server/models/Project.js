const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  name: String,
  createdBy: String, // admin id
  members: [String]  // user ids
});

module.exports = mongoose.model("Project", projectSchema);