import { Schema, model } from "mongoose";

const NoteSchema = new Schema(
  {
    name: { type: String, require: true },
    lastname: { type: String, require: true },
    position: { type: String, require: true },
  },
  { timestamps: true }
);

export const Note = model("Note", NoteSchema);
