import express from "express";
import {
  getAllPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
} from "../controllers/postsController.js";
const router = express.Router();

// get all posts
router.get("/", getAllPosts);

// get a singel post
router.get("/:id", getPost);

// create a post
router.post("/", createPost);

// update a post
router.put("/:id", updatePost);

// delete a post
router.delete("/:id", deletePost);

export default router;
