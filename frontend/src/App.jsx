import React, { useState, useEffect } from 'react';
import axios from 'axios';
import RecipeTable from './components/RecipeTable';
import RecipeDrawer from './components/RecipeDrawer';
import Pagination from './components/Pagination';
import './App.css';

const API_BASE_URL = 'http://localhost:8000';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const [totalRecipes, setTotalRecipes] = useState(0);
  
  // Filter state
  const [filters, setFilters] = useState({
    title: '',
    cuisine: '',
    rating: '',
    total_time: '',
    calories: ''
  });

  // Fetch recipes
  const fetchRecipes = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Check if any filters are applied
      const hasFilters = Object.values(filters).some(f => f !== '');
      
      if (hasFilters) {
        // Use search endpoint
        const params = {};
        Object.keys(filters).forEach(key => {
          if (filters[key]) params[key] = filters[key];
        });
        
        const response = await axios.get(`${API_BASE_URL}/api/recipes/search`, { params });
        setRecipes(response.data.data || []);
        setTotalRecipes(response.data.data?.length || 0);
      } else {
        // Use paginated endpoint
        const response = await axios.get(`${API_BASE_URL}/api/recipes`, {
          params: {
            page: currentPage,
            limit: itemsPerPage
          }
        });
        setRecipes(response.data.data || []);
        setTotalRecipes(response.data.total || 0);
      }
    } catch (err) {
      setError('Failed to fetch recipes. Please make sure the backend is running.');
      console.error('Error fetching recipes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, [currentPage, itemsPerPage]);

  const handleRowClick = (recipe) => {
    setSelectedRecipe(recipe);
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleApplyFilters = () => {
    setCurrentPage(1);
    fetchRecipes();
  };

  const handleClearFilters = () => {
    setFilters({
      title: '',
      cuisine: '',
      rating: '',
      total_time: '',
      calories: ''
    });
    setCurrentPage(1);
    setTimeout(fetchRecipes, 0);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🍳 Recipe Collection</h1>
        <p>Browse and search delicious recipes from around the world</p>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {loading ? (
          <div className="loading">Loading recipes...</div>
        ) : recipes.length === 0 ? (
          <div className="no-data">
            <h2>No Recipes Found</h2>
            <p>Try adjusting your filters or check back later.</p>
          </div>
        ) : (
          <>
            <RecipeTable
              recipes={recipes}
              onRowClick={handleRowClick}
              filters={filters}
              onFilterChange={handleFilterChange}
              onApplyFilters={handleApplyFilters}
              onClearFilters={handleClearFilters}
            />
            
            <Pagination
              currentPage={currentPage}
              itemsPerPage={itemsPerPage}
              totalItems={totalRecipes}
              onPageChange={setCurrentPage}
              onItemsPerPageChange={setItemsPerPage}
            />
          </>
        )}
      </main>

      <RecipeDrawer
        recipe={selectedRecipe}
        isOpen={drawerOpen}
        onClose={handleCloseDrawer}
      />
    </div>
  );
}

export default App;
