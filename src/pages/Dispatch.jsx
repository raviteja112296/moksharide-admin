import React, { useState } from 'react';
import axios from 'axios';
import { Send } from 'lucide-react'; // Icon

const Dispatch = () => {
  // 1. STATE: These variables hold the data from your input boxes
  const [fcmToken, setFcmToken] = useState('');
  const [title, setTitle] = useState('New Ride Request');
  const [body, setBody] = useState('Pickup: Punganur Bus Stand');
  
  // To show loading/success messages
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  // 2. FUNCTION: This runs when you click "Send Notification"
  const handleSendNotification = async (e) => {
    e.preventDefault(); // Prevents the page from reloading
    setLoading(true);
    setStatus('');

    // The data your backend expects (CHANGE THIS to match your exact backend keys)
    const payload = {
      token: fcmToken, // or "topic" if you use topics
      notification: {
        title: title,
        body: body
      },
      data: {
       rideId: '123',
        pickupLat: 'chintamani',
        pickupLng: 'chowdepalli',
        fare: '40',
        type: "ride_request"
      }
    };

    try {
      // 3. API CALL: Sending data to your Render Backend
      const response = await axios.post(
        'https://moksha-api.onrender.com/send-ride-notification', 
        payload
      );
      
      console.log("Success:", response.data);
      setStatus('✅ Notification Sent Successfully!');
    } catch (error) {
      console.error("Error:", error);
      setStatus('❌ Failed to send. Check console for details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Manual Dispatch</h1>
      <p>Test your notification logic directly from here.</p>

      <div className="card" style={{ maxWidth: '500px' }}>
        <form onSubmit={handleSendNotification} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          
          {/* Input for FCM Token */}
          <div>
            <label>Target FCM Token (Driver Device ID):</label>
            <input 
              type="text" 
              value={fcmToken}
              onChange={(e) => setFcmToken(e.target.value)}
              placeholder="Enter the driver's FCM token here..."
              style={{ width: '100%', padding: '10px', marginTop: '5px' }}
              required
            />
          </div>

          {/* Input for Title */}
          <div>
            <label>Notification Title:</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ width: '100%', padding: '10px', marginTop: '5px' }}
            />
          </div>

          {/* Input for Body */}
          <div>
            <label>Message Body:</label>
            <textarea 
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows="3"
              style={{ width: '100%', padding: '10px', marginTop: '5px' }}
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={loading}
            style={{ 
              backgroundColor: loading ? '#ccc' : '#2ecc71', 
              color: 'white', 
              padding: '12px', 
              border: 'none', 
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              fontSize: '16px'
            }}
          >
            {loading ? 'Sending...' : <><Send size={18} /> Send Notification</>}
          </button>

          {/* Status Message */}
          {status && <p style={{ fontWeight: 'bold' }}>{status}</p>}

        </form>
      </div>
    </div>
  );
};

export default Dispatch;