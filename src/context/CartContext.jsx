import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';
import cartService from '../services/cartService';

export const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { user, token } = useAuth();
  const toast = useToast();
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load cart from backend if user is logged in, otherwise from localStorage
  useEffect(() => {
    if (user && token) {
      fetchCartFromBackend();
    } else {
      loadCartFromLocalStorage();
    }
  }, [user, token]);

  const fetchCartFromBackend = async () => {
    try {
      setLoading(true);
      const cartData = await cartService.getCart();
      setCart(cartData || []);
    } catch (error) {
      console.error('Failed to fetch cart from backend:', error);
      loadCartFromLocalStorage();
    } finally {
      setLoading(false);
    }
  };

  const loadCartFromLocalStorage = () => {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  };

  const addToCart = async (product) => {
    try {
      if (user && token) {
        const cartItem = await cartService.addToCart(product.id, 1);
        const existingIndex = cart.findIndex(item => item.productId === product.id);
        let newCart;
        if (existingIndex > -1) {
          newCart = [...cart];
          newCart[existingIndex] = cartItem;
        } else {
          newCart = [...cart, cartItem];
        }
        setCart(newCart);
        toast.success(`"${product.name}" added to cart!`);
      } else {
        setCart(prevCart => {
          const price = parseFloat(product.price);
          if (isNaN(price)) {
            toast.error('Invalid product price. Cannot add to cart.');
            return prevCart;
          }
          const cartItem = { ...product, price, quantity: 1 };
          const existingItem = prevCart.find(item => item.id === product.id);
          let newCart;
          if (existingItem) {
            newCart = prevCart.map(item =>
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            );
          } else {
            newCart = [...prevCart, cartItem];
          }
          localStorage.setItem('cart', JSON.stringify(newCart));
          return newCart;
        });
        toast.success(`"${product.name}" added to cart!`);
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add item to cart. Please try again.');
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      if (user && token) {
        await cartService.removeFromCart(itemId);
        setCart(cart.filter(item => item.id !== itemId));
      } else {
        setCart(prevCart => {
          const newCart = prevCart.filter(item => item.id !== itemId);
          localStorage.setItem('cart', JSON.stringify(newCart));
          return newCart;
        });
      }
      toast.info('Item removed from cart.');
    } catch (error) {
      console.error('Error removing from cart:', error);
      toast.error('Failed to remove item from cart.');
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    try {
      if (user && token) {
        // Update in backend
        if (quantity <= 0) {
          await cartService.removeFromCart(itemId);
          setCart(cart.filter(item => item.id !== itemId));
        } else {
          const updatedItem = await cartService.updateQuantity(itemId, quantity);
          setCart(cart.map(item => item.id === itemId ? updatedItem : item));
        }
      } else {
        // Update in localStorage
        setCart(prevCart => {
          const newCart = prevCart.map(item =>
            item.id === itemId ? { ...item, quantity } : item
          );
          localStorage.setItem('cart', JSON.stringify(newCart));
          return newCart;
        });
      }
    } catch (error) {
      console.error('Error updating quantity:', error);
      alert('Failed to update quantity');
    }
  };

  const getTotal = () => {
    if (user && token) {
      // For backend cart, use productPrice
      return cart.reduce((total, item) => {
        const price = typeof item.productPrice === 'string' ? parseFloat(item.productPrice) : parseFloat(item.productPrice);
        return total + (isNaN(price) ? 0 : price * item.quantity);
      }, 0);
    } else {
      // For localStorage cart, use price
      return cart.reduce((total, item) => {
        const price = typeof item.price === 'string' ? parseFloat(item.price) : parseFloat(item.price);
        return total + (isNaN(price) ? 0 : price * item.quantity);
      }, 0);
    }
  };

  const getItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const clearCart = async () => {
    try {
      if (user && token) {
        await cartService.clearCart();
      } else {
        localStorage.removeItem('cart');
      }
      setCart([]);
      toast.info('Cart cleared.');
    } catch (error) {
      console.error('Error clearing cart:', error);
      toast.error('Failed to clear cart.');
    }
  };

  const value = {
    cart,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    getTotal,
    getItemCount,
    clearCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};