import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { useToast } from "../../context/ToastContext";
import authService from "../../services/authService";
import { LogIn, Mail, Lock } from "lucide-react";

export default function Login() {
  const { login } = useContext(AuthContext);
  const toast = useToast();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authService.login(formData);
      login(response);
      const role = response.role?.toLowerCase();
      toast.success(`Welcome back, ${response.name || 'User'}!`);
      if (role === "admin") navigate("/admin/dashboard");
      else if (role === "artisan") navigate("/artisan/dashboard");
      else if (role === "consultant" || role === "cultural_consultant") navigate("/consultant/dashboard");
      else navigate("/customer/dashboard");
    } catch (err) {
      toast.error(err.message || 'Login failed. Please check your credentials.');
      console.error('Login failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-6 py-12">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl shadow-xl overflow-hidden">
        
        <div className="p-8 pb-6 border-b border-gray-100 dark:border-gray-800 text-center">
          <div className="w-14 h-14 bg-orange-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <LogIn className="w-7 h-7 text-orange-600 dark:text-yellow-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome Back</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Login to your Tribal Crafts account</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <Mail className="w-4 h-4" /> Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 dark:focus:ring-yellow-400 transition"
                placeholder="you@example.com"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <Lock className="w-4 h-4" /> Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 dark:focus:ring-yellow-400 transition"
                placeholder="••••••••"
              />
            </div>



            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 dark:bg-yellow-400 dark:hover:bg-yellow-500 text-white dark:text-black font-bold py-3.5 rounded-xl shadow-sm transition-all mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold text-orange-600 dark:text-yellow-400 hover:underline">
              Register here
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}