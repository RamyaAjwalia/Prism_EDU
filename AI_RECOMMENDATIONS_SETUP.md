# AI-Powered Personalized Learning Materials - Setup Guide

## 📁 File Structure

All files have been created in the existing project structure. No new folders needed.

### Backend Files:
1. **Models:**
   - `backend/models/recommendedMaterials.js` - Recommended materials model

2. **Utilities:**
   - `backend/utils/aiRecommendationGenerator.js` - AI recommendation generator

3. **Controllers:**
   - `backend/controllers/recommendations.js` - Recommendations controller

4. **Routes:**
   - `backend/routes/recommendations.js` - Recommendation API routes

5. **Server:**
   - `backend/server.js` - Updated to include recommendation routes

### Frontend Files:
1. **Services:**
   - `frontend/src/services/apis.js` - Updated with recommendation endpoints
   - `frontend/src/services/operations/recommendationAPI.js` - Recommendation API operations

2. **Components:**
   - `frontend/src/components/core/Recommendations/RecommendationsList.jsx` - Full recommendations page
   - `frontend/src/components/core/Recommendations/RecommendationCard.jsx` - Individual recommendation card
   - `frontend/src/components/core/Recommendations/RecommendationsPanel.jsx` - Dashboard panel

3. **Pages/Routes:**
   - `frontend/src/App.jsx` - Updated with recommendation routes
   - `frontend/src/components/core/ViewCourse/VideoDetailsSidebar.jsx` - Added AI Recommendations link
   - `frontend/src/components/core/Dashboard/EnrolledCourses.jsx` - Added recommendations panel

## 🚀 Features

### For Students:
1. **Generate Recommendations** - AI analyzes performance and generates personalized materials
2. **View Performance Analysis** - See overall score, progress, weak areas, and strong areas
3. **Get Personalized Materials** - Receive targeted learning resources based on:
   - Quiz performance
   - Course progress
   - Weak topics
   - Strong topics
4. **Material Types** - Get recommendations for:
   - Reading materials
   - Video resources
   - Practice exercises
   - Review materials
   - Additional resources
5. **Priority System** - Materials are prioritized (High, Medium, Low) based on importance

## 📍 API Endpoints

### Recommendation Endpoints:
- `POST /api/v1/recommendations/generate` - Generate personalized recommendations
- `GET /api/v1/recommendations/course/:courseId` - Get recommendations for a course
- `GET /api/v1/recommendations/all` - Get all recommendations for user
- `POST /api/v1/recommendations/complete` - Mark material as completed

## 🎯 How to Use

### For Students:

1. **Access Recommendations:**
   - Navigate to any enrolled course
   - Click on "AI Recommendations" in the sidebar
   - Or view recommendations panel in the dashboard

2. **Generate Recommendations:**
   - Click "Generate Recommendations" button
   - AI will analyze:
     - Your quiz scores and attempts
     - Course progress (completed lectures)
     - Weak areas (topics you struggle with)
     - Strong areas (topics you excel at)
   - Wait for AI to generate personalized materials

3. **View Recommendations:**
   - See your performance analysis:
     - Average quiz score
     - Course progress percentage
     - Weak areas to improve
     - Strong areas
   - Browse recommended materials:
     - Each material has a type (reading, video, practice, etc.)
     - Priority level (High, Medium, Low)
     - Description of what to do and why
     - Related topic/section

4. **Refresh Recommendations:**
   - Click "Refresh" to regenerate recommendations
   - New recommendations will reflect your latest performance

## 🔍 How It Works

### Performance Analysis:
1. **Quiz Performance:**
   - Analyzes all quiz attempts for the course
   - Calculates average score
   - Identifies topics with low scores (weak areas)
   - Identifies topics with high scores (strong areas)

2. **Course Progress:**
   - Tracks completed lectures vs total lectures
   - Calculates progress percentage
   - Identifies sections that need more attention

3. **AI Generation:**
   - Uses GPT-3.5-turbo to analyze performance data
   - Generates personalized recommendations
   - Provides actionable learning materials
   - Prioritizes materials based on importance

### Recommendation Types:
- **Reading** - Articles, documentation, study guides
- **Video** - Tutorial videos, explanations
- **Practice** - Exercises, coding challenges
- **Review** - Review materials for weak topics
- **Exercise** - Hands-on practice
- **Resource** - Additional learning resources

## 🔒 Security & Permissions

- Only enrolled students can generate and view recommendations
- Recommendations are personalized per student
- Each recommendation set expires after 7 days
- Students can refresh recommendations anytime

## 📊 Data Model

### RecommendedMaterials Schema:
```javascript
{
  userId: ObjectId,
  courseId: ObjectId,
  materials: [{
    type: String, // reading, video, practice, etc.
    title: String,
    description: String,
    url: String (optional),
    priority: Number, // 1-3
    topic: String
  }],
  performanceAnalysis: {
    overallScore: Number,
    weakAreas: [String],
    strongAreas: [String],
    progressPercentage: Number,
    recommendations: String
  },
  generatedAt: Date,
  expiresAt: Date // 7 days from generation
}
```

## 🐛 Troubleshooting

### Recommendations Not Generating:
- Check if `OPENAI_API_KEY` is set in `.env`
- Verify the API key is valid and has credits
- Ensure student has quiz attempts or course progress
- Check backend console for error messages

### Recommendations Not Showing:
- Ensure you're enrolled in the course
- Check if recommendations exist (generate if needed)
- Verify recommendations haven't expired (7 days)
- Check backend is running and connected to database

### Performance Analysis Missing:
- Generate recommendations after taking quizzes
- Ensure you have some course progress
- Recommendations improve with more data

## 💡 Best Practices

1. **Take Quizzes First:**
   - Take quizzes to provide performance data
   - More quiz attempts = better recommendations

2. **Update Progress:**
   - Mark lectures as completed
   - Progress data helps AI understand your learning pace

3. **Refresh Regularly:**
   - Refresh recommendations after:
     - Taking new quizzes
     - Completing more lectures
     - Improving your scores

4. **Follow Priority:**
   - Start with High Priority materials
   - Focus on weak areas first
   - Use strong areas to build confidence

## 🎓 Integration Points

### Course View:
- Access via "AI Recommendations" in course sidebar
- View recommendations specific to that course
- Generate/refresh recommendations per course

### Dashboard:
- View recommendations panel on enrolled courses page
- Quick access to all course recommendations
- See summary of recommendations across courses

## 📝 Notes

- Recommendations use GPT-3.5-turbo model
- Each recommendation set expires after 7 days
- Recommendations are automatically updated when refreshed
- Materials are prioritized based on performance analysis
- AI considers both quiz scores and course progress

## 🔄 Next Steps

You can enhance the feature by:
- Adding material completion tracking
- Implementing recommendation analytics
- Adding more material types
- Creating recommendation templates
- Adding instructor review of recommendations
- Implementing recommendation sharing

