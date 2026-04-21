import { useState, useRef, useEffect } from 'react';
import { GoogleLogin, googleLogout, type CredentialResponse } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { User, LogOut, ChevronDown, ShoppingCart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

interface DecodedGoogleToken {
  sub: string;
  name: string;
  email: string;
  picture: string;
}

export default function LoginButton() {
  const { user, isAuthenticated, login, logout } = useAuth();
  const { totalItems, setIsCartOpen } = useCart();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleGoogleSuccess = (credentialResponse: CredentialResponse) => {
    if (credentialResponse.credential) {
      const decoded = jwtDecode<DecodedGoogleToken>(credentialResponse.credential);
      login({
        id: decoded.sub,
        name: decoded.name,
        email: decoded.email,
        picture: decoded.picture,
      });
      setShowLoginModal(false);
    }
  };

  const handleLogout = () => {
    googleLogout();
    logout();
    setShowDropdown(false);
  };

  return (
    <>
      <div className="flex items-center gap-3">
        {/* Cart Button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20 group"
        >
          <ShoppingCart className="w-4 h-4 text-white/70 group-hover:text-neon-cyan transition-colors" />
          <span className="text-xs font-mono-custom text-white/80 group-hover:text-white transition-colors hidden sm:block">
            Cart
          </span>
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-neon-cyan text-void-black text-xs font-bold flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>

        {/* Login / Profile */}
        {isAuthenticated && user ? (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20"
            >
              <img
                src={user.picture}
                alt={user.name}
                className="w-7 h-7 rounded-full object-cover border border-white/30"
              />
              <span className="text-xs font-mono-custom text-white hidden md:block max-w-[100px] truncate">
                {user.name}
              </span>
              <ChevronDown className="w-3 h-3 text-white/60" />
            </button>

            {/* Dropdown Menu */}
            {showDropdown && (
              <div className="absolute right-0 mt-3 w-64 rounded-2xl bg-void-dark/98 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                <div className="p-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <img
                      src={user.picture}
                      alt={user.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-neon-cyan/50"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-display text-white truncate">{user.name}</p>
                      <p className="text-xs font-mono-custom text-white/50 truncate">{user.email}</p>
                    </div>
                  </div>
                </div>
                <div className="p-2">
                  <button
                    onClick={() => {
                      setIsCartOpen(true);
                      setShowDropdown(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-white hover:bg-white/10 transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span className="text-sm font-mono-custom">My Cart</span>
                    {totalItems > 0 && (
                      <span className="ml-auto px-2 py-0.5 rounded-full bg-neon-cyan text-void-black text-xs font-bold">
                        {totalItems}
                      </span>
                    )}
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm font-mono-custom">Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => setShowLoginModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-neon-cyan/20 to-neon-blue/20 hover:from-neon-cyan/30 hover:to-neon-blue/30 transition-all duration-300 border border-neon-cyan/30 group"
          >
            <User className="w-4 h-4 text-neon-cyan group-hover:text-white transition-colors" />
            <span className="text-xs font-mono-custom text-white/80 group-hover:text-white transition-colors">
              Sign In
            </span>
          </button>
        )}
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowLoginModal(false)}
          />

          {/* Modal Content */}
          <div className="relative w-full max-w-md rounded-3xl bg-gradient-to-b from-void-dark to-void-black border border-white/10 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-neon-cyan/10 to-transparent" />
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-neon-cyan/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-neon-blue/20 blur-3xl" />

            {/* Header */}
            <div className="relative p-8 text-center">
              <button
                onClick={() => setShowLoginModal(false)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <span className="text-white/60 text-xl">×</span>
              </button>

              {/* Logo */}
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-neon-cyan/30 to-neon-blue/30 flex items-center justify-center border border-neon-cyan/30">
                <img src="/logo.png" alt="Amar Bazar" className="w-14 h-14 object-contain" />
              </div>

              <h2 className="text-2xl font-display text-white mb-2">Welcome to Amar Bazar</h2>
              <p className="text-sm font-mono-custom text-white/50">
                Sign in to shop and track your orders
              </p>
            </div>

            {/* Login Options */}
            <div className="relative px-8 pb-8 space-y-6">
              {/* Google Login */}
              <div className="flex justify-center">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => console.log('Login Failed')}
                  useOneTap
                  theme="filled_black"
                  size="large"
                  text="signin_with"
                  shape="pill"
                  width="280"
                />
              </div>

              {/* Divider */}
              <div className="relative flex items-center gap-4">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <span className="text-xs font-mono-custom text-white/40">or continue with</span>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </div>

              {/* Phone Login */}
              <div className="space-y-4">
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 font-mono-custom">+880</span>
                  <input
                    type="tel"
                    placeholder="1XXXXXXXXX"
                    className="w-full pl-16 pr-4 py-4 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-neon-cyan/50 focus:bg-white/10 transition-all"
                  />
                </div>
                <button
                  className="w-full py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-display text-sm uppercase tracking-wider transition-colors border border-white/10"
                >
                  Continue with Phone
                </button>
              </div>

              {/* Benefits */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
                <div className="text-center">
                  <div className="text-2xl mb-1">🚚</div>
                  <p className="text-[10px] text-white/50">Fast Delivery</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-1">💰</div>
                  <p className="text-[10px] text-white/50">Best Prices</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-1">🔒</div>
                  <p className="text-[10px] text-white/50">Secure Pay</p>
                </div>
              </div>

              {/* Terms */}
              <p className="text-xs font-mono-custom text-white/40 text-center">
                By signing in, you agree to our{' '}
                <a href="#" className="text-neon-cyan hover:underline">Terms</a>
                {' & '}
                <a href="#" className="text-neon-cyan hover:underline">Privacy</a>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
