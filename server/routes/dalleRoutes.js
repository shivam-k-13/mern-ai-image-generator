/* eslint-disable linebreak-style */
import express from 'express';
import * as dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({ message: "Hello from HF Router!" });
});

// NEW 100% working model
const HF_URL =
  "https://router.huggingface.co/hf-inference/models/stabilityai/stable-diffusion-xl-base-1.0";

router.post("/", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const response = await fetch(HF_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.HF_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {},
        options: { wait_for_model: true },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.log(
        "HF API ERROR:",
        response.status,
        errorText.substring(0, 200)
      );
      return res.status(500).json({
        error: "HF generation failed",
        details: errorText,
      });
    }

    // HF returns raw image
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Img = buffer.toString("base64");

    return res.status(200).json({
      photo: `data:image/png;base64,${base64Img}`,
    });
  } catch (err) {
    console.error("SERVER ERROR:", err);
    return res.status(500).json({
      error: "Server crashed",
      details: err.message,
    });
  }
});

export default router;
