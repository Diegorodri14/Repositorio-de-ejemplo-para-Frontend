import { databaseState } from "../../database.js";
import { createId, memoryStore } from "../data/memoryStore.js";
import Student from "../models/student.js";

export async function getStudents(req, res) {
  const students = databaseState.isConnected
    ? await Student.find().sort({ createdAt: -1 })
    : memoryStore.students;

  res.json(students);
}

export async function createStudent(req, res) {
  const { names, lastNames, email, year, section, studentCode } = req.body;

  if (!names || !lastNames || !email || !year || !section || !studentCode) {
    return res.status(400).json({ message: "Todos los campos del estudiante son obligatorios" });
  }

  if (databaseState.isConnected) {
    const student = await Student.create({ names, lastNames, email, year, section, studentCode });
    return res.status(201).json(student);
  }

  const student = { _id: createId("s"), names, lastNames, email, year, section, studentCode };
  memoryStore.students.unshift(student);
  return res.status(201).json(student);
}

export async function updateStudent(req, res) {
  const { id } = req.params;
  const { names, lastNames, email, year, section, studentCode } = req.body;

  if (databaseState.isConnected) {
    const student = await Student.findByIdAndUpdate(
      id,
      { names, lastNames, email, year, section, studentCode },
      { new: true }
    );
    return res.json(student);
  }

  const index = memoryStore.students.findIndex((student) => student._id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Estudiante no encontrado" });
  }

  memoryStore.students[index] = { ...memoryStore.students[index], names, lastNames, email, year, section, studentCode };
  return res.json(memoryStore.students[index]);
}

export async function deleteStudent(req, res) {
  const { id } = req.params;

  if (databaseState.isConnected) {
    await Student.findByIdAndDelete(id);
    return res.json({ message: "Estudiante eliminado" });
  }

  memoryStore.students = memoryStore.students.filter((student) => student._id !== id);
  return res.json({ message: "Estudiante eliminado" });
}
