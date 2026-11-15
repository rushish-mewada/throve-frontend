"use client";

import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const INITIAL_CART = [];
const INITIAL_WISHLIST = [];

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [cartItems, setCartItems] = useState(INITIAL_CART);
  const [wishlistItems, setWishlistItems] = useState(INITIAL_WISHLIST);
  const [user, setUser] = useState(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Hydrate from localStorage once on client
  useEffect(() => {
    setIsMounted(true);
    try {
      // 1. One-time clean-up of legacy initial demo items from user local storage
      const demoCleaned = localStorage.getItem('throve_demo_cleaned_v3');
      if (!demoCleaned) {
        localStorage.removeItem('throve_cart');
        localStorage.removeItem('throve_wishlist');
        localStorage.setItem('throve_demo_cleaned_v3', 'true');
        setCartItems([]);
        setWishlistItems([]);
      } else {
        const savedCart = localStorage.getItem('throve_cart');
        if (savedCart) {
          const parsed = JSON.parse(savedCart);
          if (Array.isArray(parsed)) setCartItems(parsed);
        }
        const savedWishlist = localStorage.getItem('throve_wishlist');
        if (savedWishlist) {
          const parsed = JSON.parse(savedWishlist);
          if (Array.isArray(parsed)) setWishlistItems(parsed);
        }
      }

      // 2. Hydrate user session
      const savedUser = localStorage.getItem('throve_customer');
      if (savedUser) {
        try {
          if (typeof savedUser === 'string' && (savedUser.startsWith('{') || savedUser.startsWith('['))) {
            setUser(JSON.parse(savedUser));
          } else {
            localStorage.removeItem('throve_customer');
          }
        } catch {
          localStorage.removeItem('throve_customer');
        }
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  // Save to localStorage whenever cart changes
  useEffect(() => {
    if (!isMounted) return;
    try {
      localStorage.setItem('throve_cart', JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems, isMounted]);

  // Save to localStorage whenever wishlist changes
  useEffect(() => {
    if (!isMounted) return;
    try {
      localStorage.setItem('throve_wishlist', JSON.stringify(wishlistItems));
    } catch {
      // Ignore storage errors
    }
  }, [wishlistItems, isMounted]);

  // Cart operations
  const addToCart = (product, size = 'M', color = 'Standard', qty = 1, openDrawer = true) => {
    const sizeName = typeof size === 'object' ? size?.name || 'M' : size;
    const colorName = typeof color === 'object' ? color?.name || 'Standard' : color;
    const variantStr = `Size: ${sizeName} | Color: ${colorName}`;
    const priceNum = typeof product.priceNum === 'number'
      ? product.priceNum
      : parseInt(String(product.price || '').replace(/[^\d]/g, ''), 10) || 4500;
    const imageSrc = product.image || (Array.isArray(product.images) ? product.images[0] : '/products/navy-tailored-mini-dress/front.jpg?v=3');

    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => (item.productId === product.id || item.handle === product.handle) && item.variant === variantStr
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          qty: updated[existingIdx].qty + qty,
        };
        return updated;
      }
      return [
        ...prev,
        {
          id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          productId: product.id || product.handle,
          title: product.title,
          variant: variantStr,
          priceNum,
          qty,
          image: imageSrc,
          handle: product.handle,
        },
      ];
    });

    if (openDrawer) {
      setIsCartDrawerOpen(true);
    }
  };

  const removeFromCart = useCallback((cartItemId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));
  }, []);

  const updateCartQty = useCallback((cartItemId, delta) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === cartItemId) {
          const newQty = Math.max(1, item.qty + delta);
          return { ...item, qty: newQty };
        }
        return item;
      })
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems((prev) => (prev.length === 0 ? prev : []));
  }, []);

  // Wishlist operations
  const isInWishlist = (idOrHandle) => {
    if (!idOrHandle) return false;
    return wishlistItems.some(
      (item) => item.id === idOrHandle || item.handle === idOrHandle
    );
  };

  const toggleWishlist = (product) => {
    if (!product) return;
    const key = product.id || product.handle;
    setWishlistItems((prev) => {
      const exists = prev.some((item) => item.id === key || item.handle === key);
      if (exists) {
        return prev.filter((item) => item.id !== key && item.handle !== key);
      }
      const priceNum = typeof product.priceNum === 'number'
        ? product.priceNum
        : parseInt(String(product.price || '').replace(/[^\d]/g, ''), 10) || 4500;
      const imageSrc = product.image || (Array.isArray(product.images) ? product.images[0] : '/products/navy-tailored-mini-dress/front.jpg?v=3');

      return [
        ...prev,
        {
          id: product.id || product.handle,
          title: product.title,
          category: product.category || 'Collection',
          price: product.price || `₹ ${priceNum.toLocaleString('en-IN')}`,
          priceNum,
          image: imageSrc,
          handle: product.handle,
          inStock: true,
        },
      ];
    });
  };

  const removeFromWishlist = (idOrHandle) => {
    setWishlistItems((prev) =>
      prev.filter((item) => item.id !== idOrHandle && item.handle !== idOrHandle)
    );
  };

  const loginUser = (userData) => {
    const customer = userData ? {
      ...userData,
      points: Number(userData.points) || 0,
      pointsFormatted: userData.pointsFormatted || `${Number(userData.points) || 0} Pts`,
    } : {
      name: 'Client',
      phone: '+91 98926 91094',
      email: '',
      tier: 'Throve Member',
      points: 0,
      pointsFormatted: '0 Pts',
    };
    setUser(customer);
    try {
      localStorage.setItem('throve_customer', JSON.stringify(customer));
      const cleanPhone = (customer.phone || "").replace(/[^0-9]/g, "").slice(-10);
      document.cookie = `throve_customer_session=${cleanPhone || "active"}; path=/; max-age=604800; SameSite=Lax`;
    } catch {}
  };

  const updateUser = (fields) => {
    setUser((prev) => {
      const updated = { ...(prev || {}), ...fields };
      try {
        localStorage.setItem('throve_customer', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const logoutUser = () => {
    setUser(null);
    try {
      localStorage.removeItem('throve_customer');
      document.cookie = "throve_customer_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    } catch {}
  };

  const [quickSizeProduct, setQuickSizeProduct] = useState(null);
  const [isQuickSizeOpen, setIsQuickSizeOpen] = useState(false);

  const openQuickSize = (product) => {
    if (!product) return;
    setQuickSizeProduct(product);
    setIsQuickSizeOpen(true);
  };

  const closeQuickSize = () => {
    setIsQuickSizeOpen(false);
    setQuickSizeProduct(null);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.priceNum * item.qty, 0);
  const wishlistCount = wishlistItems.length;

  return (
    <StoreContext.Provider
      value={{
        cartItems,
        cartCount,
        cartSubtotal,
        isMounted,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        openCart: () => setIsCartDrawerOpen(true),
        closeCart: () => setIsCartDrawerOpen(false),
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        wishlistItems,
        wishlistCount,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist,
        quickSizeProduct,
        isQuickSizeOpen,
        openQuickSize,
        closeQuickSize,
        user,
        isLoggedIn: !!user,
        loginUser,
        updateUser,
        logoutUser,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
