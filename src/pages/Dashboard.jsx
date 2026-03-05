

// export default Dashboard;
import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, query, limit, orderBy } from 'firebase/firestore';
// Make sure to import your initialized Firestore 'db' instance here:
import { db } from '../firebase'; 

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalDrivers: 0,
    onlineDrivers: 0,
    activeRides: 0,
    totalRevenue: 0,
  });
  
  const [recentRides, setRecentRides] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 🎧 1. LIVE LISTENER: Drivers
    const unsubscribeDrivers = onSnapshot(collection(db, 'drivers'), (snapshot) => {
      let onlineCount = 0;
      snapshot.forEach((doc) => {
        if (doc.data().isOnline === true) onlineCount++;
      });
      
      setStats((prev) => ({ 
        ...prev, 
        totalDrivers: snapshot.size, 
        onlineDrivers: onlineCount 
      }));
    });

    // 🎧 2. LIVE LISTENER: Ride Requests & Revenue
    const unsubscribeRides = onSnapshot(collection(db, 'ride_requests'), (snapshot) => {
      let activeCount = 0;
      let revenue = 0;
      let ridesData = [];

      snapshot.forEach((doc) => {
        const data = doc.data();
        
        // Count active rides (requested, accepted, arrived, or started)
        if (['requested', 'accepted', 'arrived', 'started'].includes(data.status)) {
          activeCount++;
        }
        
        // Calculate Total Revenue from completed rides
        if (data.status === 'completed' && data.estimatedPrice) {
          revenue += Number(data.estimatedPrice);
        }

        ridesData.push({ id: doc.id, ...data });
      });

      // Sort for the recent rides table (newest first)
      ridesData.sort((a, b) => {
        const timeA = a.createdAt?.toMillis() || 0;
        const timeB = b.createdAt?.toMillis() || 0;
        return timeB - timeA;
      });

      setStats((prev) => ({ 
        ...prev, 
        activeRides: activeCount, 
        totalRevenue: revenue 
      }));
      setRecentRides(ridesData.slice(0, 5)); // Keep only top 5 for the dashboard
      setIsLoading(false);
    });

    // Cleanup listeners when admin leaves the page
    return () => {
      unsubscribeDrivers();
      unsubscribeRides();
    };
  }, []);

  if (isLoading) return <div style={{ padding: '20px' }}>Loading Live Data...</div>;

  return (
    <div style={{ padding: '20px', fontFamily: 'system-ui, sans-serif' }}>
      <h1 style={{ color: '#1E3C72', marginBottom: '20px' }}>Admin Dashboard</h1>
      
      {/* 📊 STATS ROW */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
        
        {/* Total Drivers Card */}
        <div style={cardStyle}>
          <h3 style={titleStyle}>Total Drivers</h3>
          <p style={valueStyle}>{stats.totalDrivers}</p>
          <span style={{ color: 'gray', fontSize: '14px' }}>
            🟢 {stats.onlineDrivers} currently online
          </span>
        </div>

        {/* Active Rides Card */}
        <div style={cardStyle}>
          <h3 style={titleStyle}>Live Rides</h3>
          <p style={{ ...valueStyle, color: '#00C853' }}>{stats.activeRides}</p>
          <span style={{ color: 'gray', fontSize: '14px' }}>In progress right now</span>
        </div>

        {/* Revenue Card */}
        <div style={cardStyle}>
          <h3 style={titleStyle}>Total Revenue</h3>
          <p style={valueStyle}>₹ {stats.totalRevenue.toLocaleString()}</p>
          <span style={{ color: 'gray', fontSize: '14px' }}>Lifetime completed rides</span>
        </div>
      </div>

      {/* 📋 RECENT ACTIVITY TABLE */}
      <h2 style={{ color: '#333', marginBottom: '15px' }}>Live Ride Feed</h2>
      <div style={{ backgroundColor: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #eee' }}>
            <tr>
              <th style={thStyle}>Ride ID</th>
              <th style={thStyle}>Type</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Fare</th>
            </tr>
          </thead>
          <tbody>
            {recentRides.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ padding: '20px', textAlign: 'center', color: 'gray' }}>No recent rides found.</td>
              </tr>
            ) : (
              recentRides.map((ride) => (
                <tr key={ride.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={tdStyle}>{ride.id.substring(0, 8)}...</td>
                  <td style={tdStyle}>
                    <span style={getBadgeStyle(ride.serviceType)}>{ride.serviceType?.toUpperCase()}</span>
                  </td>
                  <td style={tdStyle}>
                    <span style={{ 
                      color: ride.status === 'completed' ? 'green' : 
                             ride.status === 'started' ? 'blue' : 'orange',
                      fontWeight: 'bold'
                    }}>
                      {ride.status.toUpperCase()}
                    </span>
                  </td>
                  <td style={tdStyle}>₹{ride.estimatedPrice || '-'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 🎨 INLINE STYLES FOR QUICK SETUP
const cardStyle = {
  flex: 1,
  backgroundColor: 'white',
  padding: '24px',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
  border: '1px solid #f0f0f0'
};

const titleStyle = { margin: '0 0 10px 0', color: '#666', fontSize: '16px', fontWeight: '600' };
const valueStyle = { margin: '0 0 8px 0', fontSize: '32px', fontWeight: 'bold', color: '#333' };
const thStyle = { padding: '16px', color: '#666', fontWeight: '600' };
const tdStyle = { padding: '16px', color: '#333' };

const getBadgeStyle = (type) => ({
  backgroundColor: type === 'auto' ? '#FFF3E0' : type === 'bike' ? '#E3F2FD' : '#E8F5E9',
  color: type === 'auto' ? '#E65100' : type === 'bike' ? '#1565C0' : '#2E7D32',
  padding: '4px 8px',
  borderRadius: '6px',
  fontSize: '12px',
  fontWeight: 'bold'
});

export default Dashboard;