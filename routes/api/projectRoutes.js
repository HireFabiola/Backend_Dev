const router = require("express").Router();
const Project = require("../../models/Project");
const { authMiddleware } = require("../../utils/auth");

// Protect all project routes
router.use(authMiddleware);

// POST /api/projects - (Create) 
router.post("/", async (req, res) => {
  try {
    const project = await Project.create({
      ...req.body,
      user: req.user._id,
    });

    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({
      message: "Failed to create project.",
      error: err.message,
    });
  }
});

// GET /api/projects - Get logged-in user's projects (Read)
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find({ user: req.user._id });

    res.status(200).json(projects);
  } catch (err) {
    res.status(500).json({
      message: "Failed to retrieve projects.",
      error: err.message,
    });
  }
});

// GET /api/projects/:id - Get one owned project (Read)
router.get("/:id", async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found or you are not authorized to view it.",
      });
    }

    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({
      message: "Failed to retrieve project.",
      error: err.message,
    });
  }
});

// PUT /api/projects/:id -  (Update) owned project
router.put("/:id", async (req, res) => {
  try {
    const project = await Project.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id,
      },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!project) {
      return res.status(404).json({
        message: "Project not found or you are not authorized to update it.",
      });
    }

    res.status(200).json(project);
  } catch (err) {
    res.status(400).json({
      message: "Failed to update project.",
      error: err.message,
    });
  }
});

// DELETE /api/projects/:id - (Delete) owned project
router.delete("/:id", async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found or you are not authorized to delete it.",
      });
    }

    res.status(200).json({
      message: "Project deleted successfully.",
      project,
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to delete project.",
      error: err.message,
    });
  }
});

module.exports = router;