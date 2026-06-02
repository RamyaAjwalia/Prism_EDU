================================================================================
PRISMEDU - LEARNING MANAGEMENT SYSTEM (LMS)
================================================================================

A full-stack Learning Management System built with the MERN stack, featuring 
AI-powered quiz generation, personalized course recommendations, course 
management, assignments, and payment integration.

================================================================================
OVERVIEW
================================================================================

PrismEDU is a comprehensive Learning Management System that allows users to:

AS A STUDENT:
- Browse courses, enroll in courses, watch video lectures, take quizzes, 
  submit assignments, track progress, and receive AI-powered course 
  recommendations

AS AN INSTRUCTOR:
- Create and manage courses, upload video content, generate AI quizzes, view 
  student progress, manage assignments, and track analytics

AS AN ADMIN:
- Manage users, courses, categories, and oversee the entire platform

================================================================================
KEY FEATURES
================================================================================

COURSE MANAGEMENT
- Create and manage courses with rich content
- Organize courses into sections and subsections
- Upload video lectures with automatic transcription
- Course categories and search functionality
- Course ratings and reviews

AI-POWERED FEATURES
- AI Quiz Generation: Automatically generate quizzes based on course content 
  using OpenAI
- Personalized Recommendations: Get AI-powered course recommendations based 
  on your learning history
- Video Transcription: Automatic transcription of video lectures

LEARNING TOOLS
- Interactive quizzes with timer and detailed results
- Assignment submission and grading
- Course progress tracking
- Certificate generation (upon course completion)

PAYMENT INTEGRATION
- Secure payment processing with Razorpay
- Course purchase and enrollment
- Payment history tracking

USER MANAGEMENT
- User authentication with JWT
- Email verification with OTP
- Password reset functionality
- Profile management
- Role-based access control (Student, Instructor, Admin)

================================================================================
TECH STACK
================================================================================

FRONTEND:
- React 18 - UI library
- Vite - Build tool and dev server
- Redux Toolkit - State management
- React Router - Routing
- Tailwind CSS - Styling
- Axios - HTTP client
- Chart.js - Data visualization
- Framer Motion - Animations

BACKEND:
- Node.js - Runtime environment
- Express.js - Web framework
- MongoDB - Database
- Mongoose - ODM for MongoDB
- JWT - Authentication
- Bcrypt - Password hashing
- Nodemailer - Email service
- OpenAI API - AI features
- Cloudinary - Image/video storage
- Razorpay - Payment gateway
- PDF Parse - PDF processing

================================================================================
PREREQUISITES
================================================================================

Before you begin, ensure you have the following installed:

1. Node.js (v16 or higher)
   Download: https://nodejs.org/

2. MongoDB - Either:
   - Local MongoDB installation
     Download: https://www.mongodb.com/try/download/community
   - MongoDB Atlas account (cloud)
     Sign up: https://www.mongodb.com/cloud/atlas

3. Git
   Download: https://git-scm.com/

4. Code Editor - VS Code recommended

OPTIONAL (for full functionality):
- OpenAI API Key - For AI features (quiz generation, recommendations)
  Get API Key: https://platform.openai.com/
- Cloudinary Account - For image/video storage
  Sign up: https://cloudinary.com/
- Razorpay Account - For payment processing
  Sign up: https://razorpay.com/
- Email Service - For email notifications (Gmail, SendGrid, etc.)

================================================================================
INSTALLATION & SETUP
================================================================================

STEP 1: CLONE THE REPOSITORY

    git clone https://github.com/LordGrim00/ASE-LMS.git
    cd ASE-LMS

STEP 2: INSTALL DEPENDENCIES

Install all dependencies for root, backend, and frontend:

    npm run install-all

Or install them separately:

    # Install root dependencies
    npm install

    # Install backend dependencies
    cd backend
    npm install

    # Install frontend dependencies
    cd ../frontend
    npm install

STEP 3: ENVIRONMENT VARIABLES SETUP

BACKEND ENVIRONMENT VARIABLES

Create a .env file in the backend folder with the following variables:

    # Database Configuration
    DATABASE_URL=your_mongodb_connection_string
    # Example for local: mongodb://localhost:27017/prismedu
    # Example for Atlas: mongodb+srv://username:password@cluster.mongodb.net/prismedu

    # Server Configuration
    PORT=5000

    # JWT Secret (generate a random string)
    JWT_SECRET=your_super_secret_jwt_key_here

    # OpenAI API Key (for AI features - optional but recommended)
    OPENAI_API_KEY=sk-your_openai_api_key_here

    # Cloudinary Configuration (for image/video uploads)
    CLOUD_NAME=your_cloudinary_cloud_name
    CLOUDINARY_API_KEY=your_cloudinary_api_key
    CLOUDINARY_API_SECRET=your_cloudinary_api_secret
    FOLDER_NAME=lms-uploads

    # Razorpay Configuration (for payments)
    RAZORPAY_KEY=your_razorpay_key_id
    RAZORPAY_SECRET=your_razorpay_secret_key

    # Email Configuration (for sending emails)
    MAIL_HOST=smtp.gmail.com
    MAIL_USER=your_email@gmail.com
    MAIL_PASS=your_app_specific_password

    # Development Settings (optional)
    DEV_BYPASS_OTP=false

