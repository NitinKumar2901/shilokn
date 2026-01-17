import React, { useState, useEffect, createContext, useContext } from 'react';
import { Home, BookOpen, Mail, LogIn, UserPlus, Menu, X, Send, MessageSquare, Clock, Video, Inbox, Edit3, ChevronLeft, ChevronRight } from 'lucide-react';
import Carousel from './carasol.jsx';
// Landing Page Component
const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Carousel />
      
      {/* Info Section */}
      <section id="about" className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
          How TeacherConnect Helps You
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <MessageSquare className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">AI-Powered Assistance</h3>
            <p className="text-gray-600">Get instant answers to your teaching questions with our advanced AI chatbot, available 24/7.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Mail className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Expert Guidance</h3>
            <p className="text-gray-600">Connect with National Resource Persons for personalized advice on classroom management.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Video className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Educational Shorts</h3>
            <p className="text-gray-600">Access bite-sized video content with proven teaching strategies and quick tips.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-2">&copy; 2025 TeacherConnect. All rights reserved.</p>
          <div className="flex justify-center space-x-6 text-sm">
            <a href="#" className="hover:text-blue-400">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400">Terms of Service</a>
            <a href="#" className="hover:text-blue-400">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default LandingPage; 