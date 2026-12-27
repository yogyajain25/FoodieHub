import { Link } from 'react-router-dom';
import {
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
  UtensilsCrossed,
  Youtube,
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo footer-brand">
              <span className="brand-icon" aria-hidden="true">
                <UtensilsCrossed size={20} />
              </span>
              <span>
                Foodie<span className="brand-accent">Hub</span>
              </span>
            </Link>
            <p className="footer-text">
              Freshly prepared meals, snacks, desserts, and beverages delivered straight to your
              doorstep. Built as an interactive React &amp; LocalStorage frontend demonstration.
            </p>
            <div className="social-links" aria-label="Social Media">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                className="social-link"
                aria-label="Instagram (demo)"
                title="Instagram (Demo link)"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#facebook"
                onClick={(e) => e.preventDefault()}
                className="social-link"
                aria-label="Facebook (demo)"
                title="Facebook (Demo link)"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#twitter"
                onClick={(e) => e.preventDefault()}
                className="social-link"
                aria-label="Twitter (demo)"
                title="Twitter (Demo link)"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#youtube"
                onClick={(e) => e.preventDefault()}
                className="social-link"
                aria-label="YouTube (demo)"
                title="YouTube (Demo link)"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/menu">Explore Menu</Link>
              </li>
              <li>
                <Link to="/cart">Shopping Cart</Link>
              </li>
              <li>
                <Link to="/profile">Profile &amp; Orders</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Popular Categories</h3>
            <ul className="footer-links">
              <li>
                <Link to="/menu?category=Pizza">Pizza</Link>
              </li>
              <li>
                <Link to="/menu?category=Burger">Burgers</Link>
              </li>
              <li>
                <Link to="/menu?category=Indian">Indian Food</Link>
              </li>
              <li>
                <Link to="/menu?category=Chinese">Chinese</Link>
              </li>
              <li>
                <Link to="/menu?category=Desserts">Desserts</Link>
              </li>
              <li>
                <Link to="/menu?category=Drinks">Beverages</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Contact Info</h3>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={17} />
                <span>42 MG Road, Indiranagar, Bengaluru 560038 (Demo)</span>
              </li>
              <li>
                <Phone size={17} />
                <span>+91 98765 43210</span>
              </li>
              <li>
                <Mail size={17} />
                <span>hello@foodiehub.demo</span>
              </li>
              <li>
                <Clock size={17} />
                <span>Open Daily: 10:00 AM – 11:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} FoodieHub. College Industrial Training Frontend Project.</p>
          <p>Powered by React, React Router &amp; LocalStorage.</p>
        </div>
      </div>
    </footer>
  );
}
