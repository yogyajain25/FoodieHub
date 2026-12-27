import { MENU_CATEGORIES } from '../data/foodData';

export default function CategoryFilter({ activeCategory, onSelectCategory }) {
  return (
    <div className="category-filter" role="tablist" aria-label="Food Categories">
      {MENU_CATEGORIES.map((category) => (
        <button
          key={category}
          type="button"
          role="tab"
          aria-selected={activeCategory === category}
          className={`category-pill ${activeCategory === category ? 'active' : ''}`}
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
