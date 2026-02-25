# Recipe Assessment - Quick Reference Card

## 🚀 Quick Start

### Start Backend (Terminal 1)
```powershell
cd d:\Code_wid_pablo\Recipe_Assessment\backend
.\venv\Scripts\Activate.ps1
uvicorn main:app --reload
```

### Start Frontend (Terminal 2)
```powershell
cd d:\Code_wid_pablo\Recipe_Assessment\frontend
npm run dev
```

### Access Points
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

## 📡 API Endpoints

### Get All Recipes
```
GET /api/recipes?page=1&limit=10
```

### Search Recipes
```
GET /api/recipes/search?title=pie&rating=>=4.5&calories=<=400
```

### Filter Operators
- `>=` - Greater than or equal
- `<=` - Less than or equal
- `>` - Greater than
- `<` - Less than
- `=` - Equal

---

## 🎯 Features Checklist

### Backend
- [x] FastAPI with SQLAlchemy
- [x] SQLite database
- [x] NaN handling (convert to NULL)
- [x] Pagination
- [x] Search with filters
- [x] Sort by rating
- [x] CORS enabled

### Frontend
- [x] Recipe table
- [x] Star rating display
- [x] Click to view details
- [x] Right-side drawer
- [x] Expandable time section
- [x] Nutrition table
- [x] Field-level filtering
- [x] Pagination (15-50 items)
- [x] Responsive design
- [x] Error handling

---

## 📂 Project Structure

```
Recipe_Assessment/
├── backend/
│   ├── main.py              # API routes
│   ├── models.py            # Database models
│   ├── load_data.py         # Data loader
│   └── recipes.db           # Database (generated)
│
└── frontend/
    └── src/
        ├── App.jsx          # Main component
        └── components/      # UI components
```

---

## 🔧 Common Commands

### Backend
```powershell
# Activate environment
.\venv\Scripts\Activate.ps1

# Load data
python load_data.py

# Run server
uvicorn main:app --reload

# Deactivate
deactivate
```

### Frontend
```powershell
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

---

## 🐛 Troubleshooting

### Backend won't start
```powershell
# Check Python version
python --version

# Reinstall dependencies
pip install -r requirements.txt
```

### Frontend errors
```powershell
# Clear cache and reinstall
rm -rf node_modules
npm install
```

### Database issues
```powershell
# Delete and recreate
rm recipes.db
python load_data.py
```

### Port conflicts
```powershell
# Backend: Change port
uvicorn main:app --port 8001

# Frontend: Edit vite.config.js
```

---

## 📝 Filter Examples

| Filter Type | Example | Description |
|------------|---------|-------------|
| Title | `pie` | Contains "pie" |
| Cuisine | `Italian` | Italian recipes |
| Rating | `>=4.5` | 4.5 stars or more |
| Time | `<=60` | 60 minutes or less |
| Calories | `<=400` | 400 kcal or less |

---

## 🎨 UI Components

### RecipeTable
- Displays all recipes
- Sortable by rating
- Clickable rows
- Truncated titles

### RecipeDrawer
- Slides from right
- Shows full details
- Expandable sections
- Nutrition table

### Pagination
- Page navigation
- Items per page selector
- Current range display
- Disabled states

---

## 📊 Database Schema

```sql
recipes (
  id: INTEGER PRIMARY KEY
  cuisine: VARCHAR
  title: VARCHAR
  rating: FLOAT NULL
  prep_time: INTEGER NULL
  cook_time: INTEGER NULL
  total_time: INTEGER NULL
  description: TEXT
  nutrients: JSON
  serves: VARCHAR
)
```

---

## 🔑 Key Files

| File | Purpose |
|------|---------|
| backend/main.py | API endpoints |
| backend/models.py | Database models |
| backend/load_data.py | JSON parser |
| frontend/src/App.jsx | Main app logic |
| frontend/src/components/RecipeTable.jsx | Table component |
| frontend/src/components/RecipeDrawer.jsx | Details drawer |
| frontend/src/components/Pagination.jsx | Pagination |

---

## 📚 Documentation

- SETUP_GUIDE.md - Installation steps
- TESTING_GUIDE.md - Test procedures
- IMPLEMENTATION_SUMMARY.md - Feature list
- backend/README.md - Backend docs
- frontend/README.md - Frontend docs

---

## 🎓 Code Quality

### Backend Best Practices
- ✅ Type hints with Pydantic
- ✅ Dependency injection
- ✅ Clean separation of concerns
- ✅ Comprehensive error handling

### Frontend Best Practices
- ✅ Functional components
- ✅ React hooks (useState, useEffect)
- ✅ Component composition
- ✅ CSS modules per component
- ✅ Proper state management

---

## 💡 Tips

1. **Always activate venv before running backend**
2. **Keep both terminals open while developing**
3. **Check browser console for errors**
4. **Use API docs for testing: /docs**
5. **Clear filters before searching new criteria**

---

## 🚨 Emergency Recovery

### If everything breaks:
```powershell
# Backend
cd backend
rm -rf venv, recipes.db
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python load_data.py

# Frontend
cd frontend
rm -rf node_modules
npm install
```

---

## 📞 Help Resources

1. Check SETUP_GUIDE.md for detailed instructions
2. Review TESTING_GUIDE.md for validation
3. Examine console logs for errors
4. Check API documentation at /docs
5. Verify both servers are running

---

**Version:** 1.0  
**Last Updated:** February 2026  
**Status:** ✅ Production Ready
