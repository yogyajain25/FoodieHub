import { Link } from 'react-router-dom';
import { Code2, HeartHandshake, Leaf, ShieldCheck, Truck, Utensils } from 'lucide-react';

export default function About() {
  return (
    <div className="page-enter">
      <section className="page-banner">
        <div className="container">
          <h1>About FoodieHub</h1>
          <p>
            A modern frontend online food ordering experience built with React, semantic HTML5,
            CSS3, and LocalStorage persistence.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-grid">
            <article className="info-card">
              <div className="feature-icon" aria-hidden="true">
                <Utensils size={24} />
              </div>
              <h2 style={{ fontSize: '1.2rem', marginBottom: '0.6rem' }}>Who We Are</h2>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.94rem' }}>
                FoodieHub brings together beloved pizzas, crispy burgers, authentic Indian dishes,
                Chinese bowls, snacks, desserts, and chilled drinks in one simple, clean digital menu.
              </p>
            </article>

            <article className="info-card">
              <div className="feature-icon" aria-hidden="true">
                <HeartHandshake size={24} />
              </div>
              <h2 style={{ fontSize: '1.2rem', marginBottom: '0.6rem' }}>Project Purpose</h2>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.94rem' }}>
                Developed as a College Industrial Training Project, FoodieHub demonstrates real-world
                single-page application patterns including Context state management, dynamic routing,
                search/filter algorithms, and form validation.
              </p>
            </article>

            <article className="info-card">
              <div className="feature-icon" aria-hidden="true">
                <ShieldCheck size={24} />
              </div>
              <h2 style={{ fontSize: '1.2rem', marginBottom: '0.6rem' }}>Our Mission</h2>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.94rem' }}>
                Deliver a fast, accessible, mobile-friendly ordering journey where users can explore
                dishes effortlessly, customize quantities, save favourites, and track demo orders
                locally without external servers.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">What Makes It Work</span>
              <h2 className="section-title">Services &amp; Technical Highlights</h2>
            </div>
            <Link to="/menu" className="btn btn-primary btn-sm">
              Try Ordering Now
            </Link>
          </div>

          <div className="features-grid">
            <article className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                <Leaf size={22} />
              </div>
              <h3>Curated Fresh Menu</h3>
              <p>21 sample dishes across 7 food categories with ratings, prices in ₹, and details.</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                <Truck size={22} />
              </div>
              <h3>Smart Cart &amp; Billing</h3>
              <p>Live subtotal calculation, automatic free delivery at ₹499+, and quantity guards.</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                <Code2 size={22} />
              </div>
              <h3>React Context + Hooks</h3>
              <p>
                Powered by <code>useState</code>, <code>useEffect</code>, and{' '}
                <code>useContext</code> with zero unnecessary external bloat.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                <ShieldCheck size={22} />
              </div>
              <h3>LocalStorage Persistence</h3>
              <p>
                Cart items, saved favourites, user profile, and order history remain intact after
                page reload.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
