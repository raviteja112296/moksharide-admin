import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';

import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Drivers from './pages/Drivers';
import Users from './pages/Users';
import Rides from './pages/Rides';
import Dispatch from './pages/Dispatch'; // Optional
import Login from './pages/Login'; // <-- Import the new Login page
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // To check if Firebase is figuring out if we are logged in

  // Listen for login/logout changes (Like a StreamBuilder in Flutter)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Show a blank screen or spinner while checking auth status
  if (loading) return <div style={{ display: 'flex', height: '100vh', justifyContent: 'center', alignItems: 'center' }}>Loading MokshaRide Admin...</div>;

  // If no user is logged in, ONLY show the Login page
  if (!user) {
    return <Login />;
  }

  // If user is logged in, show the full Admin Panel
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        
        <div className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/drivers" element={<Drivers />} />
            <Route path="/users" element={<Users />} />
            <Route path="/rides" element={<Rides />} />
            <Route path="/dispatch" element={<Dispatch />} />
            
            {/* Catch-all: If they type a weird URL, send them to dashboard */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;