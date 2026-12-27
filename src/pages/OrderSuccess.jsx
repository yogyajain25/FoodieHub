import { Link, useLocation, useParams } from 'react-router-dom';
import { CheckCircle2, ClipboardList, Home as HomeIcon, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function OrderSuccess() {
  const { orderId } = useParams();
  const location = useLocation();
  const { getOrderById, orders } = useCart();

  const order =
    location.state?.order ||
    (orderId ? getOrderById(orderId) : null) ||
    orders[0] ||
    null;

  if (!order) {
    return (
      <section className="section page-enter">
        <div className="container">
          <div className="empty-state-box">
            <h2>No Recent Order Found</h2>
            <p>
              It looks like you haven&apos;t placed an order yet, or your browser storage was
              cleared.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
              <Link to="/menu" className="btn btn-primary">
                <ShoppingBag size={18} />
                Order Food Now
              </Link>
              <Link to="/" className="btn btn-outline">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const formattedDate = new Date(order.createdAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <section className="section page-enter">
      <div className="container">
        <div className="success-card">
          <div className="success-header">
            <div className="success-icon">
              <CheckCircle2 size={40} />
            </div>
            <h1>Order Confirmed!</h1>
            <p style={{ color: 'var(--color-text-muted)', marginTop: '0.4rem' }}>
              Thank you, <strong>{order.customer.name}</strong>! Your delicious meal is being
              prepared.
            </p>
            <span className="order-id-pill">Order ID: {order.id}</span>
            <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>
              Placed on {formattedDate} &bull; Status: <strong>{order.status}</strong>
            </div>
          </div>

          <div className="success-grid">
            <div className="success-box">
              <h3>Delivery Details</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                <strong style={{ color: 'var(--color-charcoal)' }}>{order.customer.name}</strong>
                <br />
                Mobile: {order.customer.mobile}
                <br />
                {order.customer.address}
                <br />
                {order.customer.city} &ndash; {order.customer.pincode}
              </p>
            </div>

            <div className="success-box">
              <h3>Payment &amp; Billing</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                Method: <strong style={{ color: 'var(--color-charcoal)' }}>{order.paymentMethod}</strong>
                <br />
                Subtotal: ₹{order.subtotal}
                <br />
                Delivery: {order.deliveryFee === 0 ? 'FREE' : `₹${order.deliveryFee}`}
                <br />
                <strong style={{ color: 'var(--color-primary)', fontSize: '1.05rem' }}>
                  Total Paid: ₹{order.totalAmount}
                </strong>
              </p>
            </div>
          </div>

          <div className="success-box" style={{ marginBottom: '1.75rem' }}>
            <h3>Ordered Items ({order.items.reduce((acc, item) => acc + item.quantity, 0)})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {order.items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.92rem',
                    paddingBottom: '0.45rem',
                    borderBottom: '1px solid #ece6e0',
                  }}
                >
                  <span>
                    {item.name} &times; {item.quantity}
                  </span>
                  <strong>₹{item.price * item.quantity}</strong>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.85rem',
              justifyContent: 'center',
            }}
          >
            <Link to="/" className="btn btn-primary btn-lg">
              <HomeIcon size={18} />
              Back to Home
            </Link>
            <Link to="/profile?tab=orders" className="btn btn-outline btn-lg">
              <ClipboardList size={18} />
              View Order History
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
