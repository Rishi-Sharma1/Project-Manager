import Project from "./projectModel.js";

export const createProject = async (req, res) => {
  try {
    const { title, description } = req.body;

    const project = await Project.create({
      user: req.user._id,
      title,
      description
    });

    res.status(201).json({
      message: "Project created",
      project
    });
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      user: req.user._id
    });

    res.status(200).json(projects);
  } catch (error) {
    throw new Error(error.message);
  }
};

export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      });
    }

    await project.deleteOne();

    res.status(200).json({
      message: "Project deleted"
    });
  } catch (error) {
    throw new Error(error.message);
  }
};