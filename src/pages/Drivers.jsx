import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { Search, CheckCircle, XCircle } from 'lucide-react';

const Drivers = () => {
  const [drivers, setDrivers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // "drivers" collection must match Firestore
    const unsub = onSnapshot(collection(db, "drivers"), (snapshot) => {
      setDrivers(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    await updateDoc(doc(db, "drivers", id), {
      status: newStatus,
      isVerified: newStatus === 'approved'
    });
  };

  const filteredDrivers = drivers.filter(d => 
    d.name?.toLowerCase().includes(searchTerm.toLowerCase()) || d.phone?.includes(searchTerm)
  );

  return (
    <div>
      <div className="page-header">
        <h1>Driver Management ({drivers.length})</h1>
        <input 
          className="search-input" 
          placeholder="Search driver..." 
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Driver</th>
              <th>Vehicle Details</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredDrivers.map((driver) => (
              <tr key={driver.id}>
                <td>
                  <div style={{ fontWeight: 'bold' }}>{driver.name}</div>
                  <div style={{ color: '#64748b' }}>{driver.phone}</div>
                </td>
                <td>
                  <div>{driver.vehicleModel || 'Unknown Car'}</div>
                  <div style={{ fontSize: '0.85rem', background: '#f1f5f9', display: 'inline-block', padding: '2px 6px', borderRadius: '4px' }}>
                    {driver.vehicleNumber}
                  </div>
                </td>
                <td>
                  <span className={`badge ${driver.status === 'approved' ? 'success' : 'warning'}`}>
                    {driver.status || 'pending'}
                  </span>
                </td>
                <td>
                  {driver.status !== 'approved' && (
                    <button 
                      className="btn btn-primary btn-sm"
                      onClick={() => handleStatusChange(driver.id, 'approved')}
                    >
                      <CheckCircle size={16} /> Approve
                    </button>
                  )}
                  {driver.status === 'approved' && (
                    <button 
                      className="btn btn-danger btn-sm"
                      onClick={() => handleStatusChange(driver.id, 'blocked')}
                    >
                      <XCircle size={16} /> Block
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Drivers;