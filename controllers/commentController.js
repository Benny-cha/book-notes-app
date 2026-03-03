// controllers/commentController.js

import {
  getAllComments,
  createComment,
} from '../models/commentModel.js';

// ================================
// GET ALL COMMENTS
// ================================
export const getComments = async (req, res) => {
  try {
    const comments = await getAllComments();
    res.render('comments', { comments });
  } catch (err) {
    console.error(err);
    res.render('error', { message: err.message });
  }
};

// ================================
// ADD COMMENT
// ================================
export const addComment = async (req, res) => {
  const { name, message } = req.body;
  try {
    await createComment(name, message);
    res.redirect('/comments');
  } catch (err) {
    console.error(err);
    res.render('error', { message: err.message });
  }
};

export const addCommentApi = async (req, res) => {
  const { name, message } = req.body;
  try {
    const comment = await createComment(name, message);
    res.json(comment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};