import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CategoryFilter from '../components/CategoryFilter';
import FoodCard from '../components/FoodCard';
import SearchBar from '../components/SearchBar';
import { MENU_CATEGORIES, foodData } from '../data/foodData';

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category');
  const validInitialCategory = MENU_CATEGORIES.includes(initialCategory)
    ? initialCategory
    : 'All Items';

  const [selectedCategory, setSelectedCategory] = useState(validInitialCategory);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [sortOption, setSortOption] = useState('popular');

  // Keep state synced when navigating via category links or hero search
  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramSearch = searchParams.get('search') || '';
    if (paramCat && MENU_CATEGORIES.includes(paramCat)) {
      setSelectedCategory(paramCat);
    } else if (!paramCat) {
      setSelectedCategory('All Items');
    }
    setSearchQuery(paramSearch);
  }, [searchParams]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    const nextParams = new URLSearchParams(searchParams);
    if (category === 'All Items') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', category);
    }
    setSearchParams(nextParams);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    const nextParams = new URLSearchParams(searchParams);
    if (value.trim()) {
      nextParams.set('search', value);
    } else {
      nextParams.delete('search');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleResetFilters = () => {
    setSelectedCategory('All Items');
    setSearchQuery('');
    setSortOption('popular');
    setSearchParams({});
  };

  // Filter by category and food name, then sort
  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredItems = foodData
    .filter((item) => {
      const matchesCategory =
        selectedCategory === 'All Items' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortOption === 'price-asc') return a.price - b.price;
      if (sortOption === 'price-desc') return b.price - a.price;
      // Popular items: prioritize popular flag, then highest rating
      if (a.isPopular !== b.isPopular) return a.isPopular ? -1 : 1;
      return b.rating - a.rating;
    });

  const hasActiveFilters =
    selectedCategory !== 'All Items' || searchQuery.trim() !== '' || sortOption !== 'popular';

  return (
    <div className="page-enter">
      <section className="page-banner">
        <div className="container">
          <h1>Explore Our Menu</h1>
          <p>
            Choose from {foodData.length} freshly prepared pizzas, burgers, Indian classics,
            Chinese bowls, snacks, desserts, and chilled beverages.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="menu-toolbar">
            <div className="menu-controls-top">
              <SearchBar value={searchQuery} onChange={handleSearchChange} />

              <select
                className="sort-select"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                aria-label="Sort food items"
              >
                <option value="popular">Sort: Popular Items</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <CategoryFilter
              activeCategory={selectedCategory}
              onSelectCategory={handleCategoryChange}
            />
          </div>

          <div className="menu-results-meta">
            <span>
              Showing <strong>{filteredItems.length}</strong> of {foodData.length} dishes
              {selectedCategory !== 'All Items' ? ` in ${selectedCategory}` : ''}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={handleResetFilters}
              >
                Reset Filters
              </button>
            )}
          </div>

          {filteredItems.length === 0 ? (
            <div className="empty-state-box">
              <h2>No matching dishes found</h2>
              <p>
                We could not find any food item matching &ldquo;{searchQuery}&rdquo;
                {selectedCategory !== 'All Items' ? ` in ${selectedCategory}` : ''}.
              </p>
              <button type="button" className="btn btn-primary" onClick={handleResetFilters}>
                Show All Menu Items
              </button>
            </div>
          ) : (
            <div className="food-grid">
              {filteredItems.map((food) => (
                <FoodCard key={food.id} food={food} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
