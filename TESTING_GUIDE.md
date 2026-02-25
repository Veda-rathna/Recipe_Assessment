# Testing Guide - Recipe Assessment Application

This guide provides comprehensive testing instructions for the Recipe Assessment application.

## Prerequisites

- Backend server running on http://localhost:8000
- Frontend server running on http://localhost:5173
- Sample data loaded into database

---

## Backend API Testing

### 1. Test API Documentation

**URL:** http://localhost:8000/docs

**Expected Result:**
- Swagger UI loads successfully
- Shows two main endpoints:
  - GET /api/recipes
  - GET /api/recipes/search
- All endpoints are expandable and testable

---

### 2. Test Get All Recipes Endpoint

#### Test Case 2.1: Basic Pagination
**Request:**
```
GET http://localhost:8000/api/recipes?page=1&limit=10
```

**Expected Response:**
```json
{
  "page": 1,
  "limit": 10,
  "total": <number>,
  "data": [
    {
      "id": 1,
      "title": "...",
      "cuisine": "...",
      "rating": 4.8,
      "prep_time": 15,
      "cook_time": 100,
      "total_time": 115,
      "description": "...",
      "nutrients": {...},
      "serves": "8 servings"
    }
  ]
}
```

**Validation:**
- ✅ Response has correct structure
- ✅ Recipes are sorted by rating (descending)
- ✅ Total count matches database records
- ✅ Data array has max 10 items

#### Test Case 2.2: Different Page Sizes
**Requests:**
```
GET http://localhost:8000/api/recipes?page=1&limit=5
GET http://localhost:8000/api/recipes?page=1&limit=15
GET http://localhost:8000/api/recipes?page=1&limit=50
```

**Validation:**
- ✅ Response respects limit parameter
- ✅ Page number is correctly reflected

#### Test Case 2.3: Navigate Pages
**Requests:**
```
GET http://localhost:8000/api/recipes?page=1&limit=10
GET http://localhost:8000/api/recipes?page=2&limit=10
```

**Validation:**
- ✅ Different recipes on different pages
- ✅ No duplicate recipes across pages
- ✅ Total count remains consistent

---

### 3. Test Search Endpoint

#### Test Case 3.1: Search by Title
**Request:**
```
GET http://localhost:8000/api/recipes/search?title=pie
```

**Expected Result:**
- ✅ Returns only recipes with "pie" in title (case-insensitive)
- ✅ Partial matches work (e.g., "Sweet Potato Pie" matches "pie")

#### Test Case 3.2: Search by Cuisine
**Request:**
```
GET http://localhost:8000/api/recipes/search?cuisine=Italian
```

**Expected Result:**
- ✅ Returns only Italian recipes
- ✅ Case-insensitive matching

#### Test Case 3.3: Filter by Rating (Greater Than or Equal)
**Request:**
```
GET http://localhost:8000/api/recipes/search?rating=>=4.5
```

**Expected Result:**
- ✅ All recipes have rating >= 4.5
- ✅ Recipes with NULL rating excluded

#### Test Case 3.4: Filter by Rating (Less Than or Equal)
**Request:**
```
GET http://localhost:8000/api/recipes/search?rating=<=4.0
```

**Expected Result:**
- ✅ All recipes have rating <= 4.0

#### Test Case 3.5: Filter by Total Time
**Request:**
```
GET http://localhost:8000/api/recipes/search?total_time=<=60
```

**Expected Result:**
- ✅ All recipes have total_time <= 60 minutes

#### Test Case 3.6: Filter by Calories
**Request:**
```
GET http://localhost:8000/api/recipes/search?calories=<=400
```

**Expected Result:**
- ✅ All recipes have calories <= 400 kcal
- ✅ Calories extracted from nutrients JSON

#### Test Case 3.7: Multiple Filters
**Request:**
```
GET http://localhost:8000/api/recipes/search?title=pie&rating=>=4.5&calories=<=400
```

**Expected Result:**
- ✅ All conditions are satisfied (AND operation)
- ✅ Results match all filter criteria

---

### 4. Test NaN Handling

**Check in Database:**
1. Open `backend/recipes.db` with SQLite browser
2. Look for recipes with NULL values
3. Verify original JSON had "NaN" strings

