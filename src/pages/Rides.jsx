import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import { MapPin } from 'lucide-react';

const Rides = () => {
  const [rides, setRides] = useState([]);

  useEffect(() => {
    // "rides" collection. Ordering by date (newest first).
    // Note: You might need to create an index in Firestore Console if this errors.
    const q = query(collection(db, "ride_requests"), orderBy("createdAt", "desc"), limit(50));
    
    const unsub = onSnapshot(q, (snapshot) => {
      setRides(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  const getStatusColor = (status) => {
    if (status === 'completed') return 'success';
    if (status === 'cancelled') return 'danger';
    if (status === 'ongoing') return 'info';
    return 'warning'; // pending
  };

  return (
    <div>
      <h1>Ride History</h1>
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Ride ID</th>
              <th>From / To</th>
              <th>Customer / Driver</th>
              <th>Fare</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rides.map((ride) => (
              <tr key={ride.id}>
                <td style={{ fontSize: '0.8rem', color: '#64748b' }}>#{ride.id.substring(0,6)}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <MapPin size={14} color="green" /> {ride.pickupAddress?.substring(0, 20)}...
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '4px' }}>
                    <MapPin size={14} color="red" /> {ride.dropAddress?.substring(0, 20)}...
                  </div>
                </td>
                <td>
                  <div>Cust: {ride.username || 'Unknown'}</div>
                  <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Drv: {ride.assignedDriverName || 'Finding...'}</div>
                </td>
                <td style={{ fontWeight: 'bold' }}>₹{(ride.estimatedPrice)}</td>
                <td>
                  <span className={`badge ${getStatusColor(ride.status)}`}>
                    {ride.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Rides;