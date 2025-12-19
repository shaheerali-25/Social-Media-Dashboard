# Profile Page Black Screen - Debugging Guide

## Changes Made

### 1. Error Boundary Added
- Created `ErrorBoundary` component in `/frontend/src/utils/errorBoundary.jsx`
- Wrapped the entire app in ErrorBoundary in `main.jsx`
- This will catch and display any React errors instead of showing a black screen

### 2. Global Error Handlers
- Updated `index.html` with global error handlers
- Any uncaught JavaScript errors will now display a red error screen with details
- Unhandled promise rejections are also caught and logged

### 3. Debug Logging
- Added comprehensive console logging to Profile.jsx
- Track the entire data fetching flow
- Check browser console (F12) to see where the error occurs

### 4. Missing Import Fixed
- Added missing `Avatar` import to `PostCard.jsx`
- This was likely causing a runtime error

## How to Debug

1. **Open Browser Console** (Press F12)
2. **Navigate to** `http://localhost:5173/profile/shaheer11`
3. **Check for errors** in the console with `[Profile]` prefix
4. **Look for**:
   - Red error boundary screen (if React error)
   - Red global error screen (if JavaScript error)
   - Console logs showing data fetch progress

## Common Issues & Solutions

### Issue: "Cannot read property 'X' of undefined"
**Solution**: Check if backend is returning proper data structure

### Issue: "Network Error" or "Failed to fetch"
**Solution**: 
- Verify backend is running on port 5000
- Check CORS settings
- Verify API endpoint exists

### Issue: "User not found"
**Solution**: 
- Check if user 'shaheer11' exists in database
- Try a different username

### Issue: Still black screen with no errors
**Solution**:
- Hard refresh browser (Ctrl+Shift+R)
- Clear browser cache
- Check if CSS is loading properly

## Next Steps

1. Refresh the page and check what error appears
2. Share the console output or error screen
3. We can then fix the specific issue

## Backend Verification

Run this to check if the user endpoint works:
```bash
curl http://localhost:5000/api/users/shaheer11
```

Expected response should include user data with fields like:
- id
- name
- username
- avatar
- bio
- etc.
