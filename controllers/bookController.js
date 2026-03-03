// controllers/bookController.js

import axios from 'axios';
import {
  getAllNotes,
  getNotesByBookId,
} from '../models/noteModel.js';

// ================================
// GET ALL NOTES PAGE — new home
// ================================
export const getAllNotesPage = async (req, res) => {
  try {
    const notes = await getAllNotes();
    res.render('notes', { notes });
  } catch (err) {
    console.error(err);
    res.render('error', { message: err.message });
  }
};

// ================================
// GET SINGLE BOOK DETAIL + NOTES
// ================================
export const getBookDetail = async (req, res) => {
  const { bookId } = req.params;
  try {
    const response = await axios.get(
      `https://openlibrary.org/works/${bookId}.json`
    );

    // Get 3 line summary
    let summary = 'No summary available.';
    if (response.data.description) {
      const full = typeof response.data.description === 'string'
        ? response.data.description
        : response.data.description.value;
      summary = full.split(' ').slice(0, 40).join(' ') + '...';
    }

    const book = {
      bookId,
      title:    response.data.title,
      coverUrl: response.data.covers
        ? `https://covers.openlibrary.org/b/id/${response.data.covers[0]}-M.jpg`
        : '/images/placeholder.png',
      summary,
    };

    const notes = await getNotesByBookId(bookId);
    res.render('book', { book, notes });
  } catch (err) {
    console.error(err);
    res.render('error', { message: err.message });
  }
};