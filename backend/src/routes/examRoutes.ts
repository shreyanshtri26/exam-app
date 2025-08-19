import { Router } from 'express';
import { getQuestions, submitExam } from '../controllers/examController';
import authMiddleware from '../middleware/authMiddleware';

const router = Router();

router.get('/questions', authMiddleware, getQuestions);
router.post('/submit', authMiddleware, submitExam);

export default router;