import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Compass, Menu, X, Sun, Moon, LogOut, LayoutDashboard, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ darkMode, setDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const avatarRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setAvatarOpen(false);
  }, [location.pathname]);

  // Scroll detection for glassmorphic background
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close avatar dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (avatarRef.current && !avatarRef.current.contains(e.target)) {
        setAvatarOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setAvatarOpen(false);
    navigate('/');
  };

  const isLandingPage = location.pathname === '/';

  const navLinks = [
    { name: 'Home', href: isLandingPage ? '#home' : '/' },
    { name: 'Features', href: isLandingPage ? '#features' : '/#features' },
    { name: 'Destinations', href: isLandingPage ? '#destinations' : '/#destinations' },
    { name: 'Pricing', href: isLandingPage ? '#pricing' : '/#pricing' },
    { name: 'Contact', href: isLandingPage ? '#contact' : '/#contact' },
  ];

  // Get display initials from name
  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'glassmorphism-nav shadow-lg py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="p-2 rounded-xl bg-violet-600 text-white shadow-md shadow-violet-500/20 group-hover:scale-105 transition-all">
              <Compass className="h-5 w-5" />
            </div>
            <span className="font-display font-bold text-2xl tracking-wide text-slate-800 dark:text-white group-hover:opacity-90 transition-opacity">
              Explora
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-medium text-sm text-slate-600 hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Right Controls */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl border border-slate-200/50 dark:border-slate-800/40 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all duration-200"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Authenticated State */}
            {isAuthenticated ? (
              <div className="relative" ref={avatarRef}>
                <button
                  onClick={() => setAvatarOpen((v) => !v)}
                  className="flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-2xl border border-slate-200/50 dark:border-slate-800/40 hover:bg-slate-100/80 dark:hover:bg-slate-800/50 transition-all"
                  aria-expanded={avatarOpen}
                  aria-label="User menu"
                >
                  {/* Avatar */}
                  <div className="h-8 w-8 rounded-xl overflow-hidden bg-violet-100 dark:bg-violet-900 shrink-0 border border-violet-200 dark:border-violet-800">
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                    ) : (
                      <span className="h-full w-full flex items-center justify-center text-xs font-bold text-violet-600 dark:text-violet-400">
                        {getInitials(user?.name)}
                      </span>
                    )}
                  </div>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 max-w-[100px] truncate">
                    {user?.name?.split(' ')[0] || 'Account'}
                  </span>
                  <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${avatarOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown */}
                {avatarOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 glassmorphism-card rounded-2xl border border-slate-200/50 dark:border-slate-800/40 overflow-hidden shadow-xl shadow-slate-200/20 dark:shadow-black/30 animate-fade-in">
                    {/* User info */}
                    <div className="px-4 py-3.5 border-b border-slate-200/50 dark:border-slate-800/40">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">Signed in as</p>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">{user?.name}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500 truncate">{user?.email}</p>
                    </div>

                    <div className="p-2">
                      <button
                        onClick={() => { setAvatarOpen(false); navigate('/'); }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors text-left"
                      >
                        <LayoutDashboard className="h-4 w-4 text-violet-500" />
                        Dashboard
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors text-left"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Guest State */
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-slate-50 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-5 py-2.5 text-sm font-semibold rounded-xl text-white bg-violet-600 hover:bg-violet-700 active:scale-95 shadow-md shadow-violet-500/10 hover:shadow-violet-500/25 transition-all"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl border border-slate-200/50 dark:border-slate-800/40 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Mobile avatar (if logged in) */}
            {isAuthenticated && (
              <div className="h-8 w-8 rounded-xl overflow-hidden bg-violet-100 dark:bg-violet-900 shrink-0 border border-violet-200 dark:border-violet-800">
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                ) : (
                  <span className="h-full w-full flex items-center justify-center text-xs font-bold text-violet-600 dark:text-violet-400">
                    {getInitials(user?.name)}
                  </span>
                )}
              </div>
            )}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl border border-slate-200/50 dark:border-slate-800/40 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
        isOpen ? 'max-h-screen opacity-100 mt-2' : 'max-h-0 opacity-0 pointer-events-none'
      }`}>
        <div className="px-4 pt-2 pb-6 space-y-1 border-t border-slate-200/45 dark:border-slate-800/40 glassmorphism-nav">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-base font-medium text-slate-700 hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-400 dark:hover:bg-slate-800/40 transition-all"
            >
              {link.name}
            </a>
          ))}

          <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/40 space-y-2">
            {isAuthenticated ? (
              <>
                <div className="px-3 py-2">
                  <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">Signed in as</p>
                  <p className="text-sm font-bold text-slate-800 dark:text-white truncate">{user?.name}</p>
                </div>
                <button
                  onClick={() => { setIsOpen(false); navigate('/'); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/40 transition-all text-left"
                >
                  <LayoutDashboard className="h-4 w-4 text-violet-500" />
                  Dashboard
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-all text-left"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block w-full py-2.5 text-center text-sm font-semibold rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/40 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsOpen(false)}
                  className="block w-full py-2.5 text-center text-sm font-semibold rounded-xl text-white bg-violet-600 hover:bg-violet-700 shadow-md shadow-violet-500/10 transition-all"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
