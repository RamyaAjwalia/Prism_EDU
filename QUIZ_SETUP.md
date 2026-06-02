# AI Quiz Generation Feature - Setup Guide

## 📁 File Structure

All files have been created in the existing project structure. No new folders needed.

### Backend Files:
1. **Models:**
   - `backend/models/quiz.js` - Quiz model
   - `backend/models/quizAttempt.js` - Quiz attempt tracking model

2. **Utilities:**
   - `backend/utils/aiQuizGenerator.js` - AI quiz generation using OpenAI

3. **Controllers:**
   - `backend/controllers/quiz.js` - Quiz controller with all operations

4. **Routes:**
   - `backend/routes/quiz.js` - Quiz API routes

5. **Server:**
   - `backend/server.js` - Updated to include quiz routes

### Frontend Files:
1. **Services:**
   - `frontend/src/services/apis.js` - Updated with quiz endpoints
   - `frontend/src/services/operations/quizAPI.js` - Quiz API operations

2. **Components:**
   - `frontend/src/components/core/Quiz/QuizList.jsx` - List all quizzes for a course
   - `frontend/src/components/core/Quiz/QuizCard.jsx` - Individual quiz card
   - `frontend/src/components/core/Quiz/GenerateQuizModal.jsx` - Modal to generate quiz
   - `frontend/src/components/core/Quiz/TakeQuiz.jsx` - Component to take a quiz
   - `frontend/src/components/core/Quiz/QuizResults.jsx` - Display quiz results

3. **Pages/Routes:**
   - `frontend/src/App.jsx` - Updated with quiz routes
   - `frontend/src/components/core/ViewCourse/VideoDetailsSidebar.jsx` - Added Quizzes link

## 🔧 Setup Instructions

### 1. Install Dependencies

Make sure you have installed the OpenAI package in the backend:

```bash
cd backend
npm install openai
```

### 2. Environment Variables

Add your OpenAI API key to your `.env` file in the backend directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

**How to get OpenAI API Key:**
1. Go to https://platform.openai.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new secret key
5. Copy and paste it into your `.env` file

### 3. Database

The quiz system uses MongoDB. The models will be automatically created when you first use the quiz feature. No manual database setup needed.

## 🚀 Features

### For Students:
1. **View Quizzes** - See all available quizzes for enrolled courses
2. **Generate Quiz** - Generate AI-powered quizzes based on course content
3. **Take Quiz** - Take quizzes with timer and question tracking
4. **View Results** - See detailed results with explanations
5. **Retake Quiz** - Attempt quizzes multiple times

### For Instructors/Admins:
1. **Generate Quizzes** - Create quizzes using AI
2. **View All Attempts** - See all student attempts for a course
3. **Delete Quizzes** - Remove quizzes if needed

## 📍 API Endpoints

### Quiz Endpoints:
- `POST /api/v1/quiz/generate` - Generate quiz with AI
- `GET /api/v1/quiz/course/:courseId` - Get all quizzes for a course
- `GET /api/v1/quiz/:quizId` - Get quiz details
- `POST /api/v1/quiz/submit` - Submit quiz attempt
- `GET /api/v1/quiz/:quizId/attempts` - Get user's quiz attempts
- `GET /api/v1/quiz/course/:courseId/attempts` - Get all attempts for a course (Instructor/Admin)
- `DELETE /api/v1/quiz/:quizId` - Delete quiz (Instructor/Admin)

## 🎯 How to Use

### For Students:

1. **Access Quizzes:**
   - Navigate to any enrolled course
   - Click on "Quizzes" in the sidebar
   - You'll see all available quizzes for that course

2. **Generate a Quiz:**
   - Click "Generate Quiz with AI" button
   - Fill in the form:
     - Title (required)
     - Description (optional)
     - Number of questions (1-20, default: 5)
     - Time limit in minutes (5-120, default: 30)
     - Difficulty level (Easy, Medium, Hard)
   - Click "Generate Quiz"
   - Wait for AI to generate questions based on course content

3. **Take a Quiz:**
   - Click "Take Quiz" on any quiz card
   - Answer all questions
   - Timer will countdown automatically
   - Click "Submit Quiz" when done
   - View your results with detailed explanations

4. **View Results:**
   - See your score percentage
   - Review correct/incorrect answers
   - Read explanations for each question
   - Retake the quiz if needed

## 🔒 Security & Permissions

- Only enrolled students can generate and take quizzes for a course
- Instructors can view all quiz attempts for their courses
- Admins have full access to all quiz operations
- Quiz answers are hidden until submission
- Each attempt is tracked and stored

## 🐛 Troubleshooting

### Quiz Generation Fails:
- Check if `OPENAI_API_KEY` is set in `.env`
- Verify the API key is valid and has credits
- Check backend console for error messages

### Quizzes Not Showing:
- Ensure you're enrolled in the course
- Check if quizzes exist for that course
- Verify backend is running and connected to database

### Timer Issues:
- Timer automatically submits when time runs out
- Time is tracked in seconds
- Results show time taken for each attempt

## 📝 Notes

- Quiz generation uses GPT-3.5-turbo model
- Questions are generated based on course description, content, and sections
- Each quiz can be attempted multiple times
- Best score is tracked for each quiz
- Quiz attempts are stored permanently for analytics

## 🎓 Next Steps

You can enhance the feature by:
- Adding quiz analytics dashboard
- Implementing quiz categories/tags
- Adding question types (multiple choice, true/false, etc.)
- Creating quiz templates
- Adding instructor quiz creation (manual questions)
- Implementing quiz sharing between courses

