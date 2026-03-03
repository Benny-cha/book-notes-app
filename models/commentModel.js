// models/commentModel.js

import db from '../config/db.js';

// Get all comments
export const getAllComments = async () => {
  const result = await db.query(
    'SELECT * FROM comments ORDER BY created_at DESC'
  );
  return result.rows;
};
  
// Get single comment by ID
export const getCommentById = async (commentId) => {
  const result = await db.query(
    'SELECT * FROM comments WHERE id = $1',
    [commentId]
  );
  return result.rows[0];
};

// Create comment — now uses name instead of email
export const createComment = async (name, message) => {
  const result = await db.query(
    `INSERT INTO comments 
      (name, message) 
     VALUES 
      ($1, $2) 
     RETURNING *`,
    [name, message]
  );
  return result.rows[0];
};

// Delete comment
export const deleteComment = async (commentId) => {
  await db.query(
    'DELETE FROM comments WHERE id = $1',
    [commentId]
  );
};