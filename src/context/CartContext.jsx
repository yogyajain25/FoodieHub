import { createContext, useContext, useEffect, useState } from 'react';
import { calculateDeliveryFee } from '../data/foodData';

const CartContext = createContext(null);

const STORAGE_KEYS = {
  CART: 'foodiehub_cart',
  FAVOURITES: 'foodiehub_favourites',
  USER: 'foodiehub_user',
  ORDERS: 'foodiehub_orders',
};

const MAX_ITEM_QUANTITY = 20;

/**
 * Safely read JSON from LocalStorage with fallback on parse or storage errors.
 */
function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/**
 * Safely write JSON to LocalStorage.
 */
function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

/**
 * Normalize and clamp quantities to valid integer bounds (1..20).
 */
function clampQuantity(qty) {
  const parsed = parseInt(qty, 10);
  if (Number.isNaN(parsed) || parsed < 1) return 1;
  return Math.min(parsed, MAX_ITEM_QUANTITY);
}

/**
 * Validate loaded cart array so malformed LocalStorage values cannot break totals.
 */
function sanitizeCart(rawCart) {
  if (!Array.isArray(rawCart)) return [];
  return rawCart
    .filter(
      (item) =>
        item &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.price === 'number' &&
        item.price > 0
    )
    .map((item) => ({
      ...item,
      quantity: clampQuantity(item.quantity),
    }));
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() =>
    sanitizeCart(readStorage(STORAGE_KEYS.CART, []))
  );

  const [favourites, setFavourites] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.FAVOURITES, []);
    return Array.isArray(saved) ? saved.filter((id) => typeof id === 'string') : [];
  });

  const [user, setUser] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.USER, null);
    return saved && typeof saved === 'object' ? saved : null;
  });

  const [orders, setOrders] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.ORDERS, []);
    return Array.isArray(saved) ? saved : [];
  });

  const [toasts, setToasts] = useState([]);

  // Persist state changes to LocalStorage
  useEffect(() => {
    writeStorage(STORAGE_KEYS.CART, cartItems);
  }, [cartItems]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.FAVOURITES, favourites);
  }, [favourites]);

  useEffect(() => {
    if (user) {
      writeStorage(STORAGE_KEYS.USER, user);
    } else {
      try {
        window.localStorage.removeItem(STORAGE_KEYS.USER);
      } catch {
        // Ignore storage errors
      }
    }
  }, [user]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.ORDERS, orders);
  }, [orders]);

  const dismissToast = (toastId) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== toastId));
  };

  const showToast = (message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
    window.setTimeout(() => {
      dismissToast(id);
    }, 2800);
  };

  const addToCart = (foodItem, quantity = 1) => {
    if (!foodItem || !foodItem.id) return;
    const safeQty = clampQuantity(quantity);

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === foodItem.id);
      if (existing) {
        return prev.map((item) =>
          item.id === foodItem.id
            ? { ...item, quantity: clampQuantity(item.quantity + safeQty) }
            : item
        );
      }
      return [
        ...prev,
        {
          id: foodItem.id,
          name: foodItem.name,
          price: foodItem.price,
          image: foodItem.image,
          category: foodItem.category,
          isVeg: foodItem.isVeg,
          quantity: safeQty,
        },
      ];
    });

    showToast(`Added ${foodItem.name} (${safeQty}) to cart`);
  };

  const removeFromCart = (id) => {
    const target = cartItems.find((item) => item.id === id);
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    if (target) {
      showToast(`Removed ${target.name} from cart`, 'info');
    }
  };

  const updateQuantity = (id, newQuantity) => {
    const safeQty = clampQuantity(newQuantity);
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: safeQty } : item))
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const toggleFavourite = (foodItem) => {
    if (!foodItem || !foodItem.id) return;
    const alreadySaved = favourites.includes(foodItem.id);
    if (alreadySaved) {
      setFavourites((prev) => prev.filter((id) => id !== foodItem.id));
      showToast(`Removed ${foodItem.name} from favourites`, 'info');
    } else {
      setFavourites((prev) => [...prev, foodItem.id]);
      showToast(`Saved ${foodItem.name} to favourites`);
    }
  };

  const isFavourite = (id) => favourites.includes(id);

  const saveUserProfile = (profileData) => {
    setUser(profileData);
    showToast('Profile details saved locally');
  };

  const logoutUser = () => {
    setUser(null);
    showToast('Signed out of demo profile', 'info');
  };

  // Automatic cart price calculations
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = calculateDeliveryFee(subtotal);
  const totalAmount = subtotal + deliveryFee;

  const placeOrder = (customerDetails, paymentMethod) => {
    if (cartItems.length === 0) return null;

    const orderId = `FH-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      id: orderId,
      createdAt: new Date().toISOString(),
      items: cartItems.map((item) => ({ ...item })),
      subtotal,
      deliveryFee,
      totalAmount,
      customer: { ...customerDetails },
      paymentMethod,
      status: 'Confirmed (Demo)',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    return newOrder;
  };

  const getOrderById = (orderId) => orders.find((order) => order.id === orderId) || null;

  const reorderItems = (order) => {
    if (!order || !Array.isArray(order.items)) return;
    setCartItems((prev) => {
      const updated = [...prev];
      order.items.forEach((orderItem) => {
        const index = updated.findIndex((item) => item.id === orderItem.id);
        if (index >= 0) {
          updated[index] = {
            ...updated[index],
            quantity: clampQuantity(updated[index].quantity + orderItem.quantity),
          };
        } else {
          updated.push({ ...orderItem, quantity: clampQuantity(orderItem.quantity) });
        }
      });
      return updated;
    });
    showToast(`Added items from order ${order.id} to cart`);
  };

  const value = {
    cartItems,
    totalItems,
    subtotal,
    deliveryFee,
    totalAmount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    favourites,
    toggleFavourite,
    isFavourite,
    user,
    saveUserProfile,
    logoutUser,
    orders,
    placeOrder,
    getOrderById,
    reorderItems,
    toasts,
    showToast,
    dismissToast,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
