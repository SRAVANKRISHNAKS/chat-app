import express from 'express';
import protect from '../middlewares/AuthMiddleware.js'
import { getMessages, sendMessage } from '../controllers/MessageController.js';

const router = express.Router();

router.post('/', protect, sendMessage);

router.get('/:userId', protect, getMessages);

export default router;