import express from 'express';
import { createConversation, getUserConversations } from '../controllers/conversationController.js';

const router = express.Router();

router.post('/', createConversation);
router.get('/user/:userId', getUserConversations);

export default router;