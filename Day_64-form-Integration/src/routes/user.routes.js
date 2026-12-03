const express = require("express");
const create = require("../controller/create.controller");
const router = express.Router();

router.post("/", create);

module.exports = router;
