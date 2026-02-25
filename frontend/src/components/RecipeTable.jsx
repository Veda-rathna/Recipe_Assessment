import React from 'react';
import './RecipeTable.css';

const StarRating = ({ rating }) => {
  if (!rating) return <span className="no-rating">No rating</span>;
  
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  
  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars.push(<span key={i} className="star filled">★</span>);
    } else if (i === fullStars && hasHalfStar) {
      stars.push(<span key={i} className="star half">★</span>);
    } else {
      stars.push(<span key={i} className="star empty">★</span>);
    }
  }
  
  return (
    <div className="star-rating">
      {stars}
      <span className="rating-value">{rating.toFixed(1)}</span>
    </div>
  );
};

const RecipeTable = ({ recipes, onRowClick, filters, onFilterChange, onApplyFilters, onClearFilters }) => {
  const truncateText = (text, maxLength = 50) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  const handleKeyPress = (e, field) => {
    if (e.key === 'Enter') {
      onApplyFilters();
    }
  };

  return (
    <div className="recipe-table-container">
      <div className="filter-section">
        <h3>🔍 Filter Recipes</h3>
        <div className="filter-inputs">
          <input
            type="text"
            placeholder="Search by title..."
            value={filters.title}
            onChange={(e) => onFilterChange('title', e.target.value)}
            onKeyPress={(e) => handleKeyPress(e, 'title')}
          />
          <input
            type="text"
            placeholder="Cuisine..."
            value={filters.cuisine}
            onChange={(e) => onFilterChange('cuisine', e.target.value)}
            onKeyPress={(e) => handleKeyPress(e, 'cuisine')}
          />
          <input
            type="text"
            placeholder="Rating (e.g., >=4.5)"
            value={filters.rating}
            onChange={(e) => onFilterChange('rating', e.target.value)}
            onKeyPress={(e) => handleKeyPress(e, 'rating')}
          />
          <input
            type="text"
            placeholder="Total time (e.g., <=60)"
            value={filters.total_time}
            onChange={(e) => onFilterChange('total_time', e.target.value)}
            onKeyPress={(e) => handleKeyPress(e, 'total_time')}
          />
          <input
            type="text"
            placeholder="Calories (e.g., <=400)"
            value={filters.calories}
            onChange={(e) => onFilterChange('calories', e.target.value)}
            onKeyPress={(e) => handleKeyPress(e, 'calories')}
          />
        </div>
        <div className="filter-buttons">
          <button className="btn-apply" onClick={onApplyFilters}>Apply Filters</button>
          <button className="btn-clear" onClick={onClearFilters}>Clear</button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="recipe-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Cuisine</th>
              <th>Rating</th>
              <th>Total Time (min)</th>
              <th>Serves</th>
            </tr>
          </thead>
          <tbody>
            {recipes.map((recipe) => (
              <tr key={recipe.id} onClick={() => onRowClick(recipe)} className="recipe-row">
                <td className="title-cell" title={recipe.title}>
                  {truncateText(recipe.title, 60)}
                </td>
                <td>{recipe.cuisine || 'N/A'}</td>
                <td>
                  <StarRating rating={recipe.rating} />
                </td>
                <td>{recipe.total_time || 'N/A'}</td>
                <td>{recipe.serves || 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecipeTable;
