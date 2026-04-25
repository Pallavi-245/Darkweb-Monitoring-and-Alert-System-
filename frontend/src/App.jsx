import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Search from './pages/Search';
import SearchResults from './pages/SearchResults';
import Dashboard from './pages/Dashboard';
import ThreatFeed from './pages/ThreatFeed';
import Alerts from './pages/Alerts';

import Login from './pages/Login';
import Register from './pages/Register';
import axios from 'axios';

// Set up Axios Interceptor for JWT
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  const [isPopup, setIsPopup] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Basic detection for extension popup window
    if (window.innerWidth < 850 && window.innerHeight < 650) {
      setIsPopup(true);
      document.body.classList.add('is-popup');
    }
    
    // Check auth
    if (localStorage.getItem('token')) {
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <Router>
      <div className="app-container">
        <Navbar isPopup={isPopup} />
        <main className="container">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Routes */}
            <Route path="/" element={<ProtectedRoute><Search /></ProtectedRoute>} />
            <Route path="/results" element={<ProtectedRoute><SearchResults /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/threat-feed" element={<ProtectedRoute><ThreatFeed /></ProtectedRoute>} />
            <Route path="/alerts" element={<ProtectedRoute><Alerts /></ProtectedRoute>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
