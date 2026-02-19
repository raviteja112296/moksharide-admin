import React from 'react';

const Dashboard = () => {
  return (
    <div>
      <h1>Dashboard</h1>
      
      {/* Stats Row */}
      <div style={{ display: 'flex', gap: '20px' }}>
        <div className="card" style={{ flex: 1 }}>
          <h3>Total Drivers</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>124</p>
        </div>
        <div className="card" style={{ flex: 1 }}>
          <h3>Active Rides</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: 'green' }}>45</p>
        </div>
        <div className="card" style={{ flex: 1 }}>
          <h3>Total Revenue</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>₹ 12,400</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;