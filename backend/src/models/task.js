import { Schema, model } from "mongoose";

const taskSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    dueDate: { type: String, required: true },
    status: { type: String, default: "Activo" },
    priority: { type: String, default: "Media" },
    fileName: { type: String, default: "documento.pdf" },
    fileType: { type: String, default: "" },
    fileSize: { type: Number, default: 0 },
    fileData: { type: String, default: "" },
  },
  { timestamps: true }
);

export default model("Task", taskSchema);
