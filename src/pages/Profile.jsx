import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ClipboardList,
  Heart,
  Info,
  LogOut,
  RefreshCw,
  Save,
  User,
} from 'lucide-react';
import FoodCard from '../components/FoodCard';
import { useCart } from '../context/CartContext';
import { foodData } from '../data/foodData';

export default function Profile() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, saveUserProfile, logoutUser, orders, reorderItems, favourites } = useCart();

  const initialTab = searchParams.get('tab');
  const validTab = ['profile', 'orders', 'favourites'].includes(initialTab)
    ? initialTab
    : 'profile';

  const [activeTab, setActiveTab] = useState(validTab);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    mobile: user?.mobile || '',
    address: user?.address || '',
    city: user?.city || '',
    pincode: user?.pincode || '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    if (['profile', 'orders', 'favourites'].includes(paramTab)) {
      setActiveTab(paramTab);
    }
  }, [searchParams]);

  useEffect(() => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      mobile: user?.mobile || '',
      address: user?.address || '',
      city: user?.city || '',
      pincode: user?.pincode || '',
    });
  }, [user]);

  const switchTab = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSaveProfile = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.mobile.trim() && !/^[6-9]\d{9}$/.test(formData.mobile.trim())) {
      nextErrors.mobile = 'Enter a valid 10-digit mobile number.';
    }
    if (formData.pincode.trim() && !/^\d{6}$/.test(formData.pincode.trim())) {
      nextErrors.pincode = 'Enter a valid 6-digit pincode.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    saveUserProfile({
      name: formData.name.trim(),
      email: formData.email.trim(),
      mobile: formData.mobile.trim(),
      address: formData.address.trim(),
      city: formData.city.trim(),
      pincode: formData.pincode.trim(),
    });
  };

  const favouriteDishes = foodData.filter((item) => favourites.includes(item.id));

  return (
    <div className="page-enter">
      <section className="page-banner">
        <div className="container">
          <h1>{user?.name ? `Welcome, ${user.name}` : 'Account, Orders & Favourites'}</h1>
          <p>
            Manage your LocalStorage demo profile, view order history, and access saved favourite
            dishes.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="profile-tabs" role="tablist" aria-label="Account sections">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'profile'}
              className={`category-pill ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => switchTab('profile')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <User size={16} />
                Demo Login &amp; Profile
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'orders'}
              className={`category-pill ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => switchTab('orders')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <ClipboardList size={16} />
                Order History ({orders.length})
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'favourites'}
              className={`category-pill ${activeTab === 'favourites' ? 'active' : ''}`}
              onClick={() => switchTab('favourites')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Heart size={16} />
                Favourites ({favouriteDishes.length})
              </span>
            </button>
          </div>

          {activeTab === 'profile' && (
            <div className="checkout-card" style={{ maxWidth: '720px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  marginBottom: '1rem',
                }}
              >
                <h2 style={{ marginBottom: 0 }}>
                  {user ? 'Your Saved Profile' : 'Sign In / Save Delivery Profile'}
                </h2>
                {user && (
                  <button
                    type="button"
                    className="btn btn-danger-outline btn-sm"
                    onClick={logoutUser}
                  >
                    <LogOut size={15} />
                    Sign Out
                  </button>
                )}
              </div>

              <div className="demo-banner" style={{ marginBottom: '1.25rem' }}>
                <Info size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  Saving your profile stores your name and delivery address in browser{' '}
                  <strong>LocalStorage</strong> so Checkout is automatically pre-filled.
                </div>
              </div>

              <form onSubmit={handleSaveProfile} noValidate>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="profile-name" className="form-label">
                      Full Name *
                    </label>
                    <input
                      id="profile-name"
                      name="name"
                      type="text"
                      className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      placeholder="e.g., Priya Verma"
                      value={formData.name}
                      onChange={handleFieldChange}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="profile-email" className="form-label">
                      Email Address *
                    </label>
                    <input
                      id="profile-email"
                      name="email"
                      type="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      placeholder="priya@example.com"
                      value={formData.email}
                      onChange={handleFieldChange}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="profile-mobile" className="form-label">
                      Mobile Number
                    </label>
                    <input
                      id="profile-mobile"
                      name="mobile"
                      type="tel"
                      maxLength={10}
                      className={`form-control ${errors.mobile ? 'is-invalid' : ''}`}
                      placeholder="10-digit mobile"
                      value={formData.mobile}
                      onChange={handleFieldChange}
                    />
                    {errors.mobile && <span className="form-error">{errors.mobile}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="profile-city" className="form-label">
                      City
                    </label>
                    <input
                      id="profile-city"
                      name="city"
                      type="text"
                      className="form-control"
                      placeholder="City"
                      value={formData.city}
                      onChange={handleFieldChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="profile-pincode" className="form-label">
                      Pincode
                    </label>
                    <input
                      id="profile-pincode"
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

                  <div className="form-group full-width">
                    <label htmlFor="profile-address" className="form-label">
                      Default Delivery Address
                    </label>
                    <textarea
                      id="profile-address"
                      name="address"
                      rows={3}
                      className="form-control"
                      placeholder="House/Flat No., Street, Landmark"
                      value={formData.address}
                      onChange={handleFieldChange}
                    />
                  </div>
                </div>

                <div style={{ marginTop: '1.25rem' }}>
                  <button type="submit" className="btn btn-primary">
                    <Save size={17} />
                    {user ? 'Update Saved Profile' : 'Save & Sign In (Demo)'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              {orders.length === 0 ? (
                <div className="empty-state-box">
                  <h2>No orders placed yet</h2>
                  <p>Once you place an order, it will appear here with full receipt details.</p>
                  <Link to="/menu" className="btn btn-primary">
                    Browse Menu
                  </Link>
                </div>
              ) : (
                <div className="order-history-list">
                  {orders.map((order) => (
                    <article key={order.id} className="order-history-card">
                      <div className="order-history-head">
                        <div>
                          <strong style={{ fontSize: '1.05rem' }}>Order {order.id}</strong>
                          <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
                            {new Date(order.createdAt).toLocaleString('en-IN', {
                              dateStyle: 'medium',
                              timeStyle: 'short',
                            })}{' '}
                            &bull; {order.paymentMethod}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <span className="category-tag">{order.status}</span>
                          <strong style={{ fontSize: '1.1rem' }}>₹{order.totalAmount}</strong>
                        </div>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '0.6rem',
                          marginBottom: '1rem',
                          fontSize: '0.9rem',
                          color: 'var(--color-text-muted)',
                        }}
                      >
                        {order.items.map((item) => (
                          <span
                            key={item.id}
                            style={{
                              backgroundColor: 'var(--color-bg)',
                              border: '1px solid var(--color-border)',
                              padding: '0.3rem 0.7rem',
                              borderRadius: '999px',
                            }}
                          >
                            {item.name} &times; {item.quantity}
                          </span>
                        ))}
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => reorderItems(order)}
                        >
                          <RefreshCw size={15} />
                          Reorder Items
                        </button>
                        <Link
                          to={`/order-success/${order.id}`}
                          className="btn btn-outline btn-sm"
                        >
                          View Receipt
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'favourites' && (
            <div>
              {favouriteDishes.length === 0 ? (
                <div className="empty-state-box">
                  <h2>No favourite dishes saved</h2>
                  <p>
                    Tap the heart icon on any food card to bookmark your favourite meals here.
                  </p>
                  <Link to="/menu" className="btn btn-primary">
                    Explore Menu
                  </Link>
                </div>
              ) : (
                <div className="food-grid">
                  {favouriteDishes.map((food) => (
                    <FoodCard key={food.id} food={food} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
