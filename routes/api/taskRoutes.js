const router = require("express").Router();
const Task = require("../../models/Task");
const Project = require("../../models/Project");
const { authMiddleware } = require("../../utils/auth");

// Protect all task routes
router.use(authMiddleware);

// POST /api/projects/:projectId/tasks
router.post("/projects/:projectId/tasks", async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.projectId,
      user: req.user._id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found or you are not authorized to add tasks to it.",
      });
    }

    const task = await Task.create({
      ...req.body,
      project: req.params.projectId,
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({
      message: "Failed to create task.",
      error: err.message,
    });
  }
});

// GET /api/projects/:projectId/tasks
router.get("/projects/:projectId/tasks", async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.projectId,
      user: req.user._id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found or you are not authorized to view its tasks.",
      });
    }

    const tasks = await Task.find({ project: req.params.projectId });

    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({
      message: "Failed to retrieve tasks.",
      error: err.message,
    });
  }
});

// PUT /api/tasks/:taskId
router.put("/tasks/:taskId", async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);

    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    const project = await Project.findOne({
      _id: task.project,
      user: req.user._id,
    });

    if (!project) {
      return res.status(403).json({
        message: "You are not authorized to update this task.",
      });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.taskId,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json(updatedTask);
  } catch (err) {
    res.status(400).json({
      message: "Failed to update task.",
      error: err.message,
    });
  }
});

// DELETE /api/tasks/:taskId
router.delete("/tasks/:taskId", async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);

    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    const project = await Project.findOne({
      _id: task.project,
      user: req.user._id,
    });

    if (!project) {
      return res.status(403).json({
        message: "You are not authorized to delete this task.",
      });
    }

    const deletedTask = await Task.findByIdAndDelete(req.params.taskId);

    res.status(200).json({
      message: "Task deleted successfully.",
      task: deletedTask,
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to delete task.",
      error: err.message,
    });
  }
});

module.exports = router;