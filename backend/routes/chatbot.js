import express from 'express';
import { handleChatbotRequest } from '../controllers/chatbotController.js';

const router = express.Router();

// Route to handle chatbot prompts
router.post('/prompt', handleChatbotRequest);

export default router;