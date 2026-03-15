import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import BrandLogo from './ui/BrandLogo';

function Navbar({ college = null }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'Services', path: '/services' },
    { name: 'Community', path: '/community' },
    { name: 'AI Guide', path: '/assistant' },
    ...(isAdmin ? [{ name: 'Admin Panel', path: '/admin/listings' }, { name: 'Add Service', path: '/add-service' }] : []),
  ];

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    setMobileMenuOpen(false);
    navigate('/login');
  };

  return (
    <header
      className={`sticky top-0 z-1200 border-b backdrop-blur-xl`}
      style={{
        backgroundColor: isDark ? 'rgba(10, 12, 20, 0.86)' : 'rgba(255, 255, 255, 0.9)',
        borderColor: isDark ? 'rgba(148, 163, 184, 0.16)' : 'rgba(148, 163, 184, 0.25)',
        boxShadow: isDark ? '0 10px 30px rgba(2, 6, 23, 0.35)' : '0 10px 30px rgba(15, 23, 42, 0.08)'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[4.4rem]">
          {/* Logo */}
          <div
            className="flex items-center gap-2 sm:gap-3 cursor-pointer flex-shrink-0"
            onClick={() => navigate('/home')}
          >
            <div className="hidden xs:block">
              <BrandLogo
                size="md"
                showWordmark
                subtitle={college ? college.shortName : ''}
                textTone="auto"
              />
            </div>
            <div className="xs:hidden">
              <BrandLogo size="sm" textTone="auto" />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1 flex-shrink-0 p-1 rounded-2xl border"
            style={{
              backgroundColor: isDark ? 'rgba(30, 41, 59, 0.32)' : 'rgba(248, 250, 252, 0.9)',
              borderColor: isDark ? 'rgba(148, 163, 184, 0.16)' : 'rgba(148, 163, 184, 0.28)',
            }}
          >
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className={`px-3.5 xl:px-4 py-2 rounded-xl font-semibold transition-all text-sm ${
                  location.pathname === link.path
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-500/20'
                    : (isDark ? 'hover:bg-white/8' : 'hover:bg-white')
                }`}
                style={{
                  color: location.pathname === link.path
                    ? '#ffffff'
                    : 'var(--color-text-secondary)'
                }}
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            {/* Authentication Section */}
            {isAuthenticated ? (
              // User Menu (when logged in)
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className={`flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 border rounded-full transition-all min-w-0 ${
                    isDark ? 'bg-white/5 hover:bg-white/10' : 'bg-slate-100/75 hover:bg-slate-100'
                  }`}
                  style={{
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text-primary)'
                  }}
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-5 h-5 sm:w-6 sm:h-6 rounded-full flex-shrink-0"
                  />
                  <span className="font-medium text-xs sm:text-sm truncate max-w-[80px] sm:max-w-[100px] lg:max-w-[120px]">{user.name}</span>
                  {isAdmin && (
                    <span className="hidden sm:inline text-[10px] px-2 py-0.5 rounded-full font-semibold bg-indigo-500/15 text-indigo-500">
                      Admin
                    </span>
                  )}
                  <svg className={`w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* User Dropdown */}
                {userMenuOpen && (
                  <>
                    {/* Mobile overlay */}
                    <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setUserMenuOpen(false)}></div>

                    <div className="absolute right-0 mt-1 sm:mt-2 w-48 sm:w-52 rounded-xl shadow-xl shadow-black/20 overflow-hidden z-50 border"
                      style={{
                        backgroundColor: 'var(--color-bg-secondary)',
                        borderColor: 'var(--color-border)'
                      }}>
                      <div className="px-3 sm:px-4 py-2.5 sm:py-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
                        <p className="font-medium text-sm sm:text-base truncate" style={{ color: 'var(--color-text-primary)' }}>{user.name}</p>
                        <p className="text-xs sm:text-sm truncate" style={{ color: 'var(--color-text-tertiary)' }}>{user.email}</p>
                        {user.college && (
                          <p className="text-xs mt-0.5 sm:mt-1 truncate" style={{ color: 'var(--color-text-muted)' }}>{user.college}</p>
                        )}
                      </div>
                      <div className="py-1">
                        <button
                          onClick={() => {
                            navigate('/profile');
                            setUserMenuOpen(false);
                          }}
                          className={`w-full px-3 sm:px-4 py-2 sm:py-2.5 text-left transition-colors text-sm sm:text-base ${
                            isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100'
                          }`}
                          style={{ color: 'var(--color-text-secondary)' }}
                        >
                          <span className="flex items-center gap-2 sm:gap-3">
                            <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            Profile Settings
                          </span>
                        </button>
                        {isAdmin && (
                          <button
                            onClick={() => {
                              navigate('/admin/listings');
                              setUserMenuOpen(false);
                            }}
                            className={`w-full px-3 sm:px-4 py-2 sm:py-2.5 text-left transition-colors text-sm sm:text-base ${
                              isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100'
                            }`}
                            style={{ color: 'var(--color-text-secondary)' }}
                          >
                            <span className="flex items-center gap-2 sm:gap-3">
                              <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                              </svg>
                              Admin Listings
                            </span>
                          </button>
                        )}
                        <hr style={{ borderColor: 'var(--color-border)', margin: '0.25rem 0' }} />
                        <button
                          onClick={handleLogout}
                          className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-left text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors text-sm sm:text-base"
                        >
                          <span className="flex items-center gap-2 sm:gap-3">
                            <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            Sign Out
                          </span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              // Login/Signup Buttons (when not logged in)
              <div className="hidden sm:flex items-center gap-2">
                <button
                  onClick={() => navigate('/login')}
                  className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg font-medium transition-all text-sm ${
                    isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100/80'
                  }`}
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  Login
                </button>
                <button
                  onClick={() => navigate('/signup')}
                  className="px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg sm:rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/20 text-sm"
                >
                  Sign Up
                </button>
              </div>
            )}

            {/* Add Service Button */}
            {isAdmin && (
              <button
                onClick={() => navigate('/add-service')}
                className={`hidden xl:flex items-center gap-2 px-3 py-2 border rounded-xl font-medium transition-all text-sm ${
                  isDark ? 'bg-white/5 hover:bg-white/10' : 'bg-slate-100/75 hover:bg-slate-100'
                }`}
                style={{
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-secondary)'
                }}
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>List Business</span>
              </button>
            )}

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg border transition-all group ${
                isDark ? 'bg-white/5 hover:bg-white/10' : 'bg-slate-100/75 hover:bg-slate-100'
              }`}
              style={{
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-secondary)'
              }}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? (
                <svg className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors ${isDark ? 'group-hover:text-white' : 'group-hover:text-blue-700'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors ${isDark ? 'group-hover:text-white' : 'group-hover:text-blue-700'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                setUserMenuOpen(false);
              }}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isDark
                  ? 'text-white/70 hover:text-white hover:bg-white/10'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
              }`}
            >
              {mobileMenuOpen ? (
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <>
            {/* Mobile overlay */}
            <div className="fixed inset-0 z-30 lg:hidden" onClick={() => setMobileMenuOpen(false)}></div>

            <div
              className={`lg:hidden py-3 sm:py-4 border-t relative z-40 ${
                isDark ? 'border-white/5' : 'border-slate-200/80'
              }`}
              style={{
                backgroundColor: isDark ? 'transparent' : 'rgba(255, 255, 255, 0.92)'
              }}
            >
              <nav className="flex flex-col gap-1 mb-4">
                {navLinks.map((link) => (
                  <button
                    key={link.path}
                    onClick={() => {
                      navigate(link.path);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg font-medium text-left transition-all text-sm sm:text-base ${
                      location.pathname === link.path
                        ? (isDark ? 'text-white bg-white/10' : 'text-slate-900 bg-slate-100')
                        : (isDark ? 'text-white/60 hover:text-white hover:bg-white/5' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70')
                    }`}
                  >
                    {link.name}
                  </button>
                ))}

                {isAdmin && (
                  <button
                    onClick={() => {
                      navigate('/add-service');
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg font-medium transition-all text-sm sm:text-base ${
                      isDark
                        ? 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                        : 'bg-slate-100/75 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span>List Your Business</span>
                  </button>
                )}

                {/* Theme Toggle in Mobile Menu */}
                <button
                  onClick={() => {
                    toggleTheme();
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg font-medium transition-all text-sm sm:text-base ${
                    isDark
                      ? 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                      : 'bg-slate-100/75 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {theme === 'light' ? (
                    <>
                      <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                      </svg>
                      <span>Switch to Dark Mode</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                      <span>Switch to Light Mode</span>
                    </>
                  )}
                </button>
              </nav>

              {/* Mobile Authentication Section */}
              {isAuthenticated ? (
                <div className={`pt-3 sm:pt-4 border-t ${isDark ? 'border-white/5' : 'border-slate-200/80'}`}>
                  <div className={`px-3 sm:px-4 py-3 rounded-xl mb-3 ${isDark ? 'bg-white/5' : 'bg-slate-100/70'}`}>
                    <div className="flex items-center gap-3">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex-shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className={`font-medium text-sm sm:text-base truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>{user.name}</p>
                        <p className={`text-xs sm:text-sm truncate ${isDark ? 'text-white/40' : 'text-slate-500'}`}>{user.email}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <button
                      onClick={() => {
                        navigate('/profile');
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full px-3 sm:px-4 py-3 sm:py-4 text-left rounded-lg transition-colors ${
                        isDark ? 'text-white/70 hover:text-white hover:bg-white/5' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      <span className="flex items-center gap-3 text-sm sm:text-base">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Profile Settings
                      </span>
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => {
                          navigate('/admin/listings');
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full px-3 sm:px-4 py-3 sm:py-4 text-left rounded-lg transition-colors ${
                          isDark ? 'text-white/70 hover:text-white hover:bg-white/5' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                        }`}
                      >
                        <span className="flex items-center gap-3 text-sm sm:text-base">
                          <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                          Admin Listings
                        </span>
                      </button>
                    )}
                    <button
                      onClick={handleLogout}
                      className="w-full px-3 sm:px-4 py-3 sm:py-4 text-left text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                    >
                      <span className="flex items-center gap-3 text-sm sm:text-base">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Sign Out
                      </span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className={`pt-3 sm:pt-4 border-t space-y-2 ${isDark ? 'border-white/5' : 'border-slate-200/80'}`}>
                  <button
                    onClick={() => {
                      navigate('/login');
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full px-3 sm:px-4 py-3 rounded-lg font-medium transition-all text-left text-sm sm:text-base ${
                      isDark ? 'text-white/70 hover:text-white hover:bg-white/5' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      navigate('/signup');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full px-3 sm:px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium text-center text-sm sm:text-base"
                  >
                    Sign Up
                  </button>
                </div>
              )}

            </div>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
