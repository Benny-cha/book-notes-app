// controllers/adminController.js

import axios from 'axios';
import {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote as removeNote,
} from '../models/noteModel.js';

import {
  getAllComments,
  deleteComment as removeComment,
} from '../models/commentModel.js';

const ADMIN_PASSWORD = 'mypassword321';

// GET LOGIN PAGE

export const getAdminLogin = (req, res) => {
  console.log('Login page hit');          
  console.log('Session:', req.session);   
  if (req.session.isAdmin) return res.redirect('/admin');
  res.render('admin/login', { error: null });
};

// POST LOGIN

export const postAdminLogin = (req, res) => {
  const { password } = req.body;
  if (password === process.env.ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    req.session.save((err) => {
      if (err) {
        console.error('Session save error:', err);
        return res.render('admin/login', { error: 'Session error. Try again.' });
      }
      res.redirect('/admin');
    });
  } else {
    res.render('admin/login', { error: 'Wrong password. Try again.' });
  }
};

// ================================
// LOGOUT
// ================================
export const adminLogout = (req, res) => {
  req.session.destroy();
  res.redirect('/notes');
};

// ================================
// GET ADMIN DASHBOARD
// ================================
export const getAdminDashboard = async (req, res) => {
  try {
    const notes    = await getAllNotes();
    const comments = await getAllComments();
    res.render('admin/dashboard', { notes, comments, searchResults: [] });
  } catch (err) {
    console.error(err);
    res.render('error', { message: err.message });
  }
};

// ================================
// SEARCH BOOKS
// ================================
export const searchBooks = async (req, res) => {
  const { query } = req.body;
  try {
    const response = await axios.get(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=12`
    );

    const searchResults = response.data.docs.map((book) => ({
      bookId:   book.key.replace('/works/', ''),
      title:    book.title,
      author:   book.author_name ? book.author_name[0] : 'Unknown',
      coverUrl: book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : '/images/placeholder.png',
    }));

    const notes    = await getAllNotes();
    const comments = await getAllComments();
    res.render('admin/dashboard', { notes, comments, searchResults });
  } catch (err) {
    console.error(err);
    res.render('error', { message: err.message });
  }
};

// ================================
// GET ADD NOTE PAGE
// ================================
export const getAddNotePage = async (req, res) => {
  const { bookId } = req.params;
  try {
    const response = await axios.get(
      `https://openlibrary.org/works/${bookId}.json`
    );

    // Get author
    let author = 'Unknown';
    if (response.data.authors && response.data.authors.length > 0) {
      const authorKey     = response.data.authors[0].author.key;
      const authorResponse = await axios.get(
        `https://openlibrary.org${authorKey}.json`
      );
      author = authorResponse.data.name || 'Unknown';
    }

    const book = {
      bookId,
      title:    response.data.title,
      author,
      coverUrl: response.data.covers
        ? `https://covers.openlibrary.org/b/id/${response.data.covers[0]}-M.jpg`
        : '/images/placeholder.png',
    };

    res.render('admin/addNote', { book, error: null });
  } catch (err) {
    console.error(err);
    res.render('error', { message: err.message });
  }
};

// ================================
// ADD NOTE
// ================================
export const addNote = async (req, res) => {
  const { bookId } = req.params;
  const {
    book_title,
    author,
    cover_url,
    note_title,
    note,
    rating,
    recommend,
    date_added,
  } = req.body;
  try {
    await createNote(
      bookId,
      book_title,
      author,
      cover_url,
      note_title,
      note,
      rating,
      recommend,
      date_added
    );
    res.redirect('/admin');
  } catch (err) {
    console.error(err);
    res.render('error', { message: err.message });
  }
};


// ================================
// GET EDIT NOTE PAGE
// ================================
export const getEditNotePage = async (req, res) => {
  const { bookId, noteId } = req.params;
  try {
    const note = await getNoteById(noteId);
    const response = await axios.get(
      `https://openlibrary.org/works/${bookId}.json`
    );

    const book = {
      bookId,
      title:    response.data.title,
      coverUrl: response.data.covers
        ? `https://covers.openlibrary.org/b/id/${response.data.covers[0]}-M.jpg`
        : '/images/placeholder.png',
    };

    res.render('admin/editNote', { book, note, error: null });
  } catch (err) {
    console.error(err);
    res.render('error', { message: err.message });
  }
};

// ================================
// EDIT NOTE
// ================================
export const editNote = async (req, res) => {
  const { noteId } = req.params;
  const {
    note_title,
    note,
    author,
    rating,
    recommend,
    date_added,
  } = req.body;
  try {
    await updateNote(noteId, note_title, note, author, rating, recommend, date_added);
    res.redirect('/admin');
  } catch (err) {
    console.error(err);
    res.render('error', { message: err.message });
  }
};


// ================================
// DELETE NOTE
// ================================
export const deleteNote = async (req, res) => {
  const { noteId } = req.params;
  try {
    await removeNote(noteId);
    res.redirect('/admin');
  } catch (err) {
    console.error(err);
    res.render('error', { message: err.message });
  }
};

// ================================
// DELETE COMMENT
// ================================
export const deleteComment = async (req, res) => {
  const { commentId } = req.params;
  try {
    await removeComment(commentId);
    res.redirect('/admin');
  } catch (err) {
    console.error(err);
    res.render('error', { message: err.message });
  }
};