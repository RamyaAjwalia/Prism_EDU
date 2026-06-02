# 🔧 Troubleshooting Blank White Screen

## Quick Fixes (Try These First)

### 1. **Open Browser Console (Most Important!)**
   - Press `F12` or `Right-click → Inspect`
   - Go to the **Console** tab
   - Look for **RED errors**
   - **Copy and share the error message** - this will tell us exactly what's wrong

### 2. **Check if Backend is Running**
   ```bash
   # In backend folder
   npm run dev
   ```
   Should see: `✅ Server started on PORT 5000`

### 3. **Check Frontend Environment Variable**
   Create/check `frontend/.env` file:
   ```env
   VITE_BACKEND_URL=http://localhost:5000/api/v1
   ```
   **Important**: After creating/updating `.env`, **restart the frontend server**

### 4. **Clear Browser Cache**
   - Press `Ctrl + Shift + Delete`
   - Clear cache and cookies
   - Or try **Incognito/Private mode**

### 5. **Restart Both Servers**
   - Stop both servers (Ctrl+C)
   - Start backend: `cd backend && npm run dev`
   - Start frontend: `cd frontend && npm run dev`

## Common Errors & Solutions

### Error: "Cannot read property of undefined"
**Solution**: Check Redux state initialization in `slices/`

### Error: "Module not found" or "Cannot resolve"
**Solution**: 
```bash
cd frontend
npm install
```

### Error: "Network Error" or "Failed to fetch"
**Solution**: 
- Backend not running
- Wrong `VITE_BACKEND_URL` in `.env`
- CORS issue (check backend CORS settings)

### Error: "useForm is not a function"
**Solution**: 
```bash
cd frontend
npm install react-hook-form
```

### Error: "Cannot find module"
**Solution**: Check if all imports are correct, especially new components

## Step-by-Step Debugging

### Step 1: Check Browser Console
1. Open browser (Chrome/Firefox/Edge)
2. Press `F12`
3. Go to **Console** tab
4. Look for errors (red text)
5. **Take a screenshot or copy the error**

### Step 2: Check Network Tab
1. In browser DevTools, go to **Network** tab
2. Refresh the page
3. Look for failed requests (red)
4. Check if `localhost:5000` requests are failing

### Step 3: Check Terminal Output
1. **Backend terminal**: Look for errors
2. **Frontend terminal**: Look for compilation errors

### Step 4: Verify Files Exist
Check if these files exist:
- `frontend/src/App.jsx`
- `frontend/src/main.jsx`
- `frontend/src/index.css`
- `frontend/src/reducer/index.js`

## Quick Test

### Test 1: Simple HTML Page
Create `frontend/public/test.html`:
```html
<!DOCTYPE html>
<html>
<head><title>Test</title></head>
<body><h1>If you see this, server is working!</h1></body>
</html>
```
Visit: `http://localhost:5173/test.html`

### Test 2: Check if React is Loading
In browser console, type:
```javascript
console.log(React)
```
Should show React object, not "undefined"

### Test 3: Check Redux Store
In browser console:
```javascript
window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
```

## Most Likely Issues

### Issue 1: Missing Environment Variable
**Symptom**: Blank screen, no console errors
**Fix**: Create `frontend/.env` with `VITE_BACKEND_URL=http://localhost:5000/api/v1`

### Issue 2: Backend Not Running
**Symptom**: Network errors in console
**Fix**: Start backend server

### Issue 3: Import Error
**Symptom**: Console shows "Cannot find module"
**Fix**: Check import paths, especially new components

### Issue 4: Redux State Error
**Symptom**: "Cannot read property of undefined"
**Fix**: Check if user/profile state is initialized

## Still Not Working?

1. **Share the browser console error** (F12 → Console)
2. **Share backend terminal output**
3. **Share frontend terminal output**
4. **Check if you're accessing the correct URL**: `http://localhost:5173`

## Emergency Fix: Reset Everything

```bash
# Stop all servers

# Backend
cd backend
rm -rf node_modules
npm install

# Frontend  
cd frontend
rm -rf node_modules
npm install

# Restart both
```

<<<<<<< HEAD

=======
>>>>>>> 1db0b856014e7fbeaa43133a40e763810c49d0d5






