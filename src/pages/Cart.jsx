import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';
import { FREE_DELIVERY_THRESHOLD } from '../data/foodData';

function EmptyCartIllustration() {
  return (
    <svg
      width="170"
      height="140"
      viewBox="0 0 170 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ margin: '0 auto 1.25rem' }}
      aria-hidden="true"
    >
      <circle cx="85" cy="70" r="56" fill="#FFF3EC" />
      <path
        d="M42 46H54L64 94H118L128 58H58"
        stroke="#FF6B2C"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="71" cy="108" r="6" fill="#1E1E24" />
      <circle cx="111" cy="108" r="6" fill="#1E1E24" />
      <path d="M84 68L98 82M98 68L84 82" stroke="#E85517" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Cart() {
  const { cartItems, totalItems, subtotal, deliveryFee, totalAmount, clearCart } = useCart();
  const amountRemainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  return (
    <div className="page-enter">
      <section className="page-banner">
        <div className="container">
          <h1>Your Shopping Cart</h1>
          <p>Review your selected dishes, adjust quantities, and proceed to checkout.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {cartItems.length === 0 ? (
            <div className="empty-state-box">
              <EmptyCartIllustration />
              <h2>Your cart is currently empty</h2>
              <p>
                Looks like you haven&apos;t added any delicious food yet. Explore our menu and pick
                your favorites!
              </p>
              <Link to="/menu" className="btn btn-primary btn-lg">
                <ShoppingBag size={18} />
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1rem',
                  }}
                >
                  <h2 style={{ fontSize: '1.2rem' }}>
                    Cart Items ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                  </h2>
                  <button
                    type="button"
                    className="btn btn-danger-outline btn-sm"
                    onClick={clearCart}
                  >
                    <Trash2 size={15} />
                    Clear Cart
                  </button>
                </div>

                <div className="cart-items-list">
                  {cartItems.map((item) => (
                    <CartItem key={item.id} item={item} />
                  ))}
                </div>
              </div>

              <aside className="summary-card" aria-label="Order Summary">
                <h2>Bill Summary</h2>

                {amountRemainingForFree > 0 ? (
                  <div
                    className="delivery-hint"
                    style={{ backgroundColor: '#FFF3EC', color: '#9A3412' }}
                  >
                    Add ₹{amountRemainingForFree} more to unlock <strong>FREE delivery</strong>!
                  </div>
                ) : (
                  <div className="delivery-hint">
                    You unlocked <strong>FREE delivery</strong> on this order!
                  </div>
                )}

                <div className="summary-row">
                  <span>Items Total ({totalItems})</span>
                  <strong>₹{subtotal}</strong>
                </div>

                <div className="summary-row">
                  <span>Delivery Charges</span>
                  <strong style={{ color: deliveryFee === 0 ? 'var(--color-veg)' : 'inherit' }}>
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </strong>
                </div>

                <div className="summary-row total">
                  <span>Final Total</span>
                  <span>₹{totalAmount}</span>
                </div>

                <div className="summary-actions">
                  <Link to="/checkout" className="btn btn-primary btn-lg btn-block">
                    Proceed to Checkout
                    <ArrowRight size={18} />
                  </Link>
                  <Link to="/menu" className="btn btn-outline btn-block">
                    Continue Shopping
                  </Link>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
