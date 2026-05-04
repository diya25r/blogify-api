const Post = require('../models/post.model');

// Get all posts
const getAllPosts = () => {
  return Post.find({}).populate('author', 'name');
};

// Get one post by ID
const getPostById = (id) => {
  return Post.findById(id).populate('author', 'name');
};

// Create new post
const createPost = (data) => {
  return Post.create(data);
};

// Update post
const updatePost = (id, data) => {
  return Post.findByIdAndUpdate(id, data, { new: true });
};

// Delete post
const deletePost = (id) => {
  return Post.findByIdAndDelete(id);
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};