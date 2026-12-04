import express from "express";
const app = express();
import jwt from "jsonwebtoken";

app.use(express.json());

app.get("/api", (req, res) => {
  res.status(200).json({
    message: "heloo",
  });
});

app.post("/api/register", (req, res) => {
  const { name, email, password } = req.body;

  // save to DB

  const token = jwt.sign(
    {
      name,
      email,
    },
    "eec874f90fc843383804ef3dd460ee235241c58aef3aca7ebdaed226a4f2b88a",
  );
});

export default app;
