import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Heart, ShoppingBag, LogOut, Lock, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAdmin } from '../context/AdminContext';

export default function Account() {
  const { user, loginWithEmail, logout, isSupabaseMode } = useAdmin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!isSupabaseMode) {
      setError('Please connect Supabase to enable customer accounts. Local demo mode does not support customer login.');
      return;
    }
    const result = await loginWithEmail(email, password);
    if (!result.success) {
      setError(result.error || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl font-bold text-stone-900 mb-8 text-center">My Account</h1>

        {user ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-stone-50 rounded-2xl p-8"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-amber-700 text-white rounded-full flex items-center justify-center">
                <User size={32} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-stone-900">Welcome back!</h2>
                <p className="text-stone-600">{user.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <Link
                to="/wishlist"
                className="flex items-center gap-3 p-4 bg-white rounded-xl hover:shadow-md transition-shadow"
              >
                <Heart className="text-amber-700" size={24} />
                <span className="font-medium text-stone-900">My Wishlist</span>
              </Link>
              <Link
                to="/shop"
                className="flex items-center gap-3 p-4 bg-white rounded-xl hover:shadow-md transition-shadow"
              >
                <ShoppingBag className="text-amber-700" size={24} />
                <span className="font-medium text-stone-900">Continue Shopping</span>
              </Link>
            </div>

            <button
              onClick={logout}
              className="flex items-center gap-2 px-6 py-3 bg-stone-900 text-white rounded-md hover:bg-amber-700 transition-colors"
            >
              <LogOut size={18} /> Logout
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto bg-stone-50 rounded-2xl p-8"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="text-amber-700" size={28} />
              </div>
              <h2 className="text-2xl font-semibold text-stone-900">Sign In</h2>
              <p className="text-stone-600 text-sm mt-1">Access your wishlist and orders</p>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-md">{error}</div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700 bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700 bg-white"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-stone-900 text-white py-3 rounded-md font-medium hover:bg-amber-700 transition-colors"
              >
                Sign In
              </button>
            </form>

            <p className="text-center text-xs text-stone-500 mt-6">
              Customer accounts require Supabase. In local demo mode, use the admin panel at <Link to="/admin" className="text-amber-700 hover:underline">/admin</Link>.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