**Expected:**
- ✅ NaN values in JSON converted to NULL in database
- ✅ No "NaN" strings in database
- ✅ API handles NULL values gracefully

---

## Frontend UI Testing

### 5. Test Recipe Table

#### Test Case 5.1: Table Display
**Steps:**
1. Navigate to http://localhost:5173
2. Observe the recipe table

**Expected:**
- ✅ Table displays with headers: Title, Cuisine, Rating, Total Time, Serves
- ✅ All columns are populated
- ✅ Star ratings are visible
- ✅ Long titles are truncated with "..."

#### Test Case 5.2: Hover Effects
**Steps:**
1. Hover over different table rows

**Expected:**
- ✅ Row background changes on hover
- ✅ Cursor changes to pointer
- ✅ Visual feedback is immediate

#### Test Case 5.3: Star Rating Display
**Steps:**
1. Examine the Rating column

**Expected:**
- ✅ Filled stars (★) for full points
- ✅ Empty stars for missing points
- ✅ Numeric rating displayed next to stars
- ✅ "No rating" text for recipes without ratings

---

### 6. Test Recipe Details Drawer

#### Test Case 6.1: Open Drawer
**Steps:**
1. Click any recipe row in the table

**Expected:**
- ✅ Drawer slides in from the right
- ✅ Overlay appears behind drawer
- ✅ Drawer shows recipe details

#### Test Case 6.2: Drawer Content
**Steps:**
1. Verify all sections in the drawer

**Expected:**
- ✅ Title and cuisine in header with gradient background
- ✅ Description displayed
- ✅ Total time shown
- ✅ Serves information visible
- ✅ Nutrition table with all 9 nutrients

#### Test Case 6.3: Expandable Time Section
**Steps:**
1. Click on the "Total Time" row with expand icon

**Expected:**
- ✅ Section expands to show prep and cook time
- ✅ Icon changes from ▶ to ▼
- ✅ Clicking again collapses the section

#### Test Case 6.4: Close Drawer
**Steps:**
1. Click the "✕" button in drawer header
2. OR click the overlay outside the drawer

**Expected:**
- ✅ Drawer slides out to the right
- ✅ Overlay disappears
- ✅ Table remains visible

---

### 7. Test Filtering

#### Test Case 7.1: Title Filter
**Steps:**
1. Type "pie" in the title filter input
2. Click "Apply Filters"

**Expected:**
- ✅ Table shows only recipes with "pie" in title
- ✅ Filter is case-insensitive

#### Test Case 7.2: Cuisine Filter
**Steps:**
1. Type "Italian" in cuisine filter
2. Click "Apply Filters"

**Expected:**
- ✅ Only Italian recipes displayed

#### Test Case 7.3: Rating Filter with Operator
**Steps:**
1. Type ">=4.5" in rating filter
2. Click "Apply Filters"

**Expected:**
- ✅ Only recipes with rating 4.5 or higher

#### Test Case 7.4: Multiple Filters
**Steps:**
1. Enter multiple filter values:
   - Title: "pie"
   - Rating: ">=4.5"
   - Calories: "<=400"
2. Click "Apply Filters"

**Expected:**
- ✅ Results match ALL filter criteria
- ✅ Table updates correctly

#### Test Case 7.5: Clear Filters
**Steps:**
1. Apply some filters
2. Click "Clear" button

**Expected:**
- ✅ All filter inputs are cleared
- ✅ Table shows all recipes again

#### Test Case 7.6: Enter Key Support
**Steps:**
1. Type in any filter input
2. Press Enter key

**Expected:**
- ✅ Filters are applied without clicking button

---

### 8. Test Pagination

#### Test Case 8.1: Page Navigation
**Steps:**
1. Click "Next" button
2. Observe page number change
3. Click "Previous" button

**Expected:**
- ✅ Page number increments/decrements
- ✅ Different recipes displayed
- ✅ Buttons disabled when at first/last page

#### Test Case 8.2: Direct Page Selection
**Steps:**
1. Click on different page numbers

**Expected:**
- ✅ Table jumps to selected page
- ✅ Active page is highlighted
- ✅ Correct recipes displayed

