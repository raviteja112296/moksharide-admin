import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
import { Search, Trash2 } from 'lucide-react';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Real-time Listener
  useEffect(() => {
    // "users" collection name must match Firestore
    const unsub = onSnapshot(collection(db, "users"), (snapshot) => {
      const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setUsers(list);
    });
    return () => unsub(); // Cleanup on unmount
  }, []);

  // Filter Logic
  const filteredUsers = users.filter(user => 
    user.phone?.includes(searchTerm) || user.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id) => {
    if(window.confirm("Are you sure you want to delete this user?")) {
      await deleteDoc(doc(db, "users", id));
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>User Management ({users.length})</h1>
        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: 10, top: 12, color: '#94a3b8' }} />
          <input 
            className="search-input" 
            placeholder="Search name or phone..." 
            style={{ paddingLeft: '36px' }}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>
                  <div style={{ fontWeight: 'bold' }}>{user.name || 'Guest'}</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>ID: {user.id.substring(0,6)}...</div>
                </td>
                <td>{user.phone || user.mobile}</td>
                <td>{user.email || 'N/A'}</td>
                <td>{user.createdAt?.toDate ? new Date(user.createdAt.toDate()).toLocaleDateString() : 'N/A'}</td>
                <td>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(user.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;