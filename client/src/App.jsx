import React, { useState, useEffect, createContext, useContext } from 'react';
import { Home, BookOpen, Mail, LogIn, UserPlus, Menu, X, Send, MessageSquare, Clock, Video, Inbox, Edit3, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAuth } from './context/authcontext';
import Navbar from './component/navbar.jsx';
import TeacherDashboard from './component/teacherdashboard.jsx';
import Carousel from './component/carasol.jsx';
import LandingPage from './component/landingpage.jsx';      
import { Routes, Route } from 'react-router-dom';
import Login from './pages/login.jsx';
import Signup from './pages/signup.jsx';
// Landing Page Component
// Main App Component
const App = () => {
  const { isAuthenticated, user } = useAuth();
  const handleLogin = (user) => {
  console.log("Logged in:", user);
};

  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route path ='/signup' element={<Signup />} />
        <Route path="/" element={
          <>
            <Navbar />
            {isAuthenticated && user?.role === 'teacher' ? (
              <TeacherDashboard />
            ) : (
              <LandingPage />
            )}
          </>
        } />
      </Routes>
    </div>
  );
};
export default App