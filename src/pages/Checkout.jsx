import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, CreditCard, ShoppingBag, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { cartItems, subtotal, deliveryFee, totalAmount, user, placeOrder } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    mobile: user?.mobile || '',
    address: user?.address || '',
    city: user?.city || '',
    pincode: user?.pincode || '',
  });

  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [errors, setErrors] = useState({});

  if (cartItems.length === 0) {
    return (
      <section className="section page-enter">
        <div className="container">
          <div className="empty-state-box">
            <h2>No items to checkout</h2>
            <p>Please add some dishes to your cart before proceeding to checkout.</p>
            <Link to="/menu" className="btn btn-primary">
              <ShoppingBag size={18} />
              Browse Menu
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    if (!/^[6-9]\d{9}$/.test(formData.mobile.trim())) {
      nextErrors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }

    if (!formData.address.trim() || formData.address.trim().length < 10) {
      nextErrors.address = 'Please enter a complete delivery address (at least 10 characters).';
    }

    if (!formData.city.trim() || formData.city.trim().length < 2) {
      nextErrors.city = 'Please enter your city name.';
    }

    if (!/^\d{6}$/.test(formData.pincode.trim())) {
      nextErrors.pincode = 'Please enter a valid 6-digit pincode.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePlaceOrder = (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    const cleanedCustomer = {
      name: formData.name.trim(),
      mobile: formData.mobile.trim(),
      address: formData.address.trim(),
      city: formData.city.trim(),
      pincode: formData.pincode.trim(),
    };

    const createdOrder = placeOrder(cleanedCustomer, paymentMethod);
    if (createdOrder) {
      navigate(`/order-success/${createdOrder.id}`, { state: { order: createdOrder } });
    }
  };

  return (
    <div className="page-enter">
      <section className="page-banner">
        <div className="container">
          <h1>Checkout</h1>
          <p>Enter your delivery details and choose your payment method to place the order.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <form className="checkout-layout" onSubmit={handlePlaceOrder} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="checkout-card">
                <h2>Delivery Information</h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="checkout-name" className="form-label">
                      Customer Name *
                    </label>
                    <input
                      id="checkout-name"
                      name="name"
                      type="text"
                      className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      placeholder="e.g., Aarav Sharma"
                      value={formData.name}
                      onChange={handleFieldChange}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="checkout-mobile" className="form-label">
                      Mobile Number *
                    </label>
                    <input
                      id="checkout-mobile"
                      name="mobile"
                      type="tel"
                      maxLength={10}
                      className={`form-control ${errors.mobile ? 'is-invalid' : ''}`}
                      placeholder="10-digit mobile number"
                      value={formData.mobile}
                      onChange={handleFieldChange}
                    />
                    {errors.mobile && <span className="form-error">{errors.mobile}</span>}
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="checkout-address" className="form-label">
                      Delivery Address *
                    </label>
                    <textarea
                      id="checkout-address"
                      name="address"
                      rows={3}
                      className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                      placeholder="House/Flat No., Street, Landmark"
                      value={formData.address}
                      onChange={handleFieldChange}
                    />
                    {errors.address && <span className="form-error">{errors.address}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="checkout-city" className="form-label">
                      City *
                    </label>
                    <input
                      id="checkout-city"
                      name="city"
                      type="text"
                      className={`form-control ${errors.city ? 'is-invalid' : ''}`}
                      placeholder="e.g., Pune"
                      value={formData.city}
                      onChange={handleFieldChange}
                    />
                    {errors.city && <span className="form-error">{errors.city}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="checkout-pincode" className="form-label">
                      Pincode *
                    </label>
                    <input
                      id="checkout-pincode"
                      name="pincode"
                      type="text"
                      maxLength={6}
                      className={`form-control ${errors.pincode ? 'is-invalid' : ''}`}
                      placeholder="6-digit pincode"
                      value={formData.pincode}
                      onChange={handleFieldChange}
                    />
                    {errors.pincode && <span className="form-error">{errors.pincode}</span>}
                  </div>
                </div>
              </div>

              <div className="checkout-card">
                <h2>Payment Method</h2>
                <div className="payment-options">
                  <label
                    className={`payment-option ${
                      paymentMethod === 'Cash on Delivery' ? 'selected' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Cash on Delivery"
                      checked={paymentMethod === 'Cash on Delivery'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div>
                      <strong style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Truck size={16} color="#FF6B2C" />
                        Cash on Delivery
                      </strong>
                      <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
                        Pay when your order arrives at your doorstep.
                      </div>
                    </div>
                  </label>

                  <label
                    className={`payment-option ${
                      paymentMethod === 'Demo Online Payment' ? 'selected' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Demo Online Payment"
                      checked={paymentMethod === 'Demo Online Payment'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div>
                      <strong style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <CreditCard size={16} color="#FF6B2C" />
                        Demo Online Payment
                      </strong>
                      <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
                        Simulated UPI / Card option (Demonstration Only).
                      </div>
                    </div>
                  </label>
                </div>

                {paymentMethod === 'Demo Online Payment' && (
                  <div className="demo-banner" style={{ marginTop: '1rem' }}>
                    <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <strong>Demonstration Only:</strong> No real payment gateway is integrated,
                      and no real money or card details are processed. Clicking &ldquo;Place
                      Order&rdquo; simulates a successful order confirmation locally.
                    </div>
                  </div>
                )}
              </div>
            </div>

            <aside className="summary-card" aria-label="Checkout Summary">
              <h2>Order Summary</h2>

              <div className="checkout-items-mini">
                {cartItems.map((item) => (
                  <div key={item.id} className="checkout-mini-row">
                    <span>
                      {item.name} &times; {item.quantity}
                    </span>
                    <strong>₹{item.price * item.quantity}</strong>
                  </div>
                ))}
              </div>

              <div className="summary-row">
                <span>Subtotal</span>
                <strong>₹{subtotal}</strong>
              </div>

              <div className="summary-row">
                <span>Delivery Charges</span>
                <strong style={{ color: deliveryFee === 0 ? 'var(--color-veg)' : 'inherit' }}>
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </strong>
              </div>

              <div className="summary-row total">
                <span>Final Payable</span>
                <span>₹{totalAmount}</span>
              </div>

              <div className="summary-actions">
                <button type="submit" className="btn btn-primary btn-lg btn-block">
                  <CheckCircle2 size={18} />
                  Place Order &bull; ₹{totalAmount}
                </button>
                <Link to="/cart" className="btn btn-outline btn-block">
                  Back to Cart
                </Link>
              </div>
            </aside>
          </form>
        </div>
      </section>
    </div>
  );
}
