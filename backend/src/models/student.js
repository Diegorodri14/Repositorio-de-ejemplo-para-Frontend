import { Schema, model } from "mongoose";

const studentSchema = new Schema(
  {
    names: { type: String, required: true, trim: true },
    lastNames: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    year: { type: String, required: true },
    section: { type: String, required: true },
    studentCode: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default model("Student", studentSchema);
