// routes/adminRoutes.js

import express from 'express';
import {
  getAdminLogin,
  postAdminLogin,
  getAdminDashboard,
  searchBooks,
  getAddNotePage,
  addNote,
  getEditNotePage,
  editNote,
  deleteNote,
  deleteComment,
  adminLogout,
} from '../controllers/adminController.js';

const router = express.Router();

// ================================
// MIDDLEWARE — protect admin routes
// ================================
const isAdmin = (req, res, next) => {
  if (req.session.isAdmin) {
    next();
  } else {
    res.redirect('/admin/login');
  }
};

// ================================
// AUTH ROUTES — no protection
// ================================
router.get('/login',  getAdminLogin);
router.post('/login', postAdminLogin);
router.get('/logout', adminLogout);

// ================================
// ADMIN ROUTES — protected
// ================================
router.get('/',                                    isAdmin, getAdminDashboard);
router.post('/search',                             isAdmin, searchBooks);
router.get('/book/:bookId/notes/add',              isAdmin, getAddNotePage);
router.post('/book/:bookId/notes/add',             isAdmin, addNote);
router.get('/book/:bookId/notes/:noteId/edit',     isAdmin, getEditNotePage);
router.post('/book/:bookId/notes/:noteId/edit',    isAdmin, editNote);
router.post('/book/:bookId/notes/:noteId/delete',  isAdmin, deleteNote);
router.post('/comments/:commentId/delete',         isAdmin, deleteComment);

export default router;