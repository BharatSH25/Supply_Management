import React from 'react';

import { useSession } from '../auth/SessionContext'; // adjust path accordingly
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;


const Confirmation = ({ onPanelChange, userData }) => {
  const { session, updateSession, fetchSession } = useSession();
  const handleBackToLogin = async() => {
    console.log('Back button clicked'); // 🐞 debug
    try {
      const res = await fetch(`${API_BASE_URL}/auth/logout`, {
        method: "POST",
        credentials: "include", // send cookie for server-side session
      });
  
      if (res.ok) {
        updateSession({
          loggedIn: false,
          user: null,
          verified: null,
        });
        window.location.href = "/"; // redirect to login
      } else {
        console.error("Failed to logout");
      }
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div className="login-box">
      <div className="confirmation-container">
        <div className="confirmation-icon">✓</div>
        <h1 className="login-title">Application Received!</h1>
        <p className="login-subtitle">
          Thank you for your interest in Star AI Inventory Management
        </p>

        <div className="confirmation-message">
          <p>
            Our team will review your application and contact you within{' '}
            <strong>24 hours</strong>.
          </p>
          <p>
            We'll reach out at <strong>{userData.email}</strong> or{' '}
            <strong>{userData.phone}</strong>.
          </p>
        </div>

        <div className="next-steps">
          <h3>What happens next?</h3>
          <ul>
            <li>Application review by our team</li>
            <li>Customized solution demonstration</li>
            <li>Onboarding process setup</li>
          </ul>
        </div>

        <button className="login-button" onClick={handleBackToLogin}>
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default Confirmation;
