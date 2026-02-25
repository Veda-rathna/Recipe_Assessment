# Setup Guide - Recipe Assessment Application

This guide will help you set up and run the Recipe Assessment application from scratch.

## Prerequisites

- Python 3.8 or higher
- Node.js 18 or higher
- PowerShell (Windows)

## Step-by-Step Setup

### Part 1: Backend Setup

1. **Open PowerShell and navigate to the backend folder:**
```powershell
cd d:\Code_wid_pablo\Recipe_Assessment\backend
```

2. **Create a Python virtual environment:**
```powershell
python -m venv venv
```

3. **Activate the virtual environment:**
```powershell
.\venv\Scripts\Activate.ps1
```

If you get an execution policy error, run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

4. **Install Python dependencies:**
```powershell
pip install -r requirements.txt
```

5. **Prepare your recipe data:**
   - Option A: Use the provided `sample_recipes.json` (rename it to `recipes.json`)
   - Option B: Place your own `recipes.json` file in the backend folder

```powershell
# If using sample data
Copy-Item sample_recipes.json recipes.json
```

6. **Load data into the database:**
```powershell
python load_data.py
```

You should see: "Successfully loaded X recipes into database!"

7. **Start the backend server:**
```powershell
uvicorn main:app --reload
```

The backend API will be available at: `http://localhost:8000`

To test it, open `http://localhost:8000/docs` in your browser to see the API documentation.

**Keep this terminal open!**

---

### Part 2: Frontend Setup

1. **Open a NEW PowerShell window and navigate to the frontend folder:**
```powershell
cd d:\Code_wid_pablo\Recipe_Assessment\frontend
```

2. **Install Node.js dependencies:**
```powershell
npm install
```

If you encounter errors, try:
```powershell
npm install --force
```

3. **Install Axios (if not already installed):**
```powershell
npm install axios
```

4. **Start the frontend development server:**
```powershell
npm run dev
```

The frontend application will be available at: `http://localhost:5173`

**Keep this terminal open too!**

---

### Part 3: Access the Application

1. Open your web browser
2. Go to: `http://localhost:5173`
3. You should see the Recipe Collection interface with your recipes!

---

## Verification Checklist

✅ Backend running on `http://localhost:8000`  
✅ Backend API docs accessible at `http://localhost:8000/docs`  
✅ Frontend running on `http://localhost:5173`  
✅ Recipes visible in the table  
✅ Clicking a recipe opens the detail drawer  
✅ Filters work correctly  
✅ Pagination works  

---

## Quick Test Commands

### Test Backend API

```powershell
# Get all recipes (first page)
curl http://localhost:8000/api/recipes?page=1&limit=10

# Search recipes by title
curl http://localhost:8000/api/recipes/search?title=pie

# Search with rating filter
curl "http://localhost:8000/api/recipes/search?rating=>=4.5"
```

---

## Common Issues and Solutions

### Issue 1: "Port 8000 already in use"
**Solution:** Change the backend port:
```powershell
uvicorn main:app --reload --port 8001
```
Then update `API_BASE_URL` in `frontend/src/App.jsx` to `http://localhost:8001`

### Issue 2: "Cannot find module 'axios'"
**Solution:**
```powershell
cd frontend
npm install axios
```

### Issue 3: "CORS error" in browser console
**Solution:** Make sure the backend is running and CORS middleware is enabled (already configured in `main.py`)

### Issue 4: "No recipes found"
**Solution:** 
1. Check if `recipes.db` exists in the backend folder
2. Run `python load_data.py` again
3. Check if `recipes.json` exists and contains valid data

### Issue 5: Virtual environment not activating
**Solution:**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
Then try activating again.

---

## Stopping the Application

1. **Stop Frontend:** Press `Ctrl + C` in the frontend terminal
2. **Stop Backend:** Press `Ctrl + C` in the backend terminal
3. **Deactivate virtual environment:**
```powershell
deactivate
```

---

## Restarting the Application

**Backend:**
```powershell
cd d:\Code_wid_pablo\Recipe_Assessment\backend
.\venv\Scripts\Activate.ps1
uvicorn main:app --reload
```

**Frontend:**
```powershell
cd d:\Code_wid_pablo\Recipe_Assessment\frontend
npm run dev
```

---

## Adding More Recipes

1. Edit `recipes.json` in the backend folder
2. Run: `python load_data.py`
3. Refresh your browser - new recipes will appear!

---

## Project URLs

- **Frontend Application:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **API Documentation:** http://localhost:8000/docs
- **Alternative API Docs:** http://localhost:8000/redoc

---

## Need Help?

Check the individual README files:
- Backend: `backend/README.md`
- Frontend: `frontend/README.md`
- Main: `README.md`

Happy cooking! 🍳👨‍🍳
