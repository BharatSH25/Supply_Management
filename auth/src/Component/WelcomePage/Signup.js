import React, { useState, useEffect, useRef } from 'react';
import logo from '../Images/logostar.png';
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

const Signup = ({ onPanelChange }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [showOtpSection, setShowOtpSection] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [verificationError, setVerificationError] = useState('');
  const [verificationSuccess, setVerificationSuccess] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const successRef = useRef(null);

  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  useEffect(() => {
    if (verificationSuccess) {
      setIsAnimating(true);
      const timer = setTimeout(() => {
        onPanelChange('business-details', formData.email, formData.phone, formData);
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, [verificationSuccess, onPanelChange, formData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
    setVerificationError('');
  };

  const handleOtpChange = (index, value) => {
    if (value.match(/^[0-9]?$/)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      setVerificationError('');

      // Auto-focus to next input
      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`).focus();
      }
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus();
    }
  };

  const sendOtp = async () => {
    if (!formData.phone.match(/^\d{10}$/)) {
      setVerificationError('Please enter a valid 10-digit phone number');
      return;
    }

    try {
      console.log('Sending OTP to:', formData.phone);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIsOtpSent(true);
      setCountdown(30);
      setVerificationError('');
    } catch (error) {
      setVerificationError('Failed to send OTP. Please try again.');
    }
  };

  const resendOtp = () => {
    if (countdown === 0) {
      sendOtp();
    }
  };
  const verifyOtp = async (e) => {
    e.preventDefault();
  
    const otpValue = otp.join('');
    if (otpValue.length !== 6) {
      setVerificationError('Please enter complete 6-digit OTP');
      return;
    }
  
    try {
      console.log('Verifying OTP:', otpValue);
  
      // Call FastAPI verify_otp endpoint
      const response = await fetch(`${API_BASE_URL}/auth/verify_otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // important to send session cookies
        body: JSON.stringify({
          email: formData.email, // email from registration form
          otp: otpValue,
        }),
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        setVerificationError(data.detail || 'Invalid OTP. Please try again.');
        return;
      }
  
      // OTP verified successfully
      setVerificationSuccess(true);
      setVerificationError('');
      console.log('OTP verified:', data.message);
  
      // Optionally, redirect or fetch protected info
      // e.g., fetch user profile
    } catch (error) {
      console.error('Error verifying OTP:', error);
      setVerificationError('Something went wrong. Please try again.');
    }
  };
  
  // const verifyOtp = async (e) => {
  //   e.preventDefault();
    
  //   const otpValue = otp.join('');
  //   if (otpValue.length !== 6) {
  //     setVerificationError('Please enter complete 6-digit OTP');
  //     return;
  //   }

  //   try {
  //     console.log('Verifying OTP:', otpValue);
      
  //     // Simulate API call
  //     await new Promise(resolve => setTimeout(resolve, 1000));
      
  //     // Demo validation - accept any OTP except all zeros
  //     if (otpValue === '000000') {
  //       setVerificationError('Invalid OTP. Please try again.');
  //       return;
  //     }

  //     setVerificationSuccess(true);
  //     setVerificationError('');
  //   } catch (error) {
  //     setVerificationError('Invalid OTP. Please try again.');
  //   }
  // };

  // const handleRegister = async (e) => {
  //   e.preventDefault();
    
  //   if (!formData.name || !formData.email || !formData.phone) {
  //     setVerificationError('Please fill all required fields');
  //     return;
  //   }

  //   if (!formData.phone.match(/^\d{10}$/)) {
  //     setVerificationError('Please enter a valid 10-digit phone number');
  //     return;
  //   }

  //   setShowOtpSection(true);
  //   await sendOtp();
  // };
  const handleRegister = async (e) => {
    e.preventDefault();
  
    // Basic validation
    if (!formData.name || !formData.email || !formData.phone) {
      setVerificationError("Please fill all required fields");
      return;
    }
  
    if (!/^\d{10}$/.test(formData.phone)) {
      setVerificationError("Please enter a valid 10-digit phone number");
      return;
    }
  
    try {
      // Send registration request to backend
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // Important for cookies
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
        }),
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        setVerificationError(data.detail || "Failed to send OTP");
        return;
      }
  
      // OTP sent successfully
      setShowOtpSection(true);
      setVerificationError(""); // clear previous errors
      console.log("OTP sent:", data.message);
    } catch (error) {
      console.error("Error sending OTP:", error);
      setVerificationError("Something went wrong. Please try again.");
    }
  };
  

  const goBackToForm = () => {
    setShowOtpSection(false);
    setIsOtpSent(false);
    setOtp(['', '', '', '', '', '']);
    setVerificationError('');
    setVerificationSuccess(false);
  };

  return (
    <div className="login-box">
      {/* --- Header Section --- */}
      <div style={{ textAlign: 'center', marginBottom: '25px' }}>
        <img src={logo} alt="Star AI Logo" style={{ width: '70px', height: 'auto' }} />
        <h1 className="login-title" style={{ marginBottom: '5px' }}>Register</h1>
        <p className="login-subtitle">
          {verificationSuccess ? 'Verification Successful!' : 
           showOtpSection ? 'Verify your phone number' : 'Create your account to continue'}
        </p>
      </div>

      {/* --- Success Message with Animation --- */}
      {verificationSuccess && (
        <div 
          ref={successRef}
          className={`success-message ${isAnimating ? 'animate-success' : ''}`}
          style={{
            backgroundColor: '#e6f7ee',
            color: '#00b894',
            padding: '20px',
            borderRadius: '8px',
            marginBottom: '20px',
            textAlign: 'center',
            border: '2px solid #55efc4',
            transform: isAnimating ? 'scale(1.05)' : 'scale(1)',
            transition: 'all 0.5s ease-in-out'
          }}
        >
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>✓</div>
          <h3 style={{ margin: '0 0 10px 0', color: '#00b894' }}>Phone Verified Successfully!</h3>
          <p style={{ margin: 0, fontSize: '14px' }}>Redirecting to business details...</p>
        </div>
      )}

      {/* --- Error Message --- */}
      {verificationError && !verificationSuccess && (
        <div className="error-message">
          {verificationError}
        </div>
      )}

      {!verificationSuccess ? (
        !showOtpSection ? (
          /* --- Registration Form --- */
          <form onSubmit={handleRegister}>
            <div className="input-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
              />
            </div>

            <div className="input-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="e.g., name@example.com"
              />
            </div>

            <div className="input-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Enter your 10-digit phone number"
                maxLength="10"
              />
            </div>

            <button type="submit" className="login-button">
              Send Verification Code
            </button>
          </form>
        ) : (
          /* --- OTP Verification Section --- */
          <form onSubmit={verifyOtp}>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <p style={{ color: '#666', marginBottom: '10px' }}>
                We've sent a 6-digit verification code to
              </p>
              <p style={{ fontWeight: '700', color: '#005f66', fontSize: '16px' }}>
                +91 {formData.phone}
              </p>
            </div>

            {/* OTP Input Boxes */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              marginBottom: '20px',
              gap: '10px'
            }}>
           {otp.map((digit, index) => (
  <input
    key={index}
    id={`otp-${index}`}
    type="password"   // 👈 changed from "text" to "password"
    maxLength="1"
    value={digit}
    onChange={(e) => handleOtpChange(index, e.target.value)}
    onKeyDown={(e) => handleOtpKeyDown(index, e)}
    style={{
      width: '40px',
      height: '50px',
      textAlign: 'center',
      fontSize: '20px',
      fontWeight: '700',
      border: '2px solid #d0d0d0',
      borderRadius: '6px',
      backgroundColor: '#fafafa',
      transition: 'all 0.2s ease-in-out'
    }}
    onFocus={(e) => e.target.select()}
  />
))}

            </div>

            {/* Resend OTP Section */}
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              {countdown > 0 ? (
                <p style={{ color: '#666', fontSize: '14px' }}>
                  Resend OTP in <span style={{ fontWeight: '700', color: '#005f66' }}>{countdown}</span> seconds
                </p>
              ) : (
                <button
                  type="button"
                  onClick={resendOtp}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#0089b3',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '600',
                    textDecoration: 'underline'
                  }}
                >
                  Resend OTP
                </button>
              )}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '10px' }}>
              {/* <button
                type="button"
                onClick={goBackToForm}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: 'transparent',
                  border: '2px solid #005f66',
                  borderRadius: '6px',
                  color: '#005f66',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#005f66';
                  e.target.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = '#005f66';
                }}
              >
                Back
              </button> */}
              <button
                type="submit"
                className="login-button"
                style={{ flex: 2 }}
              >
                Verify & Continue
              </button>
            </div>
          </form>
        )
      ) : null}

      {/* --- Login Link --- */}
      {!showOtpSection && !verificationSuccess && (
        <div style={{
          textAlign: 'center',
          marginTop: '20px',
          fontSize: '14px',
          color: '#666'
          
        }}>
          Already have an account?{' '}
          <span
            onClick={() => onPanelChange('login')}
            style={{
              color: '#0089b3',
              fontWeight: '700',
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
          >
            Log in
          </span>
        </div>
      )}
    </div>
  );
};

export default Signup;