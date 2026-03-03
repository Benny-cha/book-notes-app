import express from 'express';
import {
  getComments,
  addComment,
  addCommentApi,
} from '../controllers/commentController.js';

const router = express.Router();

router.get('/',    getComments);
router.post('/',   addComment);
router.post('/api', addCommentApi);  // 👈 new API endpoint for React

export default router;