HOW TO GET THESE VALUES:

1. MongoDB Connection String:
   - Local: mongodb://localhost:27017/prismedu
   - Atlas: Create a cluster at https://www.mongodb.com/cloud/atlas, get 
     connection string from "Connect" button

2. JWT Secret:
   - Generate any random string (e.g., use "openssl rand -base64 32" or any 
     online generator)

3. OpenAI API Key:
   - Sign up at https://platform.openai.com/
   - Go to API Keys section
   - Create a new secret key

4. Cloudinary:
   - Sign up at https://cloudinary.com/
   - Dashboard -> Settings -> Upload -> Get your credentials

5. Razorpay:
   - Sign up at https://razorpay.com/
   - Dashboard -> Settings -> API Keys -> Generate keys

6. Email (Gmail example):
   - Enable 2-factor authentication
   - Generate App Password: https://myaccount.google.com/apppasswords
   - Use your email and app password

FRONTEND ENVIRONMENT VARIABLES

Create a .env file in the frontend folder:

    VITE_BACKEND_URL=http://localhost:5000/api/v1

For production, change this to your backend URL:

    VITE_BACKEND_URL=https://your-backend-domain.com/api/v1

STEP 4: START THE APPLICATION

OPTION 1: RUN BOTH SERVERS TOGETHER (RECOMMENDED)

From the root directory:

    npm run dev

This will start both backend and frontend servers concurrently.

OPTION 2: RUN SERVERS SEPARATELY

Terminal 1 - Backend:
    cd backend
    npm run dev

You should see:
    Database connected successfully
    Cloudinary connected successfully
    Server started successfully on PORT 5000

Terminal 2 - Frontend:
    cd frontend
    npm run dev

You should see:
    VITE v7.x.x  ready in xxx ms
    Local:   http://localhost:5173/

STEP 5: ACCESS THE APPLICATION

Open your browser and navigate to:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

================================================================================
PROJECT STRUCTURE
================================================================================

ASE-LMS/
    backend/                 # Backend server
        config/             # Configuration files
            database.js     # MongoDB connection
            cloudinary.js   # Cloudinary setup
            rajorpay.js     # Razorpay setup
        controllers/        # Route controllers
            auth.js         # Authentication
            course.js       # Course management
            quiz.js         # Quiz operations
            assignment.js   # Assignment handling
            ...
        models/             # Database models
            user.js         # User model
            course.js       # Course model
            quiz.js         # Quiz model
            ...
        routes/             # API routes
        middleware/         # Custom middleware
            auth.js         # Authentication middleware
        utils/              # Utility functions
            aiQuizGenerator.js
            aiRecommendationGenerator.js
            videoTranscriber.js
            ...
        mail/               # Email templates
        server.js           # Main server file

    frontend/               # Frontend React app
        src/
            components/     # React components
                common/     # Shared components
                core/       # Feature components
            pages/          # Page components
            services/       # API services
            slices/         # Redux slices
            utils/          # Utility functions
            App.jsx         # Main app component
        public/             # Static assets
        index.html          # HTML template

    README.md               # Documentation file

================================================================================
GETTING STARTED GUIDE
================================================================================

FOR FIRST-TIME USERS:

1. Start the application (follow Step 4 above)

2. Create an account:
   - Go to http://localhost:5173
   - Click "Sign Up"
   - Fill in your details
   - Verify your email (check console if OTP bypass is enabled)

3. Explore as a Student:
   - Browse courses on the homepage
   - View course details
   - Enroll in courses (free or paid)
   - Watch video lectures
   - Take quizzes
   - Submit assignments

4. Become an Instructor:
   - Update your profile to Instructor role (or contact admin)
   - Go to Dashboard -> My Courses
   - Create a new course
   - Add sections and video content
   - Generate AI quizzes
   - View student progress

================================================================================
DEFAULT USER ROLES
================================================================================

The system supports three user roles:

1. Student - Can enroll in courses, take quizzes, submit assignments
2. Instructor - Can create courses, manage content, view analytics
3. Admin - Full system access

Note: User roles are typically set during registration or by an admin. Check 
your database or contact the project maintainer for role assignment.

================================================================================
API ENDPOINTS
================================================================================

AUTHENTICATION:
- POST /api/v1/auth/signup - Register new user
- POST /api/v1/auth/login - User login
- POST /api/v1/auth/sendotp - Send OTP for email verification
- POST /api/v1/auth/changePassword - Change password

COURSES:
- GET /api/v1/course/getAllCourses - Get all courses
- GET /api/v1/course/getCourseDetails - Get course details
- POST /api/v1/course/createCourse - Create course (Instructor)
- PUT /api/v1/course/editCourse - Edit course (Instructor)

