import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Car, Users, MapPin, Send, LogOut } from 'lucide-react';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
const Sidebar = () => {
  const location = useLocation(); // To highlight the active tab

  // Helper to make the active link look different
  const getLinkClass = (path) => {
    return location.pathname === path ? "nav-link active" : "nav-link";
  };
const handleLogout = async () => {
    if(window.confirm("Are you sure you want to log out?")) {
      await signOut(auth);
    }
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
    {/* 3. Add this at the very bottom of the sidebar */}
      <div style={{ marginTop: 'auto' }}> {/* Pushes it to the bottom */}
        <hr style={{ borderColor: '#334155', margin: '20px 0', opacity: 0.5 }} />
        <button 
          onClick={handleLogout}
          style={{
            display: 'flex', alignItems: 'center', gap: '12px', width: '100%',
            padding: '12px 16px', backgroundColor: 'transparent', color: '#ef4444',
            border: 'none', borderRadius: '8px', cursor: 'pointer',
            fontSize: '16px', textAlign: 'left'
          }}
        >
          <LogOut size={20} /> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;