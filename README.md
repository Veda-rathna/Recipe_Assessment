# Recipe Assessment - Full Stack Application

A full-stack recipe management application with FastAPI backend and React frontend.

## Project Overview

This application allows users to:
- Browse recipes with pagination
- Search and filter recipes by various criteria
- View detailed recipe information including nutrition facts
- Sort recipes by rating

## Architecture

- **Backend**: FastAPI + SQLAlchemy + SQLite
- **Frontend**: React + Vite + Axios
- **Database**: SQLite (file-based)

## Project Structure

```
Recipe_Assessment/
├── backend/
│   ├── main.py              # FastAPI application and routes
│   ├── database.py          # Database configuration
│   ├── models.py            # SQLAlchemy models
│   ├── schemas.py           # Pydantic schemas
│   ├── load_data.py         # JSON data loader
│   ├── requirements.txt     # Python dependencies
│   ├── sample_recipes.json  # Sample data
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── README.md
│
└── README.md (this file)
```

## Quick Start Guide

### Backend Setup

1. Navigate to backend folder:
```powershell
cd backend
```

2. Create and activate virtual environment:
```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

3. Install dependencies:
```powershell
pip install -r requirements.txt
```

4. Load sample data (or use your own recipes.json):
```powershell
# The sample_recipes.json file is provided, or use your own recipes.json
python load_data.py
```

5. Start the backend server:
```powershell
uvicorn main:app --reload
```

Backend will be available at: `http://localhost:8000`

### Frontend Setup

1. Open a new terminal and navigate to frontend folder:
```powershell
cd frontend
```

2. Install dependencies:
```powershell
npm install
```

3. Start the development server:
```powershell
npm run dev
```

Frontend will be available at: `http://localhost:5173`

## API Endpoints

### 1. Get All Recipes (Paginated)
```
GET http://localhost:8000/api/recipes?page=1&limit=10
```

**Response:**
```json
{
  "page": 1,
  "limit": 10,
  "total": 50,
  "data": [...]
}
```

### 2. Search Recipes
```
GET http://localhost:8000/api/recipes/search?title=pie&rating=>=4.5&calories=<=400
```

**Supported Filters:**
- `title` - Partial text match
- `cuisine` - Partial text match
- `rating` - Supports: `>=`, `<=`, `>`, `<`, `=`
- `total_time` - Supports: `>=`, `<=`, `>`, `<`, `=`
- `calories` - Supports: `>=`, `<=`, `>`, `<`, `=`

## Features Implemented

### Backend
✅ Parse JSON data and handle NaN values  
✅ Store data in SQLite database  
✅ RESTful API with FastAPI  
✅ Pagination and sorting by rating  
✅ Search with multiple filters  
✅ Filter operators support (>=, <=, etc.)  
✅ CORS configuration for React  

### Frontend
✅ Recipe table with all required columns  
✅ Title truncation for long text  
✅ Star-style rating display  
✅ Clickable rows to open details  
✅ Right-side drawer for recipe details  
✅ Expandable time section (prep + cook time)  
✅ Nutrition information table  
✅ Field-level filtering  
✅ Pagination (15-50 items per page)  
✅ Fallback messages for no data  
✅ Clean, modern UI design  

## Database Schema

```sql
CREATE TABLE recipes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cuisine VARCHAR,
    title VARCHAR,
    rating FLOAT NULL,
    prep_time INTEGER NULL,
    cook_time INTEGER NULL,
    total_time INTEGER NULL,
    description TEXT,
    nutrients JSON,
    serves VARCHAR
);
```

## Testing the Application

1. Make sure both backend and frontend are running
2. Open `http://localhost:5173` in your browser
3. You should see the recipe table with sample data
4. Try filtering recipes using the filter inputs
5. Click on any recipe row to view details
6. Test pagination by changing items per page

## Sample Filter Examples

- **By Title**: `pie`
- **By Rating**: `>=4.5`
- **By Calories**: `<=400`
- **By Total Time**: `<=60`
- **By Cuisine**: `Italian`

## Troubleshooting

### Backend Issues
- **Database not found**: Run `python load_data.py` first
- **Import errors**: Activate virtual environment and install requirements
- **Port already in use**: Change port in uvicorn command: `uvicorn main:app --port 8001`

### Frontend Issues
- **Cannot connect to backend**: Make sure backend is running on port 8000
- **Axios not found**: Run `npm install axios`
- **Node version error**: The app uses Vite 5 which works with Node 18+

## Technologies Used

### Backend
- FastAPI 0.104.1
- SQLAlchemy 2.0.23
- Pydantic 2.5.0
- Uvicorn 0.24.0
- SQLite

### Frontend
- React 18
- Vite 5
- Axios 1.6.2
- Pure CSS (no UI framework)

## Notes

- This is a simple, clean implementation suitable for assessment purposes
- No over-engineering or unnecessary abstractions
- Code is readable and well-structured
- Handles edge cases (NaN values, no data, etc.)
- Responsive design for different screen sizes

## Future Enhancements (Optional)

- Add recipe editing capability
- Implement user authentication
- Add recipe favorites/bookmarks
- Export recipes to PDF
- Advanced search with multiple filter combinations
- Recipe recommendations based on preferences

---

**Author**: Created for Recipe Assessment Project  
**Date**: February 2026
