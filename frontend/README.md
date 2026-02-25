# Recipe Frontend

React frontend for Recipe Assessment application.

## Setup Instructions

### 1. Install Dependencies

```powershell
cd frontend
npm install
```

If you encounter Node version issues, you can install axios manually:

```powershell
npm install axios
```

### 2. Run Development Server

```powershell
npm run dev
```

The application will be available at: `http://localhost:5173`

## Features

### Recipe Table
- Display recipes with pagination
- Show title, cuisine, rating (star style), total time, and serves
- Clickable rows to view details
- Field-level filtering

### Recipe Details Drawer
- Opens on the right side when clicking a recipe row
- Shows:
  - Title and cuisine at the header
  - Description
  - Expandable total time (with prep and cook time breakdown)
  - Nutrition information table
  
### Filtering
- Filter by:
  - Title (partial match)
  - Cuisine
  - Rating (supports operators: >=, <=, >, <, =)
  - Total time (supports operators)
  - Calories (supports operators)
- Example: `>=4.5` for rating, `<=400` for calories

### Pagination
- Customizable items per page (15, 25, 35, 50)
- Page navigation with numbered buttons
- Shows current range and total items

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── RecipeTable.jsx       # Main table component
│   │   ├── RecipeTable.css
│   │   ├── RecipeDrawer.jsx      # Details drawer component
│   │   ├── RecipeDrawer.css
│   │   ├── Pagination.jsx        # Pagination component
│   │   └── Pagination.css
│   ├── App.jsx                   # Main app component
│   ├── App.css
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## Usage

1. Make sure the backend server is running on `http://localhost:8000`
2. Start the frontend development server
3. Browse recipes in the table
4. Click on any row to view detailed information
5. Use filters to search for specific recipes
6. Navigate through pages using pagination controls

## Technologies Used

- React 19
- Axios (for API calls)
- Vite 7 (build tool)
- Pure CSS (no external UI libraries)

