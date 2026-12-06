import { Router } from "express";
import userModel from "../models/user.model.js";
import {
  generateToken,
  verifyAccessToken,
  verifyRefreshToken,
} from "../utils/auth.js";
import bcrypt from "bcrypt";
const router = Router();

// @POST - api/auth/register
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const isExistUser = await userModel.findOne({ email });

  if (isExistUser) {
    return res.status(400).json({
      message: "user already exist",
      error: [
        {
          path: "email",
          message: "user already exist",
        },
      ],
    });
  }

  const user = await userModel.create({
    name,
    email,
    password: await bcrypt.hash(password, 12),
  });

  const { accessToken, refreshToken } = generateToken({ userID: user._id });

  user.refreshToken = refreshToken;
  await user.save();

  res.cookie("refreshToken", refreshToken, { httponly: true });

  res.status(200).json({
    message: "user register successfully",
    data: {
      user: {
        name: user.name,
        email: user.email,
      },
    },
    accessToken,
  });
});

// @GET - api/auth/me
router.get("/me", async (req, res) => {
  const accessToken = req.headers.authorization?.split(" ")[1];

  if (!accessToken) {
    return res.status(401).json({
      message: "Unauthorized ,Access token not found",
    });
  }
  try {
    const decode = verifyAccessToken(accessToken);
    const user = await userModel.findById(decode.id);
    res.status(200).json({
      message: "user fetch successfully",
      data: {
        user: {
          name: user.name,
          email: user.email,
        },
      },
    });
  } catch (error) {
    return res.status(400).json({
      message: "unauthorized, Invalid access token",
    });
  }
});

// @POST - api/auth/refresh
router.post("/refresh", async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return res.status(400).json({
      message: "Unauthorized, refresh token not found",
    });
  }

  try {
    const decode = await verifyRefreshToken(refreshToken);
    const user = await userModel.findById(decode.id);

    if (refreshToken !== user.refreshToken) {
      user.refreshToken = null;
      await user.save();

      return res.status(400).json({
        message: "Unauthorized refresh token mismatch",
      });
    }

    const { accessToken, refreshToken: newRefreshToken } = generateToken({
      userID: user._id,
    });

    res.cookie("refreshToken", newRefreshToken, { httpOnly: true });

    user.refreshToken = newRefreshToken;
    await user.save();

    res.status(200).json({
      message: "Token refresh successfully",
      accessToken,
    });
  } catch (error) {
    return res.status(401).json({
      message: "Unauthorized, Invalid or expire refresh token",
    });
  }
});

export default router;
