import json
import math
from sqlalchemy.orm import Session
from database import SessionLocal, engine, Base
from models import Recipe

def is_nan(value):
    """Check if a value is NaN"""
    if value is None:
        return True
    if isinstance(value, float) and math.isnan(value):
        return True
    if isinstance(value, str) and value.lower() == 'nan':
        return True
    return False

def clean_value(value):
    """Convert NaN values to None"""
    if is_nan(value):
        return None
    return value

def parse_calories(nutrients):
    """Extract numeric calories from nutrients"""
    if not nutrients or 'calories' not in nutrients:
        return None
    
    calories_str = nutrients.get('calories', '')
    if isinstance(calories_str, str):
        # Extract numeric part from "389 kcal"
        try:
            return float(calories_str.split()[0])
        except:
            return None
    return calories_str

def load_recipes_from_json(json_file_path: str):
    """Load recipes from JSON file into database"""
    
    # Create tables
    Base.metadata.create_all(bind=engine)
    
    # Read JSON file
    with open(json_file_path, 'r', encoding='utf-8') as f:
        recipes_data = json.load(f)
    
    # Create database session
    db = SessionLocal()
    
    try:
        # Clear existing data (optional)
        db.query(Recipe).delete()
        
        # Insert recipes
        for recipe_data in recipes_data:
            recipe = Recipe(
                cuisine=clean_value(recipe_data.get('cuisine')),
                title=recipe_data.get('title', 'Untitled'),
                rating=clean_value(recipe_data.get('rating')),
                prep_time=clean_value(recipe_data.get('prep_time')),
                cook_time=clean_value(recipe_data.get('cook_time')),
                total_time=clean_value(recipe_data.get('total_time')),
                description=recipe_data.get('description', ''),
                nutrients=recipe_data.get('nutrients', {}),
                serves=recipe_data.get('serves', '')
            )
            db.add(recipe)
        
        db.commit()
        print(f"Successfully loaded {len(recipes_data)} recipes into database!")
        
    except Exception as e:
        db.rollback()
        print(f"Error loading data: {e}")
        raise
    finally:
        db.close()

if __name__ == "__main__":
    # Update this path to your JSON file
    json_file_path = "recipes.json"
    load_recipes_from_json(json_file_path)
