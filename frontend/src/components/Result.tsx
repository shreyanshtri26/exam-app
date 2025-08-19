import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api } from '../api';
import type { IResult } from '../types';

const Result = () => {
  const { state } = useLocation();
  const { score, total } = state as IResult;
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState('');

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await api.post('/api/auth/logout');
      localStorage.removeItem('token');
      navigate('/login');
    } catch (err) {
      setError('Failed to logout. Please try again.');
      console.error('Logout error:', err);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Exam Results</h2>
        
        <div className="bg-blue-50 p-6 rounded-lg mb-6">
          <p className="text-4xl font-bold text-center text-blue-600 mb-2">
            {score} <span className="text-gray-500">/ {total}</span>
          </p>
          <p className="text-center text-gray-600">
            {score >= total / 2 ? '🎉 Congratulations!' : 'Keep practicing!'}
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => navigate('/exam')}
            className="w-full bg-primary text-white py-3 px-4 rounded-lg font-medium hover:bg-opacity-90 transition-colors"
          >
            Retake Exam
          </button>
          
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            {isLoggingOut ? 'Logging out...' : 'Logout'}
          </button>
        </div>

        {error && (
          <p className="mt-4 text-red-500 text-center text-sm">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default Result;