#### Test Case 8.3: Items Per Page
**Steps:**
1. Change "Items per page" dropdown
2. Select 15, 25, 35, 50

**Expected:**
- ✅ Table displays correct number of items
- ✅ Pagination adjusts to new page count
- ✅ Current page resets if necessary

#### Test Case 8.4: Pagination Info
**Steps:**
1. Check the "Showing X - Y of Z recipes" text

**Expected:**
- ✅ Correctly shows current range
- ✅ Total count is accurate
- ✅ Updates when changing pages

---

### 9. Test Error Handling

#### Test Case 9.1: Backend Offline
**Steps:**
1. Stop the backend server
2. Refresh the frontend

**Expected:**
- ✅ Error message displayed: "Failed to fetch recipes. Please make sure the backend is running."
- ✅ No crash or blank screen

#### Test Case 9.2: No Results
**Steps:**
1. Apply filters that return no results
   (e.g., rating=>=5.0)

**Expected:**
- ✅ "No Recipes Found" message displayed
- ✅ Suggestion to adjust filters

---

### 10. Test Responsive Design

#### Test Case 10.1: Mobile View
**Steps:**
1. Resize browser to mobile size (< 600px)
2. Test all features

**Expected:**
- ✅ Table is horizontally scrollable
- ✅ Drawer takes full width
- ✅ Filters stack vertically
- ✅ Pagination adapts to smaller screen

#### Test Case 10.2: Tablet View
**Steps:**
1. Resize browser to tablet size (600-1024px)

**Expected:**
- ✅ Layout adjusts appropriately
- ✅ All features remain functional

---

## Integration Testing

### 11. End-to-End Workflow

#### Test Case 11.1: Complete User Journey
**Steps:**
1. Open application
2. Browse initial recipes
3. Apply a filter (e.g., cuisine="Italian")
4. Click on a recipe
5. Expand time section in drawer
6. Close drawer
7. Change page
8. Adjust items per page
9. Clear filters

**Expected:**
- ✅ All steps complete without errors
- ✅ Smooth transitions throughout
- ✅ Data consistency maintained

---

## Performance Testing

### 12. Load Testing

#### Test Case 12.1: Large Dataset
**Steps:**
1. Load 100+ recipes into database
2. Test pagination performance
3. Test search performance

**Expected:**
- ✅ Page loads quickly (< 2 seconds)
- ✅ Search returns results promptly
- ✅ No lag in UI interactions

---

## Automated Testing Checklist

### Backend
- [ ] Unit tests for NaN handling
- [ ] Unit tests for filter operators
- [ ] Integration tests for API endpoints
- [ ] Database seeding tests

### Frontend
- [ ] Component rendering tests
- [ ] Filter logic tests
- [ ] Pagination calculations tests
- [ ] API integration tests

---

## Bug Report Template

If you find any issues, document them as follows:

**Bug Title:** [Short description]

**Steps to Reproduce:**
1. Step 1
2. Step 2
3. Step 3

**Expected Result:**
[What should happen]

**Actual Result:**
[What actually happened]

**Environment:**
- OS: Windows
- Browser: [Chrome/Firefox/Edge]
- Backend version: [Check main.py]
- Frontend version: [Check package.json]

**Screenshots:**
[If applicable]

---

## Test Results Summary

After completing all tests, fill out:

| Test Category | Status | Notes |
|--------------|--------|-------|
| Backend API | ✅/❌ | |
| Frontend Table | ✅/❌ | |
| Recipe Drawer | ✅/❌ | |
| Filtering | ✅/❌ | |
| Pagination | ✅/❌ | |
| Error Handling | ✅/❌ | |
| Responsive Design | ✅/❌ | |
| Integration | ✅/❌ | |

---

## Additional Testing Tools

### Using Browser DevTools
1. Open DevTools (F12)
2. Check Console for errors
3. Check Network tab for API calls
4. Check Application tab for storage

### Using Postman/Insomnia
1. Import API endpoints
2. Create test collections
3. Run automated tests
4. Save responses for comparison

### Using curl (PowerShell)
```powershell
# Get recipes
curl http://localhost:8000/api/recipes?page=1&limit=10

# Search recipes
curl "http://localhost:8000/api/recipes/search?title=pie"
```

---

**Happy Testing! 🧪**