QUIZZES:
- POST /api/v1/quiz/generate - Generate AI quiz
- GET /api/v1/quiz/course/:courseId - Get course quizzes
- POST /api/v1/quiz/submit - Submit quiz attempt

PAYMENTS:
- POST /api/v1/payment/capturePayment - Process payment
- POST /api/v1/payment/verifyPayment - Verify payment

For complete API documentation, check the route files in backend/routes/

================================================================================
TROUBLESHOOTING
================================================================================

BACKEND ISSUES:

Database connection failed:
- Check if MongoDB is running (local) or connection string is correct (Atlas)
- Verify DATABASE_URL in .env file
- Ensure no firewall blocking MongoDB port (27017)

Server won't start:
- Check if port 5000 is already in use
- Verify all required environment variables are set
- Check console for specific error messages
- Ensure all dependencies are installed (npm install in backend folder)

Cloudinary connection failed:
- Verify Cloudinary credentials in .env
- Check if CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET are 
  correct

OpenAI API errors:
- Verify OPENAI_API_KEY is set correctly
- Check if API key has sufficient credits
- Ensure API key starts with sk-
- AI features will be disabled if key is missing (app will still work)

FRONTEND ISSUES:

Frontend won't start:
- Check if port 5173 is already in use
- Verify Node.js version (should be 16+)
- Clear cache: npm cache clean --force then npm install
- Check VITE_BACKEND_URL in frontend .env

Blank screen / Errors:
- Open browser console (F12) to see errors
- Check Network tab for failed API calls
- Verify backend is running on port 5000
- Check CORS settings in backend

Can't connect to backend:
- Verify VITE_BACKEND_URL in frontend .env matches backend URL
- Ensure backend server is running
- Check CORS configuration in backend/server.js

COMMON ISSUES:

Email verification not working:
- Check email credentials in .env
- For Gmail, use App Password (not regular password)
- Check spam folder
- Set DEV_BYPASS_OTP=true in .env for development (bypasses email)

Payment not working:
- Verify Razorpay credentials
- Check if test mode is enabled in Razorpay dashboard
- Ensure payment routes are properly configured

File uploads failing:
- Check Cloudinary configuration
- Verify file size limits
- Check network connectivity

================================================================================
ADDITIONAL DOCUMENTATION
================================================================================

- STARTUP_GUIDE.md - Detailed startup instructions
- QUIZ_SETUP.md - AI Quiz feature setup
- QUIZ_TROUBLESHOOTING.md - Quiz-related issues
- AI_RECOMMENDATIONS_SETUP.md - AI recommendations feature
- QUICK_FIX_BLANK_SCREEN.md - Frontend blank screen fixes

================================================================================
TESTING
================================================================================

To test the application:

1. Backend API: Visit http://localhost:5000 - you should see a welcome message
2. Frontend: Visit http://localhost:5173 - you should see the homepage
3. Create test account: Sign up and verify email
4. Test features: Try creating a course, generating a quiz, etc.

================================================================================
PRODUCTION DEPLOYMENT
================================================================================

BACKEND DEPLOYMENT:

1. Set production environment variables
2. Build: npm start (production mode)
3. Deploy to platforms like:
   - Heroku
   - Railway
   - Render
   - AWS/DigitalOcean

FRONTEND DEPLOYMENT:

1. Build: cd frontend && npm run build
2. Deploy dist folder to:
   - Vercel
   - Netlify
   - AWS S3 + CloudFront
   - Any static hosting

3. Update VITE_BACKEND_URL to production backend URL

================================================================================
CONTRIBUTING
================================================================================

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (git checkout -b feature/AmazingFeature)
3. Commit your changes (git commit -m 'Add some AmazingFeature')
4. Push to the branch (git push origin feature/AmazingFeature)
5. Open a Pull Request

================================================================================
LICENSE
================================================================================

This project is licensed under the ISC License.

================================================================================
AUTHORS
================================================================================

- Taksh - Initial work

================================================================================
ACKNOWLEDGMENTS
================================================================================

- OpenAI for AI capabilities
- Cloudinary for media storage
- Razorpay for payment processing
- All open-source contributors

================================================================================
SUPPORT
================================================================================

If you encounter any issues:

1. Check the Troubleshooting section above
2. Review the additional documentation files
3. Check browser console and server logs
4. Open an issue on GitHub: 
   https://github.com/LordGrim00/ASE-LMS/issues

================================================================================
LEARNING RESOURCES
================================================================================

This project demonstrates:
- Full-stack MERN development
- RESTful API design
- Authentication and authorization
- File upload and cloud storage
- Payment gateway integration
- AI integration with OpenAI
- State management with Redux
- Modern React patterns

================================================================================

Happy Learning!

For detailed setup instructions, see STARTUP_GUIDE.md

================================================================================

