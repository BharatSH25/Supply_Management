import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import starLogo from "../Images/logostar.png"
import { MdOutlineVisibility, MdVisibility, MdVisibilityOff } from 'react-icons/md';
import { useSession } from "../../Component/auth/SessionContext";

// Ensure your main CSS file is imported
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

const OTPVerification = ({ onPanelChange, email, phone }) => {
  const [otp, setOtp] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [generatedCaptcha, setGeneratedCaptcha] = useState('');
  const [countdown, setCountdown] = useState(83);
  const [verificationStatus, setVerificationStatus] = useState(null);
  const [showOtp, setShowOtp] = useState(false); // New state to toggle OTP visibility
  const { updateSession } = useSession();

  
  // -- नया स्टेट: रीडायरेक्ट काउंटडाउन के लिए --
  const [redirectCountdown, setRedirectCountdown] = useState(3);
  
  const navigate = useNavigate();

  const generateCaptcha = useCallback(() => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let captchaString = '';
    for (let i = 0; i < 5; i++) {
      captchaString += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setGeneratedCaptcha(captchaString);
  }, []);

  useEffect(() => {
    generateCaptcha();
  }, [generateCaptcha]);

  useEffect(() => {
    let timer;
    if (countdown > 0 && verificationStatus !== 'success') {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown, verificationStatus]);

  // -- नया useEffect: सक्सेस होने पर काउंटडाउन शुरू करने के लिए --
  useEffect(() => {
    if (verificationStatus === 'success') {
      if (redirectCountdown > 0) {
        const timer = setTimeout(() => {
          setRedirectCountdown(redirectCountdown - 1);
        }, 1000);
        return () => clearTimeout(timer);
      } else {
        // जब काउंटडाउन 0 हो जाए, तो डैशबोर्ड पर नेविगेट करें
        navigate('/dashboard');
      }
    }
  }, [verificationStatus, redirectCountdown, navigate]);

  // const handleVerifyOtp = async (e) => {
  //   e.preventDefault();
  //   if (verificationStatus === 'success') return;

  //   if (captcha.toLowerCase() !== generatedCaptcha.toLowerCase()) {
  //     setVerificationStatus('captcha_error');
  //     generateCaptcha();
  //     return;
  //   }

  //   setVerificationStatus(null);
    
  //   try {
  //     const isVerified = await new Promise(resolve => setTimeout(() => resolve(otp === '123456'), 1000));
      
  //     if (isVerified) {
  //       // बस स्टेटस को 'success' पर सेट करें, useEffect बाकी काम करेगा
  //       setVerificationStatus('success');
  //     } else {
  //       setVerificationStatus('error');
  //       generateCaptcha();
  //     }
  //   } catch (error) {
  //     setVerificationStatus('error');
  //     console.error('OTP verification error:', error);
  //     generateCaptcha();
  //   }
  // };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
  
    if (verificationStatus === 'success') return;
  
    // ✅ Step 1: Captcha validation
    if (captcha.toLowerCase() !== generatedCaptcha.toLowerCase()) {
      setVerificationStatus('captcha_error');
      generateCaptcha();
      return;
    }
  
    setVerificationStatus(null);
  
    try {
      // ✅ Step 2: Send OTP verification request to FastAPI backend
      const response = await fetch(`${API_BASE_URL}/auth/login/verify_otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // 👈 allows cookie (session_id) to persist
        body: JSON.stringify({
          email: email,   // passed from parent component via onPanelChange
          otp: otp
        }),
      });
  
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.detail || "OTP verification failed");
      }
  
      const data = await response.json();
      console.log("OTP verification success:", data);
      // ✅ Immediately update global session state
        updateSession({
          loggedIn: true,
          verified:data.user.is_verified,
          user: data.user,  // depends on what your backend returns
        });
      // ✅ Step 3: If backend verified OTP successfully
      setVerificationStatus('success');




  
    } catch (error) {
      console.error("OTP verification error:", error);
      setVerificationStatus('error');
      generateCaptcha();
    }
  };
  
  
  const resendOtp = () => {
    if (countdown === 0) {
      setCountdown(83);
      setVerificationStatus(null);
      setOtp('');
      setCaptcha('');
      setShowOtp(false); // Reset visibility on resend
      generateCaptcha();
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const toggleOtpVisibility = () => {
    setShowOtp(!showOtp);
  };

  return (
    <div className="login-box" style={{ animation: 'scaleIn 0.4s ease-out' }}>
      
      {verificationStatus === 'success' ? (
        
        <div className="success-container">
          <div className="success-checkmark">
            <div className="checkmark-stem"></div>
            <div className="checkmark-kick"></div>
          </div>
          <h2 className="success-title">Success!</h2>
          {/* -- अपडेटेड सबटाइटल जो काउंटडाउन दिखाएगा -- */}
          <p className="success-subtitle">
            OTP verified. Redirecting in {redirectCountdown}...
          </p>
          {[...Array(10)].map((_, i) => <div key={i} className={`confetti-piece piece-${i}`}></div>)}
        </div>

      ) : (

        <>
          <form onSubmit={handleVerifyOtp}>
            <h1 className="login-title">Verify OTP</h1>
            <img 
              src={starLogo}
              alt="OTP Illustration" 
              className="otp-illustration" 
            />
            <p className="login-subtitle" style={{ marginBottom: '25px' }}>
              OTP has been sent to ******{phone ? phone.slice(-4) : '4449'}
            </p>

            {verificationStatus === 'error' && <div className="error-message">❌ Invalid OTP. Please try again.</div>}
            {verificationStatus === 'captcha_error' && <div className="error-message">❌ Invalid Captcha. Please try again.</div>}

            <div className="input-group">
              <label htmlFor="otp">Enter OTP</label>
              <div className="otp-input-wrapper">
                <input 
                  type={showOtp ? "text" : "password"} 
                  id="otp" 
                  value={otp} 
                  onChange={(e) => setOtp(e.target.value)} 
                  maxLength="6" 
                  required 
                  className="otp-input"
                />
                <button 
                  type="button" 
                  className="otp-toggle-btn"
                  onClick={toggleOtpVisibility}
                >
      


{showOtp ? <MdVisibilityOff /> : <MdOutlineVisibility />}
                </button>
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="captcha">Enter Captcha*</label>
              <div className="captcha-wrapper">
                <input type="text" id="captcha" value={captcha} onChange={(e) => setCaptcha(e.target.value)} required />
                <div className="captcha-box"><span className="captcha-text">{generatedCaptcha}</span></div>
                <button type="button" onClick={generateCaptcha} className="refresh-button">&#x21bb;</button>
              </div>
            </div>

            <button type="submit" className="login-button">Verify OTP</button>
          </form>

          <div className="otp-resend">
            {countdown > 0 ? (
              <p className="countdown-timer">Resend OTP in <span>{formatTime(countdown)}</span></p>
            ) : (
              <button onClick={resendOtp} className="resend-button">Resend OTP</button>
            )}
          </div>
          
          {onPanelChange && (
            <button className="back-button" onClick={() => onPanelChange('login')}>
              Back to Login
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default OTPVerification;