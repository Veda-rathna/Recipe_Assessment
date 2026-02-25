# Recipe API - Backend

FastAPI backend for Recipe Assessment application.

## Setup Instructions

### 1. Create Virtual Environment

```bash
python -m venv venv
```

### 2. Activate Virtual Environment

**Windows (PowerShell):**
```powershell
.\venv\Scripts\Activate.ps1
```

**Windows (Command Prompt):**
```cmd
venv\Scripts\activate.bat
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Prepare Recipe Data

Place your `recipes.json` file in the `backend` folder.

### 5. Load Data into Database

```bash
python load_data.py
```

This will:
- Create the SQLite database (`recipes.db`)
- Parse the JSON file
- Handle NaN values (convert to NULL)
- Insert all recipes into the database

### 6. Run the Server

```bash
uvicorn main:app --reload
```

The API will be available at: `http://localhost:8000`

## API Documentation

### Interactive Docs
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### Endpoints

#### 1. Get All Recipes (Paginated)
```
GET /api/recipes?page=1&limit=10
```

**Query Parameters:**
- `page` (default: 1) - Page number
- `limit` (default: 10) - Items per page

**Response:**
```json
{
  "page": 1,
  "limit": 10,
  "total": 50,
  "data": [...]
}
```

#### 2. Search Recipes
```
GET /api/recipes/search?title=pie&rating=>=4.5&calories=<=400
```

**Query Parameters:**
- `title` - Search in recipe title (partial match)
- `cuisine` - Filter by cuisine
- `rating` - Filter by rating (supports: >=, <=, >, <, =)
- `total_time` - Filter by total time (supports: >=, <=, >, <, =)
- `calories` - Filter by calories (supports: >=, <=, >, <, =)

**Response:**
```json
{
  "data": [...]
}
```

## Database Schema

```sql
CREATE TABLE recipes (
    id INTEGER PRIMARY KEY,
    cuisine VARCHAR,
    title VARCHAR,
    rating FLOAT,
    prep_time INTEGER,
    cook_time INTEGER,
    total_time INTEGER,
    description TEXT,
    nutrients JSON,
    serves VARCHAR
);
```

## Testing Examples

### Using curl:

```bash
# Get all recipes
curl "http://localhost:8000/api/recipes?page=1&limit=10"

# Search by title
curl "http://localhost:8000/api/recipes/search?title=pie"

# Search with multiple filters
curl "http://localhost:8000/api/recipes/search?rating=>=4.5&calories=<=400&title=pie"
```

## Project Structure

```
backend/
├── main.py           # FastAPI application and routes
├── database.py       # Database configuration
├── models.py         # SQLAlchemy models
├── schemas.py        # Pydantic schemas
├── load_data.py      # JSON data loader script
├── requirements.txt  # Python dependencies
├── recipes.db        # SQLite database (created after loading data)
└── README.md         # This file
```
