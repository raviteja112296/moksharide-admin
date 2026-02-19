import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Car, Users, MapPin, Send } from 'lucide-react'; 

const Sidebar = () => {
  const location = useLocation(); // To highlight the active tab

  // Helper to make the active link look different
  const getLinkClass = (path) => {
    return location.pathname === path ? "nav-link active" : "nav-link";
  };

  return (
    <div className="sidebar">
      <h2>Moksha Admin</h2>
      <hr style={{ borderColor: '#334155', margin: '20px 0', opacity: 0.5 }} />
      
      {/* 1. Dashboard */}
      <Link to="/" className={getLinkClass('/')}>
        <LayoutDashboard size={20} /> Dashboard
      </Link>

      {/* 2. Drivers */}
      <Link to="/drivers" className={getLinkClass('/drivers')}>
        <Car size={20} /> Drivers
      </Link>

      {/* 3. Users */}
      <Link to="/users" className={getLinkClass('/users')}>
        <Users size={20} /> Users
      </Link>

      {/* 4. RIDES (This was missing!) */}
      <Link to="/rides" className={getLinkClass('/rides')}>
        <MapPin size={20} /> Rides
      </Link>

      {/* 5. Dispatch (Optional) */}
      <Link to="/dispatch" className={getLinkClass('/dispatch')}>
        <Send size={20} /> Dispatch
      </Link>
    </div>
  );
};

export default Sidebar;