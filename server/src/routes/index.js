import { Router } from "express";
import authRoutes from "../modules/auth/authRoutes.js"
import authMiddleware from "../middleware/authMiddleware.js";
import projectRoutes from "../modules/projects/projectRoutes.js";
import taskRoutes from "../modules/tasks/taskRoutes.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({
    message: "API Running"
  });
});

router.use("/auth",authRoutes)
router.use("/projects", projectRoutes)
router.use("/tasks", taskRoutes)
router.get(
  "/protected",
  authMiddleware,
  (req, res) => {
    res.json({
      message: "Protected Route Accessed",
      user: req.user
    });
  }
);

export default router;