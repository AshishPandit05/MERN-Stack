import express from "express";
import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { authenticate } from "../middleware/auth.middleware.js";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
dotenv.config();

const app = express();

app.use(express.json());

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body;

  const user = await userModel.create({
    email,
    name,
    //password, <--- without bcrypt
    password: await bcrypt.hash(password, 10), // with bcrypt
  });

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
  );

  res.status(201).json({
    message: "user create successfully",
    data: {
      user: {
        email,
        name,
        id: user._id,
      },
      token,
    },
  });
});

app.get("/api/auth/me", authenticate, async (req, res) => {
  //---------------------without authenticate
  // const authHeader = req.headers.authorization;
  // console.log("authHeader ", authHeader);
  // const data = jwt.decode(authHeader);
  // console.log("data ", data);
  // const user = await userModel.findById(data.id);
  // console.log("user ", user);
  //---------------------------------------

  console.log(res.user);
  res.status(200).json({
    data: {
      user: req.user,
    },
  });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({
    email,
  });

  const isValidPassword = bcrypt.compare(password, user.password);

  if (!isValidPassword) {
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
  );

  res.status(200).json({
    message: "Login successfully",
    data: {
      user: {
        email: user.email,
        name: user.name,
      },
    },
    token,
  });
});
export default app;
