import express from 'express';
import * as dotenv from 'dotenv';

import Post from '../mongodb/models/post.js';

dotenv.config();

const router = express.Router();

// GET all posts
router.route('/').get(async (req, res) => {
  try {
    const posts = await Post.find({});
    res.status(200).json({ success: true, data: posts });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: 'Fetching posts failed, please try again' });
  }
});

// CREATE a post (no Cloudinary)
router.route('/').post(async (req, res) => {
  try {
    const { name, prompt, photo } = req.body;

    if (!name || !prompt || !photo) {
      return res
        .status(400)
        .json({ success: false, message: 'Name, prompt and photo are required' });
    }

    const newPost = await Post.create({
      name,
      prompt,
      photo, // this is your base64 or URL string
    });

    res.status(201).json({ success: true, data: newPost });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: 'Unable to create a post, please try again' });
  }
});

export default router;
