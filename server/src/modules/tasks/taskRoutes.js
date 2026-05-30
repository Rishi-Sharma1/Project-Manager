import { Router } from "express";

import authMiddleware from "../../middleware/authMiddleware.js";

import {
  createTask,
  getTasks,
  toggleTaskStatus,
  deleteTask
} from "./taskController.js";

const router = Router();

router.post(
  "/",
  authMiddleware,
  createTask
);

router.get(
  "/:projectId",
  authMiddleware,
  getTasks
);

router.patch(
  "/:id",
  authMiddleware,
  toggleTaskStatus
);

router.delete(
  "/:id",
  authMiddleware,
  deleteTask
);

export default router;