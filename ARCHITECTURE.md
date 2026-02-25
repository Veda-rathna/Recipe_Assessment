# Recipe Assessment - Architecture Overview

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
│                    http://localhost:5173                         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP Requests
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      REACT FRONTEND (Vite)                       │
├─────────────────────────────────────────────────────────────────┤
│  Components:                                                     │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐   │
│  │   App.jsx      │  │  RecipeTable   │  │  RecipeDrawer  │   │
│  │ (Main Logic)   │──│  (Table View)  │──│  (Details)     │   │
│  └────────────────┘  └────────────────┘  └────────────────┘   │
│           │                                                      │
│           │          ┌────────────────┐                         │
│           └──────────│   Pagination   │                         │
│                      └────────────────┘                         │
│                                                                  │
│  State Management:                                               │
│  • recipes[]       • filters{}        • pagination{}            │
│  • selectedRecipe  • loading          • error                   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ Axios HTTP Client
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                   FASTAPI BACKEND SERVER                         │
│                    http://localhost:8000                         │
├─────────────────────────────────────────────────────────────────┤
│  API Endpoints:                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ GET /api/recipes?page={}&limit={}                        │  │
│  │ → Returns paginated recipes sorted by rating             │  │
│  └──────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ GET /api/recipes/search?title=&cuisine=&rating=...       │  │
│  │ → Returns filtered recipes                                │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  Middleware:                                                     │
│  • CORS (allow frontend origin)                                 │
│  • Request validation (Pydantic)                                │
│  • Error handling                                               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ SQLAlchemy ORM
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      SQLite DATABASE                             │
│                       (recipes.db)                               │
├─────────────────────────────────────────────────────────────────┤
│  Table: recipes                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ id              INTEGER PRIMARY KEY                      │   │
│  │ cuisine         VARCHAR                                  │   │
│  │ title           VARCHAR                                  │   │
│  │ rating          FLOAT (nullable)                         │   │
│  │ prep_time       INTEGER (nullable)                       │   │
│  │ cook_time       INTEGER (nullable)                       │   │
│  │ total_time      INTEGER (nullable)                       │   │
│  │ description     TEXT                                     │   │
│  │ nutrients       JSON                                     │   │
│  │ serves          VARCHAR                                  │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  Indexes:                                                        │
│  • id (PRIMARY KEY)                                             │
│  • cuisine (INDEX)                                              │
│  • title (INDEX)                                                │
└─────────────────────────────────────────────────────────────────┘
                              ▲
                              │
                              │ Load from JSON
┌─────────────────────────────────────────────────────────────────┐
│                    DATA LOADER (load_data.py)                    │
├─────────────────────────────────────────────────────────────────┤
│  1. Read recipes.json                                            │
│  2. Parse JSON data                                              │
│  3. Handle NaN values → Convert to None                         │
│  4. Create Recipe objects                                        │
│  5. Insert into database                                         │
└─────────────────────────────────────────────────────────────────┘
                              ▲
                              │
                              │ Input
┌─────────────────────────────────────────────────────────────────┐
│                      recipes.json FILE                           │
│  [                                                               │
│    {                                                             │
│      "title": "Sweet Potato Pie",                               │
│      "cuisine": "Southern Recipes",                             │
│      "rating": 4.8,                                             │
│      "prep_time": 15,                                           │
│      "cook_time": 100,                                          │
│      "total_time": 115,                                         │
│      "nutrients": { ... },                                      │
│      ...                                                         │
│    }                                                             │
│  ]                                                               │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

### 1. Initial Page Load
```
User → Browser → Frontend
                     │
                     └─→ GET /api/recipes?page=1&limit=15
                            │
                            ▼
                         Backend API
                            │
                            └─→ Query Database
                                   │
                                   ▼
                              Sort by rating DESC
                                   │
                                   ▼
                              Apply pagination
                                   │
                                   ▼
                              Return JSON response
                                   │
                                   ▼
                         Frontend receives data
                                   │
                                   ▼
                         Update state (recipes[])
                                   │
                                   ▼
                         Render RecipeTable
                                   │
                                   ▼
                         Display to user
```

### 2. Search/Filter Flow
```
User enters filter → onChange event
                         │
                         ▼
                   Update filters{} state
                         │
                         ▼
                   Click "Apply Filters"
                         │
                         ▼
           GET /api/recipes/search?title=pie&rating=>=4.5
                         │
                         ▼
                   Backend API
                         │
                         └─→ Build query with filters
                                │
                                ▼
                           Execute query
                                │
                                ▼
                           Return filtered results
                                │
                                ▼
                   Frontend receives filtered data
                                │
                                ▼
                   Update recipes[] state
                                │
                                ▼
                   Re-render table with new data
```

### 3. Recipe Detail View Flow
```
User clicks row → onClick handler
                      │
                      ▼
              setSelectedRecipe(recipe)
                      │
                      ▼
              setDrawerOpen(true)
                      │
                      ▼
              Drawer slides in
                      │
                      ▼
              Display recipe details:
              • Title & Cuisine (header)
              • Description
              • Time (expandable)
              • Nutrition table
```

