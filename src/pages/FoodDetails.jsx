import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Heart, Minus, Plus, ShoppingBag, Star } from 'lucide-react';
import FoodCard from '../components/FoodCard';
import { useCart } from '../context/CartContext';
import { foodData } from '../data/foodData';

const FALLBACK_IMAGE = '/images/fallback-food.svg';

export default function FoodDetails() {
  const { id } = useParams();
  const { addToCart, toggleFavourite, isFavourite } = useCart();
  const [quantity, setQuantity] = useState(1);

  const food = foodData.find((item) => item.id === id);

  // Reset quantity selector when switching to another dish
  useEffect(() => {
    setQuantity(1);
  }, [id]);

  if (!food) {
    return (
      <section className="section page-enter">
        <div className="container">
          <div className="empty-state-box">
            <h2>Dish Not Found</h2>
            <p>The requested food item does not exist or may have been removed from the menu.</p>
            <Link to="/menu" className="btn btn-primary">
              Back to Menu
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const relatedDishes = foodData
    .filter((item) => item.category === food.category && item.id !== food.id)
    .slice(0, 4);

  const favourite = isFavourite(food.id);

  return (
    <div className="page-enter">
      <section className="section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/menu">Menu</Link>
            <span>/</span>
            <Link to={`/menu?category=${encodeURIComponent(food.category)}`}>{food.category}</Link>
            <span>/</span>
            <strong style={{ color: 'var(--color-charcoal)' }}>{food.name}</strong>
          </nav>

          <div className="details-layout">
            <div className="details-image-wrap">
              <img
                src={food.image}
                alt={food.name}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
              />
            </div>

            <div>
              <div className="details-meta-row">
                {food.isVeg && (
                  <span className="veg-indicator" title="Vegetarian">
                    <span />
                  </span>
                )}
                <span className="category-tag">{food.category}</span>
                {food.isPopular && <span className="popular-pill">Customer Favorite</span>}
                <span className="rating-badge">
                  <Star size={14} fill="#F59E0B" color="#F59E0B" />
                  {food.rating} ({food.reviews} reviews)
                </span>
              </div>

              <h1 className="details-title">{food.name}</h1>
              <div className="details-price">₹{food.price}</div>
              <p className="details-desc">{food.description}</p>

              <div className="details-highlights">
                <div className="details-highlight-box">
                  <Clock size={18} color="#FF6B2C" />
                  <div>
                    <strong>Prep &amp; Delivery</strong>
                    <div style={{ color: 'var(--color-text-muted)' }}>{food.prepTime}</div>
                  </div>
                </div>
                <div className="details-highlight-box">
                  <ShoppingBag size={18} color="#FF6B2C" />
                  <div>
                    <strong>Item Subtotal</strong>
                    <div style={{ color: 'var(--color-text-muted)' }}>
                      ₹{food.price * quantity} ({quantity} {quantity === 1 ? 'unit' : 'units'})
                    </div>
                  </div>
                </div>
              </div>

              <div className="details-actions">
                <div className="qty-stepper" aria-label="Select quantity">
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label="Decrease quantity"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="qty-value">{quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label="Increase quantity"
                    disabled={quantity >= 20}
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  onClick={() => addToCart(food, quantity)}
                >
                  <ShoppingBag size={18} />
                  Add to Cart &bull; ₹{food.price * quantity}
                </button>

                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => toggleFavourite(food)}
                >
                  <Heart
                    size={18}
                    color={favourite ? '#e11d48' : 'currentColor'}
                    fill={favourite ? '#e11d48' : 'none'}
                  />
                  {favourite ? 'Saved' : 'Favourite'}
                </button>
              </div>

              <div style={{ marginTop: '1.5rem' }}>
                <Link
                  to="/menu"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    fontWeight: 600,
                    color: 'var(--color-text-muted)',
                  }}
                >
                  <ArrowLeft size={16} />
                  Back to Full Menu
                </Link>
              </div>
            </div>
          </div>

          {relatedDishes.length > 0 && (
            <div style={{ marginTop: '3.5rem' }}>
              <div className="section-header">
                <div>
                  <span className="section-eyebrow">More to Explore</span>
                  <h2 className="section-title">More in {food.category}</h2>
                </div>
              </div>
              <div className="food-grid">
                {relatedDishes.map((item) => (
                  <FoodCard key={item.id} food={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
