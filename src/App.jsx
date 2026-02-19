import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Drivers from './pages/Drivers';
import Users from './pages/Users';
import Rides from './pages/Rides';
import Dispatch from './pages/Dispatch';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Sidebar stays on the left */}
        <Sidebar />
        
        {/* The content changes based on the URL */}
        <div className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/drivers" element={<Drivers />} />
            <Route path="/rides" element={<Rides />} />
            <Route path="/users" element={<Users />} />
            <Route path="/dispatch" element={<Dispatch />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;