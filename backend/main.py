from fastapi import FastAPI, Depends, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import or_, and_, desc
from typing import Optional
import re

from database import get_db, engine, Base
from models import Recipe
from schemas import RecipeResponse, PaginatedRecipeResponse

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Recipe API")

# CORS configuration for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def parse_calories(nutrients):
    """Extract numeric calories from nutrients"""
    if not nutrients or 'calories' not in nutrients:
        return None
    
    calories_str = nutrients.get('calories', '')
    if isinstance(calories_str, str):
        try:
            return float(calories_str.split()[0])
        except:
            return None
    return calories_str

def parse_filter(filter_value: str):
    """Parse filter with operators like >=400, <=100, or plain 50"""
    if not filter_value:
        return None, None
    
    # Check for operators
    if filter_value.startswith('>='):
        return '>=', float(filter_value[2:])
    elif filter_value.startswith('<='):
        return '<=', float(filter_value[2:])
    elif filter_value.startswith('>'):
        return '>', float(filter_value[1:])
    elif filter_value.startswith('<'):
        return '<', float(filter_value[1:])
    elif filter_value.startswith('='):
        return '=', float(filter_value[1:])
    else:
        return '=', float(filter_value)

@app.get("/")
def read_root():
    return {"message": "Recipe API is running!"}

@app.get("/api/recipes", response_model=PaginatedRecipeResponse)
def get_recipes(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """Get all recipes with pagination, sorted by rating (descending)"""
    
    # Calculate offset
    offset = (page - 1) * limit
    
    # Get total count
    total = db.query(Recipe).count()
    
    # Get paginated and sorted recipes
    recipes = db.query(Recipe).order_by(desc(Recipe.rating)).offset(offset).limit(limit).all()
    
    return {
        "page": page,
        "limit": limit,
        "total": total,
        "data": recipes
    }

@app.get("/api/recipes/search")
def search_recipes(
    title: Optional[str] = None,
    cuisine: Optional[str] = None,
    rating: Optional[str] = None,
    total_time: Optional[str] = None,
    calories: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Search recipes with filters"""
    
    query = db.query(Recipe)
    
    # Title filter (partial match)
    if title:
        query = query.filter(Recipe.title.ilike(f"%{title}%"))
    
    # Cuisine filter (exact match, case-insensitive)
    if cuisine:
        query = query.filter(Recipe.cuisine.ilike(f"%{cuisine}%"))
    
    # Rating filter with operators
    if rating:
        try:
            operator, value = parse_filter(rating)
            if operator == '>=':
                query = query.filter(Recipe.rating >= value)
            elif operator == '<=':
                query = query.filter(Recipe.rating <= value)
            elif operator == '>':
                query = query.filter(Recipe.rating > value)
            elif operator == '<':
                query = query.filter(Recipe.rating < value)
            elif operator == '=':
                query = query.filter(Recipe.rating == value)
        except:
            pass
    
    # Total time filter with operators
    if total_time:
        try:
            operator, value = parse_filter(total_time)
            if operator == '>=':
                query = query.filter(Recipe.total_time >= value)
            elif operator == '<=':
                query = query.filter(Recipe.total_time <= value)
            elif operator == '>':
                query = query.filter(Recipe.total_time > value)
            elif operator == '<':
                query = query.filter(Recipe.total_time < value)
            elif operator == '=':
                query = query.filter(Recipe.total_time == value)
        except:
            pass
    
    # Calories filter (from nutrients JSON)
    if calories:
        try:
            operator, value = parse_filter(calories)
            # Get all recipes and filter by calories in Python
            # (SQLite JSON filtering is limited)
            all_results = query.all()
            filtered_results = []
            
            for recipe in all_results:
                recipe_calories = parse_calories(recipe.nutrients)
                if recipe_calories is not None:
                    if operator == '>=' and recipe_calories >= value:
                        filtered_results.append(recipe)
                    elif operator == '<=' and recipe_calories <= value:
                        filtered_results.append(recipe)
                    elif operator == '>' and recipe_calories > value:
                        filtered_results.append(recipe)
                    elif operator == '<' and recipe_calories < value:
                        filtered_results.append(recipe)
                    elif operator == '=' and recipe_calories == value:
                        filtered_results.append(recipe)
            
            return {"data": filtered_results}
        except:
            pass
    
    # Execute query
    results = query.all()
    
    return {"data": results}
