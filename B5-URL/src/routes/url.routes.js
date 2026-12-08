import express, { Router } from "express";
import urlModel from "../model/url.model.js";
import generateCode from "../utils/generateCode.js";

const routes = express.Router();

// POST - /api/url

routes.post("/", async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(401).json({ error: " Please enter a URL" });
  }
  if (
    url.startsWith("http://") == false &&
    url.startsWith("https://") == false
  ) {
    return res.status(400).json({
      error: "Please enter a valid URL string with http:// or https://",
    });
  }
  if (url.length > 2048) {
    return res.status(400).json({ error: "URL is too long" });
  }

  const code = generateCode();

  const newUrl = await urlModel.create({
    orginalUrl: url,
    shortCode: code,
  });

  return res.status(201).json({
    message: "URL shorted successfully",
    data: {
      orginalUrl: newUrl.orginalUrl,
      shortCode: newUrl.shortCode,
    },
  });
});

// GET - /api/url
routes.get("/", async (req, res) => {
  const urls = await urlModel.find();

  return res.status(200).json({
    message: "URL fetch successfully",
    data: {
      urls,
    },
  });
});

// DELETE - /api/url/id
routes.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const url = await urlModel.findById(id);

  if (!url) {
    return res.status(400).json({
      message: "URL not found",
    });
  }

  await urlModel.findByIdAndDelete(id);

  return res.status(200).json({
    message: "URL delete successfully",
  });
});

export default routes;
