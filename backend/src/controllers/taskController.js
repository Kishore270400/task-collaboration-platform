
import Task from "../models/Task.js";

const transitions = {
  Todo: ["In Progress"],
  "In Progress": ["Blocked", "Done"],
  Blocked: ["In Progress"]
};

export const createTask = async (req, res) => {
  const task = await Task.create(req.body);
  res.json(task);
};

export const updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (req.body.status && !transitions[task.status]?.includes(req.body.status))
    return res.status(400).json({ message: "Invalid status transition" });

  Object.assign(task, req.body);
  await task.save();
  res.json(task);
};

export const getTasks = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = 10;
  const tasks = await Task.find()
    .skip((page - 1) * limit)
    .limit(limit)
    .populate("assignedUser", "name");
  res.json(tasks);
};
