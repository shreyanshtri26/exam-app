import { Request, Response } from 'express';
import Question from '../models/Question';
import { IAnswer } from '../types';

export const getQuestions = async (req: Request, res: Response) => {
  try {
    const questions = await Question.find().limit(5).lean();
    // Randomize questions
    const shuffled = questions.sort(() => 0.5 - Math.random());
    res.json(shuffled);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const submitExam = async (req: Request, res: Response) => {
  const { answers }: { answers: IAnswer[] } = req.body;
  try {
    const questions = await Question.find({ _id: { $in: answers.map(a => a.questionId) } }).lean();
    let score = 0;

    answers.forEach(answer => {
      const question = questions.find(q => q._id.toString() === answer.questionId);
      if (question && question.correctOption === answer.selectedOption) {
        score += 1;
      }
    });

    res.json({ score, total: questions.length });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Seed 25 sample questions (for testing)
export const seedQuestions = async () => {
  const sampleQuestions = [
    {
      text: 'What is the capital city of Japan?',
      options: ['Tokyo', 'Kyoto', 'Osaka', 'Hiroshima'],
      correctOption: 0,
    },
    {
      text: 'What is 5 × 7?',
      options: ['30', '35', '40', '45'],
      correctOption: 1,
    },
    {
      text: 'Which element has the chemical symbol O?',
      options: ['Gold', 'Oxygen', 'Osmium', 'Oganesson'],
      correctOption: 1,
    },
    {
      text: 'Who wrote the play "Romeo and Juliet"?',
      options: ['William Shakespeare', 'Christopher Marlowe', 'John Milton', 'Geoffrey Chaucer'],
      correctOption: 0,
    },
    {
      text: 'What is the largest planet in our solar system?',
      options: ['Earth Jupiter', 'Saturn', 'Neptune'],
      correctOption: 0,
    },
    {
      text: 'In which year did World War II end?',
      options: ['1943', '1944', '1945', '1946'],
      correctOption: 2,
    },
    {
      text: 'What is the square root of 64?',
      options: ['6', '7', '8', '9'],
      correctOption: 2,
    },
    {
      text: 'Which gas is most abundant in Earth’s atmosphere?',
      options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Helium'],
      correctOption: 2,
    },
    {
      text: 'Who painted the Mona Lisa?',
      options: ['Vincent van Gogh', 'Leonardo da Vinci', 'Pablo Picasso', 'Michelangelo'],
      correctOption: 1,
    },
    {
      text: 'What is the chemical formula for water?',
      options: ['H2O', 'CO2', 'NaCl', 'O2'],
      correctOption: 0,
    },
    {
      text: 'Which country is known as the Land of the Rising Sun?',
      options: ['China', 'Japan', 'South Korea', 'Thailand'],
      correctOption: 1,
    },
    {
      text: 'What is 12 ÷ 3?',
      options: ['3', '4', '5', '6'],
      correctOption: 1,
    },
    {
      text: 'Which planet is closest to the Sun?',
      options: ['Venus', 'Earth', 'Mercury', 'Mars'],
      correctOption: 2,
    },
    {
      text: 'Who was the first person to walk on the moon?',
      options: ['Buzz Aldrin', 'Yuri Gagarin', 'Neil Armstrong', 'Alan Shepard'],
      correctOption: 2,
    },
    {
      text: 'What is the longest river in the world?',
      options: ['Amazon', 'Nile', 'Yangtze', 'Mississippi'],
      correctOption: 1,
    },
    {
      text: 'What is the value of π (pi) to two decimal places?',
      options: ['3.12', '3.14', '3.16', '3.18'],
      correctOption: 1,
    },
    {
      text: 'Which organ in the human body is responsible for pumping blood?',
      options: ['Brain', 'Liver', 'Heart', 'Lungs'],
      correctOption: 2,
    },
    {
      text: 'In which continent is Brazil located?',
      options: ['Africa', 'Asia', 'South America', 'Australia'],
      correctOption: 2,
    },
    {
      text: 'What is the primary source of energy for Earth’s climate system?',
      options: ['Moon', 'Sun', 'Earth’s core', 'Wind'],
      correctOption: 1,
    },
    {
      text: 'Who discovered penicillin?',
      options: ['Alexander Fleming', 'Marie Curie', 'Louis Pasteur', 'Gregor Mendel'],
      correctOption: 0,
    },
    {
      text: 'What is 9 + 7?',
      options: ['15', '16', '17', '18'],
      correctOption: 1,
    },
    {
      text: 'Which gas is used in balloons to make them float?',
      options: ['Oxygen', 'Hydrogen', 'Helium', 'Nitrogen'],
      correctOption: 2,
    },
    {
      text: 'What is the capital of Australia?',
      options: ['Sydney', 'Melbourne', 'Canberra', 'Perth'],
      correctOption: 2,
    },
    {
      text: 'Which scientist proposed the theory of relativity?',
      options: ['Isaac Newton', 'Albert Einstein', 'Galileo Galilei', 'Stephen Hawking'],
      correctOption: 1,
    },
    {
      text: 'What is the smallest prime number?',
      options: ['1', '2', '3', '5'],
      correctOption: 1,
    },
  ];

  try {
    await Question.deleteMany({});
    await Question.insertMany(sampleQuestions);
    console.log('25 sample questions seeded');
  } catch (error) {
    console.error('Error seeding questions:', error);
  }
};