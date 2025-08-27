import { Note } from "../../../models/Note.js";

//createNotes
export const createNote = async (req, res, next) => {
  const { name, lastname, position } = req.body;
  if (!name || !lastname) {
    const error = new Error("Name, and lastname are required!");
    error.status = 400;
    return next(error);
  }

  try {
    const note = await Note.create({ name, lastname, position });
    res.status(201).json({
      error: false,
      note,
      message: "Created note successfully!",
    });
  } catch (err) {
    next(err);
  }
};

//getNotes
export const getNotes = async (req, res, next) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.status(200).json({
      error: false,
      notes: notes, //horthand=> notes,
      message: "All notes retrieved successfully!",
    });
  } catch (err) {
    next(err);
  }
};

//editNote
export const editNote = async (req, res, next) => {
  const noteId = req.params.id;

  const { name, lastname, position } = req.body; //แกะของ

  try {
    const note = await Note.findOne({ _id: noteId });
    //validation
    if (!note) {
      const error = new Error("Note not found!");
      error.status(404);
      return next(error);
    }

    if (name) note.name = name;
    if (lastname) note.lastname = lastname;
    if (position) note.position = position;

    await note.save();

    res.status(201).json({
      error: false,
      note,
      message: "Note updated successfully!",
    });
  } catch (err) {
    next(err);
  }
};

//deleteNote
export const deleteNote = async (req, res, next) => {
  const noteId = req.params.id;
  try {
    const note = await Note.findOne({ _id: noteId });
    //No note
    if (!note) {
      const error = new Error("Note not found!");
      error.status(404);
      return next(error);
    }
    //OK note
    await Note.deleteOne({ _id: noteId });
    res.status(200).json({
      error: false,
      message: "Note deleted successfully!",
    });
  } catch (err) {
    next(err);
  }
};
