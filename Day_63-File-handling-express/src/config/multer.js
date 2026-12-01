const multer = require("multer");
// disk storage for local
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "upload/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now + file.originalname);
  },
});

// memory storage
// const storage = multer.memoryStorage();  <-- buffer

const upload = multer({ storage });
module.exports = upload;
