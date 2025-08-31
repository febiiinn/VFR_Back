import React, { useState } from 'react';
import axios from 'axios';

const TestConnection = () => {
  const [message, setMessage] = useState('');
  const [userData, setUserData] = useState(null);

  const testConnection = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/test/hello');
      setMessage(response.data);
    } catch (error) {
      setMessage('Connection failed: ' + error.message);
    }
  };

  const getUserData = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/test/user');
      setUserData(response.data);
    } catch (error) {
      setUserData('Failed to get user data: ' + error.message);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Test Connection to Backend</h2>
      
      <button onClick={testConnection} style={{ margin: '10px', padding: '10px' }}>
        Test Hello Endpoint
      </button>
      
      <button onClick={getUserData} style={{ margin: '10px', padding: '10px' }}>
        Get User Data
      </button>
      
      {message && (
        <div style={{ margin: '10px', padding: '10px', backgroundColor: '#f0f0f0' }}>
          <strong>Response:</strong> {message}
        </div>
      )}
      
      {userData && (
        <div style={{ margin: '10px', padding: '10px', backgroundColor: '#e0e0e0' }}>
          <strong>User Data:</strong> {JSON.stringify(userData)}
        </div>
      )}
    </div>
  );
};

export default TestConnection;