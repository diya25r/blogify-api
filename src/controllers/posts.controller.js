const postService = require('../services/posts.service');

// GET all posts
const getAllPosts = async (req, res, next) => {
  try {
    const posts = await postService.getAllPosts();

    res.status(200).json({
      status: 'success',
      data: posts
    });
  } catch (err) {
    next(err);
  }
};

// GET one post
const getPostById = async (req, res, next) => {
  try {
    const post = await postService.getPostById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.status(200).json({
      status: 'success',
      data: post
    });
  } catch (err) {
    next(err);
  }
};

// CREATE post
const createPost = async (req, res, next) => {
  try {
    const newPost = await postService.createPost(req.body);

    res.status(201).json({
      status: 'success',
      data: newPost
    });
  } catch (err) {
    next(err);
  }
};

// UPDATE post
const updatePost = async (req, res, next) => {
  try {
    const updated = await postService.updatePost(req.params.id, req.body);

    if (!updated) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.status(200).json({
      status: 'success',
      data: updated
    });
  } catch (err) {
    next(err);
  }
};

// DELETE post
const deletePost = async (req, res, next) => {
  try {
    const deleted = await postService.deletePost(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.status(204).json();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};