const router = require("express").Router();
const Project = require("../models/Project");

// Create project
router.post("/", async (req, res) => {
  try {
    if (!req.body.name) {
      return res.status(400).json({ message: "Project name is required" });
    }

    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (err) {
    console.error("Create project error:", err);
    res.status(500).json({ message: "Project creation failed" });
  }
});

// Get all projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    console.error("Fetch projects error:", err);
    res.status(500).json({ message: "Unable to fetch projects" });
  }
});

module.exports = router;
