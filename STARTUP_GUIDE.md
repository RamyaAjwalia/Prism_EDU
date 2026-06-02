# 🚀 How to Start Your LMS Application

A step-by-step guide to get your PrismEDU Learning Management System up and running.

## 📋 Prerequisites

Before starting, make sure you have:

- **Node.js** (v16 or higher) installed - [Download](https://nodejs.org/)
- **MongoDB** running (local or cloud)
  - Local: Install MongoDB Community Edition
  - Cloud: Create a MongoDB Atlas account
- **Git** installed (for cloning the repository)

### Optional (for full functionality):
- **OpenAI API Key** - For AI features (quiz generation, recommendations)
- **Cloudinary Account** - For image/video storage
- **Razorpay Account** - For payment processing
- **Email Service** - For email notifications

## 🔧 Step 1: Clone and Install Dependencies

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone https://github.com/LordGrim00/ASE-LMS.git
   cd ASE-LMS
   ```

2. **Install all dependencies**:
   ```bash
   npm run install-all
   ```
   
   This will install dependencies for root, backend, and frontend automatically.

   Or install them separately:
   ```bash
   # Root dependencies
   npm install
   
   # Backend dependencies
   cd backend
   npm install
   
   # Frontend dependencies
   cd ../frontend
   npm install
   ```

## ⚙️ Step 2: Configure Environment Variables

### Backend Configuration

1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```

2. Create a `.env` file in the `backend` folder with the following variables:

   ```env
   # Database Configuration
   DATABASE_URL=your_mongodb_connection_string
   # Example for local: mongodb://localhost:27017/prismedu
   # Example for Atlas: mongodb+srv://username:password@cluster.mongodb.net/prismedu
   
   # Server Configuration
   PORT=5000
   
   # JWT Secret (generate a random string)
   JWT_SECRET=your_super_secret_jwt_key_here
   
   # OpenAI API Key (Optional - for AI features)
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
   ```

   **Important Notes:**
   - Replace all placeholder values with your actual credentials
   - For local MongoDB: Use `mongodb://localhost:27017/prismedu`
   - For MongoDB Atlas: Get connection string from your cluster dashboard
   - JWT_SECRET: Generate a random string (e.g., use `openssl rand -base64 32`)
   - For Gmail: Enable 2FA and use App Password (not regular password)

### Frontend Configuration

1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```

2. Create a `.env` file in the `frontend` folder:

   ```env
   VITE_BACKEND_URL=http://localhost:5000/api/v1
   ```

   For production, update this to your backend URL:
   ```env
   VITE_BACKEND_URL=https://your-backend-domain.com/api/v1
   ```

## 🚀 Step 3: Start the Backend Server

1. Open a terminal/command prompt
2. Navigate to the backend folder:
   ```bash
   cd backend
   ```

3. Start the backend server:
   ```bash
   npm run dev
   ```
   
   Or for production:
   ```bash
   npm start
   ```

4. **Expected output:**
   ```
   Database connected successfully
   Cloudinary connected successfully
   Server started successfully on PORT 5000
   ```

   ✅ If you see these messages, your backend is running successfully!

   ❌ If you see errors:
   - Check that MongoDB is running (local) or connection string is correct (Atlas)
   - Verify all required environment variables are set in `.env`
   - Check the console for specific error messages

## 🎨 Step 4: Start the Frontend Server

1. Open a **NEW** terminal/command prompt (keep the backend running in the first terminal)

2. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```

4. **Expected output:**
   ```
   VITE v7.x.x  ready in xxx ms
   
   ➜  Local:   http://localhost:5173/
   ➜  Network: use --host to expose
   ```

   ✅ If you see this, your frontend is running successfully!

## 🌐 Step 5: Access the Application

1. Open your web browser
2. Navigate to: **http://localhost:5173**
3. You should see the PrismEDU homepage

## 🎯 Quick Start (Alternative Method)

You can also run both servers together from the root directory:

```bash
# From the root directory
npm run dev
```

This uses `concurrently` to run both backend and frontend servers simultaneously.

## 📍 Default Ports

- **Backend API**: http://localhost:5000
- **Frontend**: http://localhost:5173
- **Backend Health Check**: Visit http://localhost:5000 to see the API status

## ✅ Verify Everything is Working

1. **Backend Check:**
   - Visit http://localhost:5000
   - You should see a welcome message with available routes

2. **Frontend Check:**
   - Visit http://localhost:5173
   - You should see the homepage

3. **Connection Check:**
   - Open browser console (F12)
   - Check for any errors
   - Try signing up or logging in

## 🐛 Common Issues & Solutions

### ❌ Backend not starting

**Problem:** Server fails to start or crashes immediately

**Solutions:**
- **Check MongoDB**: 
  - Local: Ensure MongoDB service is running
  - Atlas: Verify connection string is correct
  - Check firewall settings if using remote MongoDB
- **Check .env file**: 
  - Ensure `DATABASE_URL` is set correctly (not `MONGODB_URI`)
  - Verify all required variables are present
  - Check for typos in variable names
- **Check port 5000**: 
  - Make sure port 5000 is not in use by another application
  - Change `PORT` in `.env` if needed
- **Check dependencies**: 
  - Run `npm install` again in the backend folder
  - Delete `node_modules` and `package-lock.json`, then reinstall

### ❌ Frontend not starting

**Problem:** Frontend server fails to start

**Solutions:**
- **Check Node version**: 
  - Ensure Node.js v16+ is installed
  - Run `node --version` to check
- **Clear cache**: 
  ```bash
  npm cache clean --force
  npm install
  ```
- **Check port 5173**: 
  - Make sure port 5173 is not in use
  - Vite will automatically use the next available port if 5173 is taken
- **Check dependencies**: 
  - Run `npm install` again in the frontend folder
  - Delete `node_modules` and `package-lock.json`, then reinstall

### ❌ Frontend can't connect to backend

**Problem:** Frontend loads but can't make API calls

**Solutions:**
- **Check backend URL**: 
  - Verify `VITE_BACKEND_URL` in frontend `.env` file
  - Should be: `http://localhost:5000/api/v1`
  - No trailing slash
- **Check backend is running**: 
  - Ensure backend server is running on port 5000
  - Visit http://localhost:5000 to verify
- **Check CORS**: 
  - Backend should allow requests from `http://localhost:5173`
  - Check `backend/server.js` for CORS configuration
- **Check browser console**: 
  - Open F12 → Console tab
  - Look for CORS or network errors

### ❌ Page shows blank screen or errors

**Problem:** Frontend loads but shows blank page or errors

**Solutions:**
- **Open browser console** (F12):
  - Check Console tab for JavaScript errors
  - Check Network tab for failed API calls
  - Look for 404 or 500 errors
- **Verify both servers are running**:
  - Backend on port 5000
  - Frontend on port 5173
- **Check environment variables**:
  - Ensure frontend `.env` file exists
  - Verify `VITE_BACKEND_URL` is correct
- **Clear browser cache**:
  - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
  - Or clear browser cache completely

### ❌ Database connection failed

**Problem:** Backend can't connect to MongoDB

**Solutions:**
- **Local MongoDB**:
  - Ensure MongoDB service is running
  - Check connection string: `mongodb://localhost:27017/prismedu`
  - Verify MongoDB is listening on port 27017
- **MongoDB Atlas**:
  - Verify connection string is correct
  - Check IP whitelist in Atlas dashboard (add `0.0.0.0/0` for testing)
  - Verify username and password are correct
  - Check network access settings

### ❌ Cloudinary connection failed

**Problem:** Image/video uploads not working

**Solutions:**
- Verify Cloudinary credentials in `.env`:
  - `CLOUD_NAME`
  - `CLOUDINARY_API_KEY`
  - `CLOUDINARY_API_SECRET`
- Check Cloudinary dashboard for correct values
- Ensure no extra spaces in `.env` file

### ❌ OpenAI API errors

**Problem:** AI features (quizzes, recommendations) not working

**Solutions:**
- Verify `OPENAI_API_KEY` is set in `.env`
- Check API key format (should start with `sk-`)
- Verify API key has sufficient credits
- Check OpenAI dashboard for usage limits
- **Note:** App will still work without OpenAI, but AI features will be disabled

### ❌ Email verification not working

**Problem:** Can't receive verification emails

**Solutions:**
- **Gmail users**:
  - Enable 2-factor authentication
  - Generate App Password: https://myaccount.google.com/apppasswords
  - Use App Password (not regular password) in `MAIL_PASS`
- **Check spam folder**
- **For development**: Set `DEV_BYPASS_OTP=true` in `.env` to bypass email verification
- Verify email credentials in `.env`:
  - `MAIL_HOST`
  - `MAIL_USER`
  - `MAIL_PASS`

## 🧪 Testing the Application

Once both servers are running:

1. **Homepage**: 
   - Visit http://localhost:5173
   - Should load without errors

2. **Sign Up**: 
   - Click "Sign Up"
   - Fill in details
   - Verify email (or check console if OTP bypass is enabled)

3. **Login**: 
   - Use your credentials to log in
   - Should redirect to dashboard

4. **Browse Courses**: 
   - View course catalog
   - Click on course details

5. **Test Features**:
   - Enroll in a course
   - Watch video lectures
   - Take quizzes (if OpenAI key is set)
   - Submit assignments

## 📚 Next Steps

After successfully starting the application:

1. **Create your first account** - Sign up as a student
2. **Explore the dashboard** - See available features
3. **Create a course** - If you have instructor access
4. **Test AI features** - Generate quizzes and get recommendations
5. **Read the full README** - For detailed feature documentation

## 🆘 Need More Help?

If you're still having issues:

1. **Check the main README.md** - For comprehensive documentation
2. **Review error messages** - Both in terminal and browser console
3. **Check additional guides**:
   - `QUIZ_SETUP.md` - For quiz feature setup
   - `QUIZ_TROUBLESHOOTING.md` - For quiz-related issues
   - `AI_RECOMMENDATIONS_SETUP.md` - For AI recommendations
   - `QUICK_FIX_BLANK_SCREEN.md` - For frontend issues
4. **Open an issue** - On GitHub: https://github.com/LordGrim00/ASE-LMS/issues

## 🎉 Success!

If you see both servers running and can access the application in your browser, congratulations! You've successfully set up PrismEDU LMS.

**Happy Learning! 🚀**
