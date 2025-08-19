# Exam Application

A full-stack exam-taking application (student-side) built with React.js (TypeScript + Vite), Node.js with Express.js (TypeScript), and MongoDB. The application supports user registration/login with JWT authentication, a randomized question fetch for exams, MCQ display with navigation, a countdown timer with auto-submit, and a result display page.

## Features

- **User Authentication**: Register and login with JWT-based authentication.
- **Start Exam**: Fetches randomized multiple-choice questions (MCQs) from the backend.
- **Exam Interface**: Displays MCQs with navigation (Next/Previous) and a 30-minute countdown timer with auto-submit.
- **Result Display**: Shows the exam score upon submission.
- **Responsive UI**: Built with React.js and Tailwind CSS for a clean, responsive interface.

## Technology Stack

- **Frontend**: React.js (TypeScript, Vite, Tailwind CSS)
- **Backend**: Node.js with Express.js (TypeScript)
- **Database**: MongoDB
- **Authentication**: JSON Web Tokens (JWT)

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- Git
- Postman (for API testing)

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory with the following:
   ```
   MONGO_URI=mongodb://localhost:27017/exam-app
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```
   Replace `MONGO_URI` with your MongoDB connection string (local or Atlas) and `JWT_SECRET` with a secure key.

4. Start the backend server:
   ```bash
   npm run dev
   ```
   The backend will run on http://localhost:5000.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   The frontend will run on http://localhost:5173.

### Database Setup

- Ensure MongoDB is running locally or use a MongoDB Atlas cluster.
- The backend automatically connects to the database specified in the `MONGO_URI` environment variable.

## API Testing

A Postman collection is provided in `postman_collection.json` for testing the APIs. Import it into Postman and use the following endpoints:

- `POST /api/auth/register`: Register a new user.
- `POST /api/auth/login`: Login and receive a JWT token.
- `GET /api/exam/questions`: Fetch randomized questions (requires JWT).
- `POST /api/exam/submit`: Submit answers and get results (requires JWT).

Alternatively, use the following curl commands for testing:

```bash
# Register a user
curl -X POST http://localhost:5000/api/auth/register \
-H "Content-Type: application/json" \
-d '{"username":"testuser","password":"testpass"}'

# Login and get JWT
curl -X POST http://localhost:5000/api/auth/login \
-H "Content-Type: application/json" \
-d '{"username":"testuser","password":"testpass"}'

# Fetch questions (replace <token> with JWT from login)
curl -X GET http://localhost:5000/api/exam/questions \
-H "Authorization: Bearer <token>"

# Submit exam (replace <token> with JWT)
curl -X POST http://localhost:5000/api/exam/submit \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <token>" \
-d '{"answers":[{"questionId":"question_id","selectedOption":"option"}]}'
```

## Project Structure

```
backend/           # Contains the Node.js/Express.js backend
  src/
    config/        # Configuration files
      db.ts        # MongoDB connection setup
    controllers/   # Authentication and exam logic
    models/        # Mongoose schemas for User and Question
    routes/        # API routes for auth and exam
    middleware/    # JWT authentication middleware

frontend/          # Contains the React.js frontend
  src/
    components/    # React components
      Login.tsx
      Register.tsx
      Exam.tsx
      Result.tsx
    hooks/         # Custom hooks
      useCountdown.ts
    
postman_collection.json  # Postman collection for API testing
```

## Running the Application

1. Start the backend server (`npm run dev` in `backend`).
2. Start the frontend server (`npm run dev` in `frontend`).
3. Open http://localhost:5173 in your browser.
4. Register a user, log in, start an exam, answer questions, and view results.

## Notes

- The countdown timer is set to 30 minutes and auto-submits when time expires.
- The backend includes sample questions in the database for testing.
- The application is designed to be secure, modular, and responsive, with clean code and proper use of React hooks.