import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db';
import authRoutes from './routes/authRoutes';
import examRoutes from './routes/examRoutes';
import { seedQuestions } from './controllers/examController';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/exam', examRoutes);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  seedQuestions();
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});