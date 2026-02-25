from pydantic import BaseModel
from typing import Optional, Dict, Any

class RecipeBase(BaseModel):
    cuisine: Optional[str] = None
    title: str
    rating: Optional[float] = None
    prep_time: Optional[int] = None
    cook_time: Optional[int] = None
    total_time: Optional[int] = None
    description: Optional[str] = None
    nutrients: Optional[Dict[str, Any]] = None
    serves: Optional[str] = None

class RecipeResponse(RecipeBase):
    id: int

    class Config:
        from_attributes = True

class PaginatedRecipeResponse(BaseModel):
    page: int
    limit: int
    total: int
    data: list[RecipeResponse]
