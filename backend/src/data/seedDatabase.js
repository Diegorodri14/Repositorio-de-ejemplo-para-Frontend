import { memoryStore } from "./memoryStore.js";
import Student from "../models/student.js";
import Task from "../models/task.js";
import User from "../models/user.js";

function removeMemoryId(record) {
  const { _id, ...data } = record;
  return data;
}

export async function seedDatabase() {
  const [usersCount, studentsCount, tasksCount] = await Promise.all([
    User.countDocuments(),
    Student.countDocuments(),
    Task.countDocuments(),
  ]);

  if (usersCount === 0) {
    await User.insertMany(memoryStore.users.map(removeMemoryId));
  }

  if (studentsCount === 0) {
    await Student.insertMany(memoryStore.students.map(removeMemoryId));
  }

  if (tasksCount === 0) {
    await Task.insertMany(memoryStore.tasks.map(removeMemoryId));
  }
}
