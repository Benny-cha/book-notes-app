// models/noteModel.js

import db from '../config/db.js';

// Get all notes
export const getAllNotes = async () => {
  const result = await db.query(
    'SELECT * FROM notes ORDER BY date_added DESC'
  );
  return result.rows;
};

// Get notes by book ID
export const getNotesByBookId = async (bookId) => {
  const result = await db.query(
    'SELECT * FROM notes WHERE book_id = $1 ORDER BY date_added DESC',
    [bookId]
  );
  return result.rows;
};

// Get single note by ID
export const getNoteById = async (noteId) => {
  const result = await db.query(
    'SELECT * FROM notes WHERE id = $1',
    [noteId]
  );
  return result.rows[0];
};

// Create note
export const createNote = async (
  bookId,
  bookTitle,
  author,
  coverUrl,
  noteTitle,
  note,
  rating,
  recommend,
  dateAdded
) => {
  const result = await db.query(
    `INSERT INTO notes 
      (book_id, book_title, author, cover_url, note_title, note, rating, recommend, date_added) 
     VALUES 
      ($1, $2, $3, $4, $5, $6, $7, $8, $9) 
     RETURNING *`,
    [bookId, bookTitle, author, coverUrl, noteTitle, note, rating, recommend, dateAdded]
  );
  return result.rows[0];
};

// Update note
export const updateNote = async (
  noteId,
  noteTitle,
  note,
  author,
  rating,
  recommend,
  dateAdded
) => {
  const result = await db.query(
    `UPDATE notes 
     SET note_title = $1, note = $2, author = $3, rating = $4, recommend = $5, date_added = $6
     WHERE id = $7
     RETURNING *`,
    [noteTitle, note, author, rating, recommend, dateAdded, noteId]
  );
  return result.rows[0];
};

// Delete note
export const deleteNote = async (noteId) => {
  await db.query(
    'DELETE FROM notes WHERE id = $1',
    [noteId]
  );
};