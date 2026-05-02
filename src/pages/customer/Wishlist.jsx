import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import { formatCurrency } from '../../utils/formatCurrency';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function Wishlist() {
  const { cart, removeFromCart, loading } = useCart();
  const { user } = useAuth();
  const toast = useToast();

  const handleRemoveFromWishlist = (itemId, itemName) => {
    removeFromCart(itemId);
    // CartContext already fires toast.info("Item removed from cart")
  };

  const handleAddToCheckout = (item) => {
    toast.info(`"${item.productName || item.name}" is in your cart — go to Cart to check out!`);
  };

  const totalValue = cart.reduce((sum, item) => {
    const price = item.productPrice || item.price;
    return sum + (typeof price === 'string' ? parseFloat(price) : price);
  }, 0);

  if (loading) return <Loader />;

  if (!user) {
    return (
      <div className="wishlist-page">
        <div className="empty-state">
          <h3>Please login to view your wishlist</h3>
          <p>Sign in to save and manage your favorite items</p>
          <Link to="/login">
            <Button>Go to Login</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <h1>My Wishlist (Cart)</h1>
      <p>Items you've saved for purchase</p>

      {cart.length === 0 ? (
        <div className="empty-state">
          <h3>Your wishlist is empty</h3>
          <p>Start adding items to your cart!</p>
          <Link to="/products">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="wishlist-stats">
            <div className="stat-card">
              <h3>Total Items</h3>
              <p className="stat-number">{cart.length}</p>
            </div>
            <div className="stat-card">
              <h3>Total Value</h3>
              <p className="stat-number">{formatCurrency(totalValue)}</p>
            </div>
          </div>

          <div className="wishlist-grid">
            {cart.map(item => {
              const itemPrice = item.productPrice || item.price;
              const itemName = item.productName || item.name;
              const itemImage = item.productImage || item.image;
              const itemCategory = item.productCategory || item.category;
              
              return (
                <div key={item.id} className="wishlist-card">
                  <div className="card-image">
                    <img
                      src={itemImage || '/images/products/basket2.avif'}
                      alt={itemName}
                      onError={e => {
                        e.target.onerror = null;
                        e.target.src = '/images/products/basket2.avif';
                      }}
                    />
                    <span className="category-badge">{itemCategory}</span>
                  </div>
                  <div className="card-content">
                    <h3>{itemName}</h3>
                    <p className="price">{formatCurrency(itemPrice)}</p>
                    <p className="quantity">Quantity: {item.quantity}</p>
                  </div>
                  <div className="card-actions">
                    <Link to={`/product/${item.productId || item.id}`}>
                      <Button variant="secondary" size="small">View</Button>
                    </Link>
                    <Button 
                      onClick={() => handleAddToCheckout(item)} 
                      variant="primary"
                      size="small"
                    >
                      Ready to Checkout
                    </Button>
                    <Button
                      onClick={() => handleRemoveFromWishlist(item.id, itemName)}
                      variant="danger"
                      size="small"
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="wishlist-footer">
            <Link to="/cart">
              <Button variant="primary">Go to Cart</Button>
            </Link>
            <Link to="/products">
              <Button variant="secondary">Continue Shopping</Button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
