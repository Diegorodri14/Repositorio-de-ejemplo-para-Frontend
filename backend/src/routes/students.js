import express from "express";

import {
  createStudent,
  deleteStudent,
  getStudents,
  updateStudent,
} from "../controllers/studentController.js";

const router = express.Router();

router.route("/").get(getStudents).post(createStudent);
router.route("/:id").put(updateStudent).delete(deleteStudent);

export default router;