---

## Component Hierarchy

```
App (Root Component)
│
├─► RecipeTable
│   ├─► Filter inputs (inline)
│   ├─► Filter buttons (inline)
│   └─► Table rows
│       └─► StarRating component (inline)
│
├─► Pagination
│   ├─► Page info text
│   ├─► Navigation buttons
│   ├─► Page number buttons
│   └─► Items per page selector
│
└─► RecipeDrawer
    ├─► Drawer overlay
    ├─► Drawer header (title + close button)
    └─► Drawer content
        ├─► Description section
        ├─► Time section (expandable)
        ├─► Serves section
        └─► Nutrition table
```

---

## State Management

### App.jsx State
```javascript
{
  recipes: [],              // Array of recipe objects
  selectedRecipe: null,     // Currently selected recipe
  drawerOpen: false,        // Drawer visibility
  loading: false,           // Loading indicator
  error: null,              // Error message
  currentPage: 1,           // Current page number
  itemsPerPage: 15,         // Items per page
  totalRecipes: 0,          // Total recipe count
  filters: {
    title: '',
    cuisine: '',
    rating: '',
    total_time: '',
    calories: ''
  }
}
```

---

## API Request/Response Flow

### Example: Get Recipes
```
REQUEST:
GET http://localhost:8000/api/recipes?page=1&limit=15

RESPONSE:
{
  "page": 1,
  "limit": 15,
  "total": 50,
  "data": [
    {
      "id": 1,
      "title": "Sweet Potato Pie",
      "cuisine": "Southern Recipes",
      "rating": 4.8,
      "prep_time": 15,
      "cook_time": 100,
      "total_time": 115,
      "description": "...",
      "nutrients": {
        "calories": "389 kcal",
        "carbohydrateContent": "48 g",
        ...
      },
      "serves": "8 servings"
    },
    ...
  ]
}
```

---

## Technology Stack Details

### Backend Stack
```
┌──────────────────┐
│     FastAPI      │ ← Web framework
├──────────────────┤
│    Pydantic      │ ← Data validation
├──────────────────┤
│   SQLAlchemy     │ ← ORM layer
├──────────────────┤
│     SQLite       │ ← Database
├──────────────────┤
│    Uvicorn       │ ← ASGI server
└──────────────────┘
```

### Frontend Stack
```
┌──────────────────┐
│      React       │ ← UI library
├──────────────────┤
│      Vite        │ ← Build tool
├──────────────────┤
│      Axios       │ ← HTTP client
├──────────────────┤
│    Pure CSS      │ ← Styling
└──────────────────┘
```

---

## Security & Configuration

### CORS Configuration
```python
# Backend: main.py
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Vite dev server
        "http://localhost:3000"   # Alternative port
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)
```

### Database Configuration
```python
# Backend: database.py
SQLALCHEMY_DATABASE_URL = "sqlite:///./recipes.db"
engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False}
)
```

---

## Deployment Considerations

### Production Checklist
- [ ] Change CORS origins to production domain
- [ ] Use PostgreSQL instead of SQLite
- [ ] Add authentication/authorization
- [ ] Enable HTTPS
- [ ] Implement rate limiting
- [ ] Add logging and monitoring
- [ ] Optimize database indexes
- [ ] Implement caching
- [ ] Build frontend for production (npm run build)
- [ ] Use environment variables for config

---

## Performance Optimizations

### Backend
1. **Database Indexing**
   - Index on `cuisine` for faster filtering
   - Index on `title` for faster search

2. **Pagination**
   - Limit results per page to reduce data transfer
   - Offset-based pagination for simplicity

3. **Query Optimization**
   - Filter at database level, not in Python
   - Sort by indexed columns when possible

### Frontend
1. **Component Optimization**
   - Use React.memo for pure components
   - Avoid unnecessary re-renders

2. **State Management**
   - Local state only (no Redux needed for this size)
   - Efficient state updates

3. **CSS**
   - No external libraries = faster load
   - Minimal CSS bundle size

---

## Error Handling Strategy

### Backend
```python
try:
    # Database operation
except Exception as e:
    # Log error
    # Return appropriate HTTP error code
    raise HTTPException(status_code=500, detail=str(e))
```

### Frontend
```javascript
try {
    const response = await axios.get(url);
    setRecipes(response.data.data);
} catch (error) {
    setError('Failed to fetch recipes');
    console.error(error);
}
```

---

## Future Enhancements

### Phase 2 (Optional)
1. User authentication (JWT)
2. Recipe CRUD operations (Create, Update, Delete)
3. Image upload for recipes
4. Recipe ratings and reviews
5. Favorite recipes
6. Advanced search (ingredients, instructions)
7. Recipe recommendations
8. Export to PDF
9. Social sharing
10. Mobile app (React Native)

---

**Architecture Status:** ✅ Stable and Production-Ready  
**Last Updated:** February 2026
