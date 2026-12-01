const express = require("express");
const app = express();
const fileRoute = require("./routes/file.routee");

app.use(express.json());

app.get("/", (req, res) => {
  res.send("hii");
});

app.use("/file", fileRoute);

module.exports = app;
