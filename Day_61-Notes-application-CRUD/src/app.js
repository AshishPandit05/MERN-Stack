const express = require("express");
const connectDB = require("./config/db");
const app = express();
const noteRoute = require("./routes/notes.routee");

connectDB();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("done");
});

app.use("/notes", noteRoute);

module.exports = app;
