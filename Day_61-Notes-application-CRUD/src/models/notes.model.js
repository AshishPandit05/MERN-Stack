const mongose = require("mongoose");

const noteSchema = new mongose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true, minlength: 20 },
});

const noteModel = mongose.model("note", noteSchema);
module.exports = noteModel;
