# ⚡ Quick Fix for Blank White Screen

## Immediate Steps:

### 1. **Open Browser Console (CRITICAL!)**
   - Press `F12` 
   - Go to **Console** tab
   - **What error do you see?** (This is the key!)

### 2. **Check These Common Issues:**

#### A. Backend Not Running?
```bash
# Terminal 1 - Backend
cd backend
npm run dev
# Should see: "✅ Server started on PORT 5000"
```

#### B. Missing .env File?
Create `frontend/.env`:
```env
VITE_BACKEND_URL=http://localhost:5000/api/v1
```
**Then restart frontend server!**

#### C. Frontend Not Running?
```bash
# Terminal 2 - Frontend  
cd frontend
npm run dev
# Should see: "Local: http://localhost:5173/"
```

### 3. **Clear Browser Cache**
   - Press `Ctrl + Shift + R` (hard refresh)
   - Or use Incognito mode

### 4. **Check URL**
   Make sure you're visiting: **http://localhost:5173** (not 3000 or other port)

## Most Common Error Messages:

### "Failed to fetch" or "Network Error"
→ **Backend not running** or wrong `VITE_BACKEND_URL`

### "Cannot read property 'user' of undefined"
→ Redux state issue - check browser console for full error

### "Module not found: Can't resolve..."
→ Missing dependency:
```bash
cd frontend
npm install
```

### "useForm is not a function"
→ Missing react-hook-form:
```bash
cd frontend
npm install react-hook-form
```

## Still Blank?

**Please share:**
1. Browser console error (F12 → Console → Copy error)
2. Backend terminal output
3. Frontend terminal output

This will help identify the exact issue!

<<<<<<< HEAD

=======
>>>>>>> 1db0b856014e7fbeaa43133a40e763810c49d0d5






