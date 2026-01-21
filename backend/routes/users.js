import express from 'express';
import { verifyRole, verifyToken } from '../middleware/authMiddleware.js';
import { deleteUser, getProfile, getUsers } from "../controllers/userController.js";

const router = express.Router();

// Admin: Get all users (paginated)
router.get('/', verifyToken, verifyRole("admin"), getUsers);

// Admin: Delete a user by ID
router.delete('/:id', verifyToken, verifyRole("admin"), deleteUser);

// Logged-in user: Get own profile
router.get('/me', verifyToken, getProfile);

export default router;
