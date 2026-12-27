# FoodieHub — Online Food Ordering Website

FoodieHub is a responsive, client-side online food ordering web application built using **React.js**, **React Router**, **JavaScript ES6+**, **HTML5**, **CSS3**, and **Vite**, designed as a clean, well-structured College Industrial Training Project.

## Features

- **Home Page**: Hero banner with search bar, popular food categories, popular dishes showcase, why-choose highlights, and responsive footer.
- **Interactive Menu**: 21 dishes across 7 categories (`Pizza`, `Burger`, `Indian`, `Chinese`, `Snacks`, `Desserts`, `Drinks`) with live search by food name, category filtering, and sorting (`Popular Items`, `Price: Low to High`, `Price: High to Low`).
- **Food Details Page**: Large dish image, detailed description, ratings, preparation time, quantity selector, favourite toggle, and related dishes.
- **Shopping Cart**: Add/remove items, adjust quantities safely (`1–20`), automatic subtotal/delivery calculation (free delivery at ₹499+, otherwise ₹40), empty cart illustration, and **LocalStorage persistence**.
- **Checkout & Order Confirmation**: Form validation (Customer Name, 10-digit Mobile, Address, City, 6-digit Pincode), payment choice (`Cash on Delivery` & clearly marked `Demo Online Payment`), and Order Success receipt with generated Order ID saved to LocalStorage.
- **Demo Profile, Order History & Favourites**: Save user details locally to pre-fill checkout, view past orders with one-click Reorder, and manage bookmarked favourite dishes.
- **About & Contact Pages**: Project purpose overview and locally validated demo contact form.
- **UX Enhancements**: Mobile hamburger navigation, toast notifications, back-to-top button, and local fallback images.

## Tech Stack

- **React 18** (`useState`, `useEffect`, `useContext`)
- **React Router DOM v6**
- **Vite**
- **Lucide React Icons**
- **CSS3** (Custom properties, CSS Grid, Flexbox, responsive breakpoints)
- **Browser LocalStorage** (Cart, User Profile, Favourites, and Order History)

## Project Structure

```text
├── public/
│   └── images/              # Local dish & hero images + fallback SVG
├── src/
│   ├── components/          # Reusable UI (Navbar, Footer, FoodCard, CartItem, etc.)
│   ├── context/             # CartContext.jsx (Cart, Favourites, Orders, User, Toasts)
│   ├── data/                # foodData.js (Menu items, categories, delivery pricing)
│   ├── pages/               # Home, Menu, FoodDetails, Cart, Checkout, OrderSuccess, About, Contact, Profile
│   ├── styles/              # global.css, components.css, pages.css
│   ├── App.jsx              # Route configuration
│   └── main.jsx             # React entry point
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## Deployment

- Includes `vercel.json` SPA rewrites so client-side React Router routes work seamlessly when deployed on **Vercel**.
- No backend server, database, or paid API keys are required.
