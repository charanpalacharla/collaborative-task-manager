import { Request, Response } from "express";
import { Task } from "../models/Task";
import { getIO } from "../socket";

export const getTasks = async (_: Request, res: Response): Promise<void> => {
  const tasks = await Task.find();
  res.json(tasks);
};

export const createTask = async (req: Request, res: Response): Promise<void> => {
  const task = await Task.create(req.body);
  getIO().emit("taskUpdated", task);
  res.status(201).json(task);
};

export const updateStatus = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const { status } = req.body;

  const task = await Task.findByIdAndUpdate(
    id,
    { status },
    { new: true }
  );

  if (!task) {
    res.status(404).json({ message: "Task not found" });
    return;
  }

  getIO().emit("taskUpdated", task);
  res.json(task);
};
