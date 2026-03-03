// routes/bookRoutes.js

import express from 'express';
import {
  getAllNotesPage,
  getBookDetail,
} from '../controllers/bookController.js';

const router = express.Router();

// / and /notes both show the notes page
router.get('/', (req, res) => res.redirect('/notes'));
router.get('/notes', getAllNotesPage);

// Single book detail
router.get('/book/:bookId', getBookDetail);

export default router;