import React, { useState, useEffect, createContext, useContext } from 'react';
import { Home, BookOpen, Mail, LogIn, UserPlus, Menu, X, Send, MessageSquare, Clock, Video, Inbox, Edit3, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/authcontext.jsx';
import { useNavigate } from 'react-router-dom';

// Navbar Component
const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const Navigate = useNavigate();
  const handleButton = () => {
    // Logic to open login modal or redirect to login page
    Navigate('/login');
  }
  const handleButton_signup = () => {
    // Logic to open signup modal or redirect to signup page
    Navigate('/signup');
  }
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <BookOpen className="h-8 w-8 text-blue-600" />
            <span className="ml-2 text-xl font-bold text-gray-800">TeacherConnect</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-600 transition">Home</a>
            <a href="#about" className="text-gray-700 hover:text-blue-600 transition">About</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition">Contact</a>
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">
                  Welcome, {user?.name} ({user?.role})
                </span>
                <button
                  onClick={logout}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button onClick={handleButton} className="flex items-center text-blue-600 hover:text-blue-700 transition cursor-pointer">
                  <LogIn className="h-4 w-4 mr-1" />
                  Login
                </button>
                <button onClick={handleButton_signup} className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer">
                  <UserPlus className="h-4 w-4 mr-1" />
                  Sign Up
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <a href="#home" className="block py-2 text-gray-700 hover:text-blue-600">Home</a>
            <a href="#about" className="block py-2 text-gray-700 hover:text-blue-600">About</a>
            <a href="#contact" className="block py-2 text-gray-700 hover:text-blue-600">Contact</a>
            {!isAuthenticated && (
              <div className="mt-4 space-y-2">
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg">Login</button>
                <button className="w-full border border-blue-600 text-blue-600 py-2 rounded-lg">Sign Up</button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};
export default Navbar;