import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import useTimer from '../hooks/useTimer';
import type { IQuestion, IAnswer } from '../types';
import Button from './ui/Button';

const Exam = () => {
  const [questions, setQuestions] = useState<IQuestion[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<IAnswer[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const { formatTime } = useTimer(30 * 60, () => handleSubmit());

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const { data } = await api.get('/api/exam/questions');
        setQuestions(data);
      } catch (err) {
        navigate('/login');
      }
    };
    fetchQuestions();
  }, [navigate]);

  const handleAnswer = (option: number) => {
    const newAnswers = [
      ...answers.filter(a => a.questionId !== questions[currentQuestion]._id),
      { questionId: questions[currentQuestion]._id, selectedOption: option },
    ];
    setAnswers(newAnswers);
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    
    try {
      const { data } = await api.post('/api/exam/submit', { answers });
      navigate('/result', { state: data });
    } catch (err) {
      console.error('Submission error:', err);
    }
  };

  const currentAnswer = answers.find(a => a.questionId === questions[currentQuestion]?._id);

  if (!questions.length) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600">Loading questions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-secondary">
              Question {currentQuestion + 1} of {questions.length}
            </h2>
            <div className="bg-primary text-white px-4 py-2 rounded-lg font-medium">
              Time Left: {formatTime()}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              {questions[currentQuestion].text}
            </h3>
            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, index) => (
                <div 
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    currentAnswer?.selectedOption === index 
                      ? 'border-primary bg-primary/10' 
                      : 'border-gray-200 hover:border-primary/50'
                  }`}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between">
            <Button
              onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
              disabled={currentQuestion === 0}
              variant="secondary"
              size="md"
              className="px-6"
            >
              Previous
            </Button>
            
            {currentQuestion === questions.length - 1 ? (
              <Button
                onClick={handleSubmit}
                variant="primary"
                size="md"
                disabled={isSubmitting || !currentAnswer}
                className="px-8"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Exam'}
              </Button>
            ) : (
              <Button
                onClick={() => setCurrentQuestion(prev => Math.min(questions.length - 1, prev + 1))}
                variant="primary"
                size="md"
                className="px-6"
              >
                Next
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exam;