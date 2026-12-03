const express = require("express");
const app = express();
const create = require("./routes/user.routes");
app.use(express.json());

app.use("/user", create);

module.exports = app;
