import React, { useState } from 'react';
import './RecipeDrawer.css';

const RecipeDrawer = ({ recipe, isOpen, onClose }) => {
  const [timeExpanded, setTimeExpanded] = useState(false);

  if (!recipe) return null;

  const parseCalories = (nutrients) => {
    if (!nutrients || !nutrients.calories) return null;
    return nutrients.calories;
  };

  return (
    <>
      {isOpen && <div className="drawer-overlay" onClick={onClose}></div>}
      <div className={`drawer ${isOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <div>
            <h2>{recipe.title}</h2>
            <p className="cuisine-tag">{recipe.cuisine || 'Unknown Cuisine'}</p>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="drawer-content">
          {/* Description */}
          <div className="info-section">
            <div className="info-row">
              <span className="info-label">Description:</span>
              <span className="info-value">{recipe.description || 'No description available.'}</span>
            </div>
          </div>

          {/* Total Time (Expandable) */}
          <div className="info-section">
            <div 
              className="info-row expandable" 
              onClick={() => setTimeExpanded(!timeExpanded)}
            >
              <span className="info-label">
                Total Time: 
                <span className="expand-icon">{timeExpanded ? '▼' : '▶'}</span>
              </span>
              <span className="info-value">{recipe.total_time ? `${recipe.total_time} minutes` : 'N/A'}</span>
            </div>
            {timeExpanded && (
              <div className="time-breakdown">
                <div className="time-item">
                  <span>Prep Time:</span>
                  <span>{recipe.prep_time ? `${recipe.prep_time} min` : 'N/A'}</span>
                </div>
                <div className="time-item">
                  <span>Cook Time:</span>
                  <span>{recipe.cook_time ? `${recipe.cook_time} min` : 'N/A'}</span>
                </div>
              </div>
            )}
          </div>

          {/* Serves */}
          <div className="info-section">
            <div className="info-row">
              <span className="info-label">Serves:</span>
              <span className="info-value">{recipe.serves || 'N/A'}</span>
            </div>
          </div>

          {/* Nutrition */}
          {recipe.nutrients && (
            <div className="nutrition-section">
              <h3>Nutrition Information</h3>
              <table className="nutrition-table">
                <tbody>
                  <tr>
                    <td>Calories</td>
                    <td>{recipe.nutrients.calories || 'N/A'}</td>
                  </tr>
                  <tr>
                    <td>Carbohydrates</td>
                    <td>{recipe.nutrients.carbohydrateContent || 'N/A'}</td>
                  </tr>
                  <tr>
                    <td>Cholesterol</td>
                    <td>{recipe.nutrients.cholesterolContent || 'N/A'}</td>
                  </tr>
                  <tr>
                    <td>Fiber</td>
                    <td>{recipe.nutrients.fiberContent || 'N/A'}</td>
                  </tr>
                  <tr>
                    <td>Protein</td>
                    <td>{recipe.nutrients.proteinContent || 'N/A'}</td>
                  </tr>
                  <tr>
                    <td>Saturated Fat</td>
                    <td>{recipe.nutrients.saturatedFatContent || 'N/A'}</td>
                  </tr>
                  <tr>
                    <td>Sodium</td>
                    <td>{recipe.nutrients.sodiumContent || 'N/A'}</td>
                  </tr>
                  <tr>
                    <td>Sugar</td>
                    <td>{recipe.nutrients.sugarContent || 'N/A'}</td>
                  </tr>
                  <tr>
                    <td>Fat</td>
                    <td>{recipe.nutrients.fatContent || 'N/A'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default RecipeDrawer;
