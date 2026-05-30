import Task from "./taskModel.js";
import Project from "../projects/projectModel.js";

export const createTask = async (req, res) => {
  try {
    const { projectId, title, dueDate } = req.body;

    const project = await Project.findOne({
      _id: projectId,
      user: req.user._id
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      });
    }

    const task = await Task.create({
      project: projectId,
      title,
      dueDate
    });

    res.status(201).json({
      message: "Task created",
      task
    });
    console.log(req.body);
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getTasks = async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.projectId,
      user: req.user._id
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      });
    }

    const tasks = await Task.find({
      project: req.params.projectId
    });

    res.status(200).json(tasks);
  } catch (error) {
    throw new Error(error.message);
  }
};

export const toggleTaskStatus = async (
  req,
  res
) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    const project = await Project.findOne({
      _id: task.project,
      user: req.user._id
    });

    if (!project) {
      return res.status(403).json({
        message: "Unauthorized"
      });
    }

    task.status =
      task.status === "pending"
        ? "completed"
        : "pending";

    await task.save();

    res.status(200).json({
      message: "Task updated",
      task
    });
  } catch (error) {
    throw new Error(error.message);
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    const project = await Project.findOne({
      _id: task.project,
      user: req.user._id
    });

    if (!project) {
      return res.status(403).json({
        message: "Unauthorized"
      });
    }

    await task.deleteOne();

    res.status(200).json({
      message: "Task deleted"
    });
  } catch (error) {
    throw new Error(error.message);
  }
};