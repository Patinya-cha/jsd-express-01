import express from "express";
import {
  createNote,
  deleteNote,
  editNote,
  getNotes,
} from "./controllers/notesController.js";

const router = express.Router();

router.get("/", (req, res, next) => {
  try {
    res
      .status(200)
      .send(
        "Hello, this is an Express API sever for a Notes App build with React!"
      );
  } catch (err) {
    next(err);
  }
});

//Route to handle POST requests to create a new post
router.post("/notes", createNote);

// Route to handle GET requests to read posts
router.get("/notes", getNotes);

router.delete("/notes/:id", deleteNote);

router.put("/notes/:id", editNote);

export default router;
