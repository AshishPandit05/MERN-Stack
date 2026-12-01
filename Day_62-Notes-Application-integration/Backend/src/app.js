const express = require("express");
const connectDB = require("./config/db");
const noteRoute = require("./routes/notes.routee");
const cors = require("cors");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

connectDB();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("done");
});

app.use("/notes", noteRoute);

module.exports = app;
