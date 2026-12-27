import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Leaf,
  Search,
  ShoppingBag,
  Sparkles,
  Tag,
  Truck,
} from 'lucide-react';
import FoodCard from '../components/FoodCard';
import { HOME_POPULAR_CATEGORIES, foodData } from '../data/foodData';

const HERO_FALLBACK = '/images/fallback-food.svg';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Leaf,
    title: 'Fresh Food',
    description:
      'Every dish is prepared to order using handpicked vegetables, authentic spices, and quality ingredients.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description:
      'Hot and hygienic meals packed carefully and dispatched swiftly right to your doorstep.',
  },
  {
    icon: ShoppingBag,
    title: 'Easy Ordering',
    description:
      'Browse categories, search dishes, customize quantities, and check out in just a few clicks.',
  },
  {
    icon: Tag,
    title: 'Affordable Prices',
    description:
      'Student-friendly pricing in ₹ with zero hidden charges and free delivery on orders above ₹499.',
  },
];

export default function Home() {
  const [heroQuery, setHeroQuery] = useState('');
  const navigate = useNavigate();

  const popularDishes = foodData.filter((item) => item.isPopular).slice(0, 8);

  const handleHeroSearch = (event) => {
    event.preventDefault();
    const trimmed = heroQuery.trim();
    if (trimmed) {
      navigate(`/menu?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/menu');
    }
  };

  return (
    <div className="page-enter">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-badge">
              <Sparkles size={15} />
              Freshly Cooked &amp; Delivered Fast
            </span>
            <h1 className="hero-title">
              Delicious Food, <span>Delivered</span> to Your Doorstep.
            </h1>
            <p className="hero-subtitle">
              Craving wood-fired pizza, smoky paneer tikka, cheesy burgers, or chilled cold coffee?
              Explore freshly prepared meals crafted for great taste and quick delivery.
            </p>

            <form className="hero-search-form" onSubmit={handleHeroSearch} role="search">
              <div className="hero-search-input-wrap">
                <Search size={18} aria-hidden="true" />
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search for Pizza, Biryani, Burger..."
                  aria-label="Search food items"
                />
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                Search
              </button>
            </form>

            <div className="hero-cta-row">
              <Link to="/menu" className="btn btn-primary btn-lg">
                Order Now
                <ArrowRight size={18} />
              </Link>
              <div className="hero-stats">
                <div>
                  <strong>20+</strong>
                  <div>Fresh Dishes</div>
                </div>
                <div>
                  <strong>30 Min</strong>
                  <div>Avg. Delivery</div>
                </div>
                <div>
                  <strong>Free</strong>
                  <div>Orders ₹499+</div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-image-frame">
              <img
                src="/images/hero-food.jpg"
                alt="Freshly served pizza, gourmet burger, paneer tikka, and crispy fries"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = HERO_FALLBACK;
                }}
              />
            </div>
            <div className="hero-float-card">
              <div className="hero-float-icon">
                <Clock size={20} />
              </div>
              <div>
                <strong>Hot &amp; Hygienic</strong>
                <div style={{ fontSize: '0.8rem', color: '#616571' }}>
                  Prepared fresh on every order
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Browse by Craving</span>
              <h2 className="section-title">Popular Categories</h2>
              <p className="section-subtitle">
                Pick a cuisine to jump straight to your favorite dishes.
              </p>
            </div>
            <Link to="/menu" className="btn btn-outline btn-sm">
              Explore All Menu
            </Link>
          </div>

          <div className="categories-grid">
            {HOME_POPULAR_CATEGORIES.map((category) => (
              <Link
                key={category.id}
                to={`/menu?category=${encodeURIComponent(category.filterCategory)}`}
                className="category-card"
              >
                <div className="category-thumb">
                  <img
                    src={category.image}
                    alt={category.label}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = HERO_FALLBACK;
                    }}
                  />
                </div>
                <h3>{category.label}</h3>
                <p>{category.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Dishes Section */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Customer Favorites</span>
              <h2 className="section-title">Popular Dishes</h2>
              <p className="section-subtitle">
                Most ordered dishes loved for flavor, freshness, and value.
              </p>
            </div>
            <Link to="/menu" className="btn btn-primary btn-sm">
              View Full Menu
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="food-grid">
            {popularDishes.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose FoodieHub Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Our Promise</span>
              <h2 className="section-title">Why Choose FoodieHub</h2>
              <p className="section-subtitle">
                Designed to make food discovery and online ordering effortless.
              </p>
            </div>
          </div>

          <div className="features-grid">
            {WHY_CHOOSE_ITEMS.map((feature) => {
              const Icon = feature.icon;
              return (
                <article key={feature.title} className="feature-card">
                  <div className="feature-icon" aria-hidden="true">
                    <Icon size={24} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
