/**
 * Landing.jsx — Public landing page shown to unauthenticated visitors at the root URL "/".
 * Features a full-screen cinematic hero with Sign In and Register CTAs.
 * If user is already logged in, redirects straight to /home.
 */

import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Landing = () => {
  const { user, loading } = useAuth();

  if (loading) return <div className="min-h-screen bg-black" />;
  if (user) return <Navigate to="/home" replace />;

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">

      {/* Full-screen background */}
      <img
        src="https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=1600&auto=format&fit=crop"
        alt="Ferrari"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />

      {/* Navbar strip */}
      <div className="relative z-10 flex items-center justify-between px-6 sm:px-12 py-6">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99z"/>
            </svg>
          </div>
          <span className="text-2xl font-black text-white tracking-wide">Carcify</span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/register"
            className="text-white/80 hover:text-white text-sm font-semibold transition-colors px-4 py-2"
          >
            Register
          </Link>
          <Link
            to="/login"
            className="bg-primary hover:bg-primary-light text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-all shadow-lg"
          >
            Sign In
          </Link>
        </div>
      </div>

      {/* Hero content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] text-center px-6">
        <span className="inline-block bg-white/10 border border-white/30 text-white text-xs font-bold px-5 py-2 rounded-full mb-6 backdrop-blur-sm tracking-widest uppercase">
          Ferrari · Premium Collection
        </span>

        <h1 className="text-6xl sm:text-8xl font-black text-white leading-none mb-4 tracking-tight">
          Born to Race
        </h1>

        <p className="text-white/70 text-lg sm:text-xl mb-10 max-w-xl leading-relaxed">
          Discover the world's finest automobiles. Buy, rent, or customize your dream car with Carcify.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/login"
            className="bg-white text-primary font-black px-10 py-4 rounded-xl hover:bg-blue-50 transition-all shadow-xl text-base"
          >
            Sign In to Browse
          </Link>
          <Link
            to="/register"
            className="border-2 border-white/50 text-white font-bold px-10 py-4 rounded-xl hover:bg-white/10 transition-all text-base backdrop-blur-sm"
          >
            Create Account
          </Link>
        </div>

        {/* Stats strip */}
        <div className="mt-16 grid grid-cols-3 sm:grid-cols-5 gap-8 sm:gap-16">
          {[
            { value: '45+', label: 'Premium Cars' },
            { value: '9', label: 'Top Brands' },
            { value: '6', label: 'Showrooms' },
            { value: '24/7', label: 'Rental Service' },
            { value: '4.9★', label: 'Rating' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-2xl sm:text-3xl font-black text-white">{value}</p>
              <p className="text-white/50 text-xs mt-1 uppercase tracking-wider">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Landing;
