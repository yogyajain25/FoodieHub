import { Link } from 'react-router-dom';
import { Home as HomeIcon, UtensilsCrossed } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="section page-enter">
      <div className="container">
        <div className="empty-state-box">
          <h1 style={{ fontSize: '3rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>
            404
          </h1>
          <h2>Page Not Found</h2>
          <p>The page you are looking for does not exist or may have moved.</p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
            <Link to="/" className="btn btn-primary">
              <HomeIcon size={17} />
              Back to Home
            </Link>
            <Link to="/menu" className="btn btn-outline">
              <UtensilsCrossed size={17} />
              Explore Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
