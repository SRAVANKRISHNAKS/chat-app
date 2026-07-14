import express from 'express';
import { getProfile, getUsers, loginUser, registerUser } from '../controllers/AuthController.js';
import { protect } from '../middlewares/AuthMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);

router.post('/login', loginUser);

router.get('/profile', protect, getProfile);

router.get('/users', protect, getUsers);

export default router;