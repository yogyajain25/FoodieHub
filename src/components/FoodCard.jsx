import { Link } from 'react-router-dom';
import { Heart, Plus, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const FALLBACK_IMAGE = '/images/fallback-food.svg';

export default function FoodCard({ food }) {
  const { addToCart, toggleFavourite, isFavourite } = useCart();
  const favourite = isFavourite(food.id);

  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = FALLBACK_IMAGE;
  };

  return (
    <article className="food-card">
      <div className="food-card-media">
        <Link to={`/food/${food.id}`} aria-label={`View details for ${food.name}`}>
          <img
            src={food.image}
            alt={food.name}
            loading="lazy"
            onError={handleImageError}
          />
        </Link>

        <div className="food-card-badges">
          {food.isVeg && (
            <span className="veg-indicator" title="Vegetarian">
              <span />
            </span>
          )}
          {food.isPopular && <span className="popular-pill">Popular</span>}
        </div>

        <button
          type="button"
          className={`fav-icon-btn ${favourite ? 'is-active' : ''}`}
          aria-label={favourite ? `Remove ${food.name} from favourites` : `Add ${food.name} to favourites`}
          onClick={() => toggleFavourite(food)}
        >
          <Heart size={18} fill={favourite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="food-card-body">
        <span className="food-card-category">{food.category}</span>

        <div className="food-card-top">
          <Link to={`/food/${food.id}`} className="food-card-title">
            {food.name}
          </Link>
          <span className="rating-badge" aria-label={`Rated ${food.rating} out of 5`}>
            <Star size={13} fill="#F59E0B" color="#F59E0B" />
            {food.rating}
          </span>
        </div>

        <p className="food-card-desc">{food.shortDescription}</p>

        <div className="food-card-footer">
          <span className="food-price">₹{food.price}</span>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => addToCart(food, 1)}
          >
            <Plus size={16} />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
