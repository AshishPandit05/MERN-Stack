const noteModel = require("../models/notes.model");

const createNoteController = async (req, res) => {
  try {
    let { title, description } = req.body;
    let newNote = await noteModel.create({
      title,
      description,
    });
    return res.status(201).json({
      message: "note create successfully",
      data: newNote,
    });
  } catch (error) {
    console.log("error on post", error);
  }
};

const getAllNotesController = async (req, res) => {
  try {
    const allNotes = await noteModel.find();
    res.status(200);
  } catch (error) {
    console.log("error", error);
  }
};

const singleNoteController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let note = await noteModel.findById(noteId);
    res.status(200).json({
      message: "note fetch successfully",
      data: note,
    });
  } catch (error) {
    console.log(error);
  }
};

const updateNotesController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let body = req.body;

    let updatedNote = await noteModel.findByIdAndUpdate(noteId, body, {
      new: true,
    });

    return res.status(200).json({
      message: "Note updated successfully",
      data: updatedNote,
    });
  } catch (error) {}
};

const deleteNotesController = async (req, res) => {
  try {
    let noteId = req.body.id;
    await noteModel.findByIdAndDelete(noteId);
    return res.status(200).json({
      message: "note delete successfully",
    });
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  createNoteController,
  getAllNotesController,
  singleNoteController,
  updateNotesController,
  deleteNotesController,
};
