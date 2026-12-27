import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const FALLBACK_IMAGE = '/images/fallback-food.svg';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const lineTotal = item.price * item.quantity;

  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = FALLBACK_IMAGE;
  };

  return (
    <article className="cart-item">
      <Link to={`/food/${item.id}`}>
        <img
          src={item.image}
          alt={item.name}
          className="cart-item-img"
          onError={handleImageError}
        />
      </Link>

      <div className="cart-item-info">
        <div className="cart-item-title-row">
          {item.isVeg && (
            <span className="veg-indicator" title="Vegetarian">
              <span />
            </span>
          )}
          <Link to={`/food/${item.id}`} className="cart-item-title">
            {item.name}
          </Link>
        </div>
        <span className="cart-item-meta">
          {item.category} &bull; ₹{item.price} per item
        </span>
      </div>

      <div className="cart-item-controls">
        <div className="qty-stepper" aria-label={`Quantity controls for ${item.name}`}>
          <button
            type="button"
            className="qty-btn"
            aria-label={`Decrease quantity of ${item.name}`}
            disabled={item.quantity <= 1}
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
          >
            <Minus size={15} />
          </button>
          <span className="qty-value" aria-live="polite">
            {item.quantity}
          </span>
          <button
            type="button"
            className="qty-btn"
            aria-label={`Increase quantity of ${item.name}`}
            disabled={item.quantity >= 20}
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
          >
            <Plus size={15} />
          </button>
        </div>

        <div className="cart-item-total">₹{lineTotal}</div>

        <button
          type="button"
          className="cart-remove-btn"
          aria-label={`Remove ${item.name} from cart`}
          onClick={() => removeFromCart(item.id)}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  );
}
