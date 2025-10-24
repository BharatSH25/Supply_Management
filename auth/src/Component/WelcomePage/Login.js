import React, { useState } from 'react';
import logo from '../Images/logostar.png'; // सुनिश्चित करें कि लोगो आपकी प्रोजेक्ट फ़ोल्डर में है
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

const Login = ({ onPanelChange }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  // const handleContinue = (e) => {
  //   e.preventDefault();
  //   // बेसिक वैलिडेशन: सुनिश्चित करें कि ईमेल खाली नहीं है
  //   if (!email.trim()) {
  //     setError('Email or phone number is required.');
  //     return;
  //   }
  //   setError(''); // कोई त्रुटि नहीं होने पर त्रुटि संदेश साफ़ करें
  //   console.log('Proceeding to OTP for:', email);
  //   onPanelChange('otp', email, ''); // OTP पैनल पर जाएं
  // };

  const handleContinue = async (e) => {
    e.preventDefault();
  
    if (!email.trim()) {
      setError('Email or phone number is required.');
      return;
    }
    setError('');
  
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // 👈 this ensures cookies (session_id) are sent and stored
        body: JSON.stringify({ email }),
      });
  
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.detail || "Login failed");
      }
  
      const data = await response.json();
      console.log("Login response:", data);
  
      // Move to OTP panel
      onPanelChange('otp', email, '');
  
    } catch (err) {
      console.error("Login error:", err);
      setError(err.message);
    }
  };
  

  const handleInputChange = (e) => {
    setEmail(e.target.value);
    if (error) {
      setError(''); // उपयोगकर्ता द्वारा टाइप करते ही त्रुटि संदेश हटा दें
    }
  };

  return (
    <div className="login-box">
      {/* --- हेडर सेक्शन --- */}
      <div style={{ textAlign: 'center', marginBottom: '25px' }}>
        <img src={logo} alt="Star AI Logo" style={{ width: '70px', height: 'auto' }} />
        <h1 className="login-title" style={{ marginBottom: '5px' }}>Login</h1>
        <p className="login-subtitle">Log in to continue to Star AI</p>
      </div>

      {/* --- लॉगिन फ़ॉर्म --- */}
      <form onSubmit={handleContinue}>
        <div className="input-group">
          <label htmlFor="email">Email or mobile phone number</label>
          <input
            type="text" // 'text' रखा गया है ताकि फ़ोन नंबर भी काम करे
            id="email"
            value={email}
            onChange={handleInputChange}
            required
            placeholder="Enter your email or phone"
          />
          {error && <p style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>{error}</p>}
        </div>

        <button type="submit" className="login-button">
          Continue
        </button>
      </form>

      {/* --- साइन अप पर जाने का लिंक --- */}
      <div style={{
        textAlign: 'center',
        marginTop: '20px',
        fontSize: '14px',
        color: '#666'
      }}>
        Don't have an account?{' '}
        <span
          onClick={() => onPanelChange('signup')}
          style={{
            color: '#0089b3',
            fontWeight: '700',
            cursor: 'pointer',
            textDecoration: 'underline'
          }}
        >
          Create account
        </span>
      </div>
    </div>
  );
};

export default Login;