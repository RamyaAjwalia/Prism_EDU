# 🔧 Quiz Generation Troubleshooting Guide

## ✅ Your API Key Status
Your OpenAI API key is **properly configured** and valid (164 characters, starts with `sk-proj-`).

## 🚨 Common Issues & Solutions

### Issue 1: "You must be enrolled in this course to generate quizzes"
**Cause:** You need to be enrolled in the course before generating quizzes.

**Solution:**
1. Make sure you're logged in
2. Enroll in the course first
3. Then try generating the quiz again

**Check:** Are you enrolled in the course? (Check your enrolled courses in the dashboard)

---

### Issue 2: "AI quiz generation is not configured"
**Cause:** Backend server didn't load the API key from `.env` file.

**Solution:**
1. **Restart your backend server** after adding/changing the API key:
   ```bash
   # Stop the server (Ctrl+C)
   # Then restart it:
   cd backend
   npm run dev
   ```

2. Verify the `.env` file is in the `backend` folder (not root folder)

3. Check the `.env` file format:
   ```env
   OPENAI_API_KEY=sk-proj-your-actual-key-here
   ```
   - NO spaces around the `=` sign
   - NO quotes around the key
   - NO trailing spaces

---

### Issue 3: "OpenAI API quota exceeded"
**Cause:** Your OpenAI account has run out of credits/quota.

**Solution:**
1. Go to https://platform.openai.com/account/billing
2. Check your usage and credits
3. Add credits to your account if needed
4. Wait a few minutes for the quota to refresh

---

### Issue 4: "Course not found"
**Cause:** The course ID being sent is invalid or doesn't exist.

**Solution:**
1. Make sure you're on the correct course page
2. Try refreshing the page
3. Check if the course exists in your database

---

### Issue 5: "Error generating quiz" (Generic Error)
**Cause:** Various possible issues.

**Solution:**
1. **Check backend console** for detailed error messages
2. **Check browser console** (F12) for frontend errors
3. **Check Network tab** in browser DevTools to see the API response

---

## 🔍 How to Debug

### Step 1: Check Backend Console
When you try to generate a quiz, look at your backend terminal. You should see:
- `❌ Error generating quiz:` followed by the actual error

### Step 2: Check Browser Console
1. Open browser DevTools (F12)
2. Go to Console tab
3. Try generating a quiz
4. Look for error messages

### Step 3: Check Network Tab
1. Open browser DevTools (F12)
2. Go to Network tab
3. Try generating a quiz
4. Find the request to `/api/v1/quiz/generate`
5. Click on it and check:
   - **Status Code** (should be 200 for success)
   - **Response** tab to see the error message

---

## ✅ Quick Checklist

Before generating a quiz, make sure:

- [ ] You're logged in
- [ ] You're enrolled in the course
- [ ] Backend server is running
- [ ] Backend server was restarted after adding API key
- [ ] `.env` file is in `backend` folder
- [ ] `OPENAI_API_KEY` is set correctly in `.env`
- [ ] Your OpenAI account has credits/quota
- [ ] You're on the correct course page

---

## 🧪 Test Your Setup

Run this command to verify your API key is accessible:

```bash
cd backend
node check-api-key.js
```

If it shows ✅, your API key is configured correctly.

---

## 📞 Still Not Working?

If none of the above solutions work:

1. **Share the exact error message** you're seeing (from backend console or browser)
2. **Check if you're enrolled** in the course
3. **Verify backend is running** and connected to database
4. **Check OpenAI account** has credits

---

## 💡 Most Common Fix

**90% of issues are solved by:**
1. Making sure you're **enrolled in the course**
2. **Restarting the backend server** after adding the API key

Try these first! 🚀

