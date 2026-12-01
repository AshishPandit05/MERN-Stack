const express = require("express");
const {
  createNoteController,
  getAllNotesController,
  singleNoteController,
  updateNotesController,
  deleteNotesController,
} = require("../controller/note.conteroller");

const router = express.Router();

// CREATE
router.post("/create", createNoteController);

// READ
router.get("/allNotes", getAllNotesController);

// READ ONE
router.get("/:id", singleNoteController);

// UPDATE
router.put("/:id", updateNotesController);

// DELETE
router.delete("/:id", deleteNotesController);
module.exports = router;
