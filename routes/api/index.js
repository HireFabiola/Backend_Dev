const router = require("express").Router();

const userRoutes = require("./userRoutes");
const projectRoutes = require("./projectRoutes");
const taskRoutes = require("./taskRoutes");

router.use("/users", userRoutes);
router.use("/projects", projectRoutes);

// Task routes include both /projects/:projectId/tasks and /tasks/:taskId
router.use("/", taskRoutes);

module.exports = router;