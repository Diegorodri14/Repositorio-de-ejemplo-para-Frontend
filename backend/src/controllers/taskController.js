import { databaseState } from "../../database.js";
import { createId, memoryStore } from "../data/memoryStore.js";
import Task from "../models/task.js";

export async function getTasks(req, res) {
  const tasks = databaseState.isConnected
    ? await Task.find().sort({ createdAt: -1 })
    : memoryStore.tasks;

  res.json(tasks);
}

export async function createTask(req, res) {
  const { title, description, subject, dueDate, status, priority, fileName, fileType, fileSize, fileData } = req.body;

  if (!title || !description || !subject || !dueDate) {
    return res.status(400).json({ message: "Titulo, descripcion, materia y fecha son obligatorios" });
  }

  const payload = {
    title,
    description,
    subject,
    dueDate,
    status: status || "Activo",
    priority: priority || "Media",
    fileName: fileName || "documento.pdf",
    fileType: fileType || "",
    fileSize: fileSize || 0,
    fileData: fileData || "",
  };

  if (databaseState.isConnected) {
    const task = await Task.create(payload);
    return res.status(201).json(task);
  }

  const task = { _id: createId("t"), ...payload };
  memoryStore.tasks.unshift(task);
  return res.status(201).json(task);
}

export async function updateTask(req, res) {
  const { id } = req.params;
  const { title, description, subject, dueDate, status, priority, fileName, fileType, fileSize, fileData } = req.body;
  const payload = { title, description, subject, dueDate, status, priority, fileName, fileType, fileSize, fileData };

  if (databaseState.isConnected) {
    const task = await Task.findByIdAndUpdate(id, payload, { new: true });
    return res.json(task);
  }

  const index = memoryStore.tasks.findIndex((task) => task._id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Tarea no encontrada" });
  }

  memoryStore.tasks[index] = { ...memoryStore.tasks[index], ...payload };
  return res.json(memoryStore.tasks[index]);
}

export async function deleteTask(req, res) {
  const { id } = req.params;

  if (databaseState.isConnected) {
    await Task.findByIdAndDelete(id);
    return res.json({ message: "Tarea eliminada" });
  }

  memoryStore.tasks = memoryStore.tasks.filter((task) => task._id !== id);
  return res.json({ message: "Tarea eliminada" });
}
