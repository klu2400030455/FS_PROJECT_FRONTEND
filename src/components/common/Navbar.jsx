import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { useState } from 'react';
import { Sun, Moon, Menu } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    const name = user?.name || 'User';
    logout();
    toast.info(`Goodbye, ${name}!`);
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  const getNavLinks = () => {
    if (!user) {
      return (
        <>
          <NavItem to="/" active={isActive('/')}>Home</NavItem>
          <NavItem to="/products" active={isActive('/products')}>Products</NavItem>
          <NavItem to="/about" active={isActive('/about')}>About</NavItem>
          <NavItem to="/contact" active={isActive('/contact')}>Contact</NavItem>
        </>
      );
    }

    const role = user.role?.toLowerCase();

    if (role === 'admin') {
      return (
        <>
          <NavItem to="/admin/dashboard" active={isActive('/admin/dashboard')}>Dashboard</NavItem>
          <NavItem to="/admin/users" active={isActive('/admin/users')}>Users</NavItem>
          <NavItem to="/admin/reviews" active={isActive('/admin/reviews')}>Reviews</NavItem>
          <NavItem to="/admin/contacts" active={isActive('/admin/contacts')}>Contacts</NavItem>
          <NavItem to="/admin/transactions" active={isActive('/admin/transactions')}>Transactions</NavItem>
          <NavItem to="/admin/reports" active={isActive('/admin/reports')}>Reports</NavItem>
        </>
      );
    }

    if (role === 'artisan') {
      return (
        <>
          <NavItem to="/artisan/dashboard" active={isActive('/artisan/dashboard')}>Dashboard</NavItem>
          <NavItem to="/artisan/products" active={isActive('/artisan/products')}>My Products</NavItem>
          <NavItem to="/artisan/add-product" active={isActive('/artisan/add-product')}>Add Product</NavItem>
          <NavItem to="/artisan/orders" active={isActive('/artisan/orders')}>Orders</NavItem>
          <NavItem to="/artisan/reviews" active={isActive('/artisan/reviews')}>Reviews</NavItem>
        </>
      );
    }

    if (role === 'consultant' || role === 'cultural_consultant') {
      return (
        <>
          <NavItem to="/consultant/dashboard" active={isActive('/consultant/dashboard')}>Dashboard</NavItem>
          <NavItem to="/consultant/verify" active={isActive('/consultant/verify')}>Verify</NavItem>
        </>
      );
    }

    if (role === 'customer') {
      return (
        <>
          <NavItem to="/customer/dashboard" active={isActive('/customer/dashboard')}>Dashboard</NavItem>
          <NavItem to="/products" active={isActive('/products')}>Shop</NavItem>
          <NavItem to="/customer/cart" active={isActive('/customer/cart')}>Cart</NavItem>
          <NavItem to="/customer/orders" active={isActive('/customer/orders')}>Orders</NavItem>
        </>
      );
    }

    return null;
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-gray-900 dark:text-white">
          <img src="/images/logo.png" alt="logo" className="w-10 h-10 rounded-full" />
          <span className="hidden sm:block text-orange-600 dark:text-yellow-400">
            Tribal Crafts
          </span>
        </Link>

        {/* LINKS */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          {getNavLinks()}
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">

          {/* THEME TOGGLE (ICON BASED) */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            {theme === 'light' ? (
              <Moon className="h-5 w-5 text-gray-500" />
            ) : (
              <Sun className="h-5 w-5 text-yellow-400" />
            )}
          </button>

          {user ? (
            <>
              <div className="hidden md:block text-sm font-medium text-gray-700 dark:text-gray-300">
                {user.name}
              </div>

              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-lg transition"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="hidden md:flex gap-3">

              {/* FIXED LOGIN BUTTON (VISIBLE NOW) */}
              <Link to="/login">
                <button className="
                  bg-white dark:bg-gray-800
                  text-gray-800 dark:text-white
                  border border-gray-300 dark:border-gray-600
                  px-4 py-1.5 rounded-lg
                  hover:bg-gray-100 dark:hover:bg-gray-700
                  transition
                ">
                  Login
                </button>
              </Link>

              {/* STRONG CTA */}
              <Link to="/register">
                <button className="
                  bg-orange-500 hover:bg-orange-600
                  text-white px-4 py-1.5 rounded-lg
                  shadow transition
                ">
                  Sign Up
                </button>
              </Link>
            </div>
          )}

          {/* MOBILE */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-800 dark:text-white p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 px-6 pb-4 space-y-3 border-t border-gray-200 dark:border-gray-700">
          {getNavLinks()}

          {user ? (
            <button
              onClick={handleLogout}
              className="w-full bg-red-500 text-white py-2 rounded-lg"
            >
              Logout
            </button>
          ) : (
            <>
              <Link to="/login">
                <button className="w-full border py-2 rounded-lg">Login</button>
              </Link>
              <Link to="/register">
                <button className="w-full bg-orange-500 text-white py-2 rounded-lg">Sign Up</button>
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

/* NAV ITEM */
function NavItem({ to, children, active }) {
  return (
    <Link
      to={to}
      className={`relative px-1 py-1 text-sm transition ${
        active
          ? 'text-orange-600 dark:text-yellow-400 font-semibold'
          : 'text-gray-700 dark:text-gray-200 hover:text-orange-500 dark:hover:text-yellow-400'
      }`}
    >
      {children}
      <span
        className={`absolute left-0 -bottom-1 h-[2px] bg-orange-500 dark:bg-yellow-400 transition-all duration-300 ${
          active ? 'w-full' : 'w-0 group-hover:w-full'
        }`}
      />
    </Link>
  );
} 