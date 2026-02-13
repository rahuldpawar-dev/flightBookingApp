import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaPlane, FaUser, FaBars, FaTimes } from 'react-icons/fa';
import { useAuth } from '../context/useAuth';
import Button from './ui/Button';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Flights', path: '/flights' },
    { name: 'About', path: '/about' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`
      fixed top-0 left-0 right-0 z-50 transition-all duration-300
      ${isScrolled 
        ? 'glass shadow-lg py-2' 
        : 'bg-transparent py-4'
      }
    `}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors"
          >
            <div className="p-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl text-white">
              <FaPlane className="w-6 h-6" />
            </div>
            <span className="font-display">SkyBooker</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`
                  font-medium transition-all duration-200 relative
                  ${isActive(link.path)
                    ? 'text-primary-600'
                    : 'text-slate-700 hover:text-primary-600'
                  }
                `}
              >
                {link.name}
                {isActive(link.path) && (
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-slate-700">
                  <FaUser className="w-4 h-4" />
                  <span className="font-medium">{user.email}</span>
                </div>
                {user.role === 'ADMIN' && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => navigate('/admin')}
                  >
                    Admin
                  </Button>
                )}
                {user.role === 'CUSTOMER' && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate('/my-bookings')}
                  >
                    My Bookings
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/login')}
                >
                  Login
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('/register')}
                >
                  Sign Up
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-slate-700 hover:text-primary-600 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 glass rounded-2xl p-6 animate-slide-up">
            <div className="space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`
                    block py-2 font-medium transition-colors
                    ${isActive(link.path)
                      ? 'text-primary-600'
                      : 'text-slate-700 hover:text-primary-600'
                    }
                  `}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="border-t border-slate-200 pt-4 space-y-3">
                {user ? (
                  <>
                    <div className="flex items-center space-x-2 text-slate-700 py-2">
                      <FaUser className="w-4 h-4" />
                      <span className="font-medium">{user.email}</span>
                    </div>
                    {user.role === 'ADMIN' && (
                      <Button
                        variant="secondary"
                        fullWidth
                        onClick={() => {
                          navigate('/admin');
                          setIsMobileMenuOpen(false);
                        }}
                      >
                        Admin Dashboard
                      </Button>
                    )}
                    {user.role === 'CUSTOMER' && (
                      <Button
                        variant="outline"
                        fullWidth
                        onClick={() => {
                          navigate('/my-bookings');
                          setIsMobileMenuOpen(false);
                        }}
                      >
                        My Bookings
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      fullWidth
                      onClick={handleLogout}
                    >
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="ghost"
                      fullWidth
                      onClick={() => {
                        navigate('/login');
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      Login
                    </Button>
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={() => {
                        navigate('/register');
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      Sign Up
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;