/**
 * Navbar.jsx — Sticky top navigation bar for Carcify.
 * Shows logo, nav links (Home, Cars, Favorites, Showrooms, My Requests, My Rentals),
 * user name, admin badge, logout button, and a hamburger menu for mobile screens.
 */

import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const links = [
    { to: '/home', label: 'Home' },
    { to: '/cars', label: 'Cars' },
    { to: '/showrooms', label: 'Showrooms' },
    { to: '/favorites', label: 'Favorites' },
    { to: '/my-requests', label: 'Requests' },
    { to: '/my-rentals', label: 'My Rentals' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-car-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/home" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5S16.67 13 17.5 13s1.5.67 1.5 1.5S18.33 16 17.5 16zM5 11l1.5-4.5h11L19 11H5z"/>
              </svg>
            </div>
            <span className="text-xl font-black text-primary tracking-wide">Carcify</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'text-primary bg-accent'
                      : 'text-car-muted hover:text-primary hover:bg-accent/60'
                  }`
                }>
                {label}
              </NavLink>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {user?.role === 'admin' && (
              <span className="text-xs font-bold px-2.5 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full">
                Admin
              </span>
            )}
            <span className="text-sm font-semibold text-car-text">{user?.name}</span>
            <button onClick={handleLogout}
              className="flex items-center gap-1.5 text-sm font-bold text-white bg-primary px-4 py-2 rounded-xl hover:bg-primary-light transition-all">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden p-2 rounded-lg text-car-muted hover:bg-accent transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-car-border bg-white px-4 py-3 space-y-1 shadow-lg">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-xl text-sm font-semibold ${isActive ? 'text-primary bg-accent' : 'text-car-muted hover:text-primary hover:bg-accent/60'}`
              }>
              {label}
            </NavLink>
          ))}
          <div className="pt-2 border-t border-car-border flex items-center justify-between px-1">
            <div>
              <p className="text-sm font-semibold text-car-text">{user?.name}</p>
              {user?.role === 'admin' && <p className="text-xs text-primary font-bold">Admin</p>}
            </div>
            <button onClick={handleLogout} className="text-sm text-red-500 font-bold hover:text-red-700">Logout</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
