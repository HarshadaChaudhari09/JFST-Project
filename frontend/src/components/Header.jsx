import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  UserCircleIcon, 
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon 
} from '@heroicons/react/24/outline';

/**
 * Header Component
 */
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SH</span>
            </div>
            <span className="text-2xl font-bold text-primary-600">ServiceHub</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            {user?.role === 'provider' ? (
              <>
                <Link to="/provider-dashboard" className="text-gray-700 hover:text-primary-600 font-medium">
                  Dashboard
                </Link>
                <Link to="/my-services" className="text-gray-700 hover:text-primary-600 font-medium">
                  My Services
                </Link>
                <Link to="/add-service" className="text-gray-700 hover:text-primary-600 font-medium">
                  Add Service
                </Link>
              </>
            ) : user?.role === 'admin' ? (
              <>
                <Link to="/admin-dashboard" className="text-gray-700 hover:text-primary-600 font-medium">
                  Admin
                </Link>
              </>
            ) : (
              <>
                <Link to="/services" className="text-gray-700 hover:text-primary-600 font-medium">
                  Browse Services
                </Link>
                {user && (
                  <Link to="/dashboard" className="text-gray-700 hover:text-primary-600 font-medium">
                    My Bookings
                  </Link>
                )}
              </>
            )}
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <Link 
                  to={user.role === 'provider' ? '/provider-dashboard' : '/dashboard'}
                  className="flex items-center gap-2 text-gray-700 hover:text-primary-600"
                >
                  <UserCircleIcon className="w-6 h-6" />
                  <span className="hidden md:inline">{user.firstName}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-gray-700 hover:text-red-600"
                >
                  <ArrowRightOnRectangleIcon className="w-6 h-6" />
                  <span className="hidden md:inline">Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex gap-4 items-center">
                <Link 
                  to="/login" 
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {isMenuOpen ? (
                <XMarkIcon className="w-6 h-6" />
              ) : (
                <Bars3Icon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t">
            {user?.role === 'provider' ? (
              <>
                <Link to="/provider-dashboard" className="block py-2 text-gray-700 hover:text-primary-600 font-medium">
                  Dashboard
                </Link>
                <Link to="/my-services" className="block py-2 text-gray-700 hover:text-primary-600 font-medium">
                  My Services
                </Link>
                <Link to="/add-service" className="block py-2 text-gray-700 hover:text-primary-600 font-medium">
                  Add Service
                </Link>
              </>
            ) : user?.role === 'admin' ? (
              <>
                <Link to="/admin-dashboard" className="block py-2 text-gray-700 hover:text-primary-600 font-medium">
                  Admin
                </Link>
              </>
            ) : (
              <>
                <Link to="/services" className="block py-2 text-gray-700 hover:text-primary-600 font-medium">
                  Browse Services
                </Link>
                {user && (
                  <Link to="/dashboard" className="block py-2 text-gray-700 hover:text-primary-600 font-medium">
                    My Bookings
                  </Link>
                )}
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
