// import React, { useState, useEffect } from 'react';
// import { useNavigate } from "react-router-dom";
// import { useSession } from "../../Component/auth/SessionContext";
// import Login from './Login';
// import Signup from './Signup';
// import OTPVerification from './OTPVerification';
// import Confirmation from './Confirmation';
// import RetailerForm from '../RegForm';
// import logo from '../Images/Logo.png';
// import './welcome.css';

// const WelcomeWindow = () => {
//   const navigate = useNavigate();
//   const { session } = useSession();

//   const [activePanel, setActivePanel] = useState('login');
//   const [userEmail, setUserEmail] = useState('');
//   const [userPhone, setUserPhone] = useState('');
//   const [userData, setUserData] = useState({});

//   // ✅ Use the shared session info instead of calling check_session again
//   useEffect(() => {
//     if (session.loading) return; // wait until ready

//     if (session.loggedIn) {
//       if (session.verified === "verified") {
//         navigate("/dashboard");
//       } else if (session.verified === "not_applied") {
//         setActivePanel("business-details");
//       }
//     }
//   }, [session, navigate]);

//   const handlePanelChange = (panel, email = '', phone = '', data = {}) => {
//     setActivePanel(panel);
//     if (email) setUserEmail(email);
//     if (phone) setUserPhone(phone);
//     if (data) setUserData({ ...userData, ...data });
//   };

//   return (
//     <div className="welcome-container">
//       <header className="welcome-header">
//         <div className="logo-container">
//           <img src={logo} alt="Tardid Technologies Logo" className="logo-img" />
//           <p className="header-title">Tardid Technologies</p>
//         </div>
//       </header>

//       <main className="welcomemain-content">
//         {activePanel === 'login' && <Login onPanelChange={handlePanelChange} />}
//         {activePanel === 'signup' && <Signup onPanelChange={handlePanelChange} />}
//         {activePanel === 'business-details' && (
//           <RetailerForm onPanelChange={handlePanelChange} userData={userData} />
//         )}
//         {activePanel === 'otp' && (
//           <OTPVerification onPanelChange={handlePanelChange} email={userEmail} phone={userPhone} />
//         )}
//         {activePanel === 'confirmation' && (
//           <Confirmation onPanelChange={handlePanelChange} userData={userData} />
//         )}
//       </main>
//     </div>
//   );
// };

// export default WelcomeWindow;
import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { useSession } from "../../Component/auth/SessionContext";
import Login from './Login';
import Signup from './Signup';
import OTPVerification from './OTPVerification';
import Confirmation from './Confirmation';
import RetailerForm from '../RegForm';
import logo from '../Images/Logo.png';
import Spinner from "../Spinner/Spinner";  // ✅ Import here
import './welcome.css';

const WelcomeWindow = () => {
  const navigate = useNavigate();
  const { session } = useSession();

  const [activePanel, setActivePanel] = useState(null); // start with null
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [userData, setUserData] = useState({});

  useEffect(() => {
    if (session.loading) return; // Wait for session
    if (session.loggedIn) {
      if (session.verified === "verified") {
        navigate("/dashboard");
      } else if (session.verified === "not_applied" || session.verified === "applied") {
        setActivePanel("business-details");
      }
    } else {
      setActivePanel("login");
    }
  }, [session, navigate]);

  const handlePanelChange = (panel, email = '', phone = '', data = {}) => {
    setActivePanel(panel);
    if (email) setUserEmail(email);
    if (phone) setUserPhone(phone);
    if (data) setUserData({ ...userData, ...data });
  };

  // ✅ Show spinner while session is loading
  if (session.loading || activePanel === null) {
    return <Spinner message="Checking session..." />;
  }

  return (
    <div className="welcome-container">
      <header className="welcome-header">
        <div className="logo-container">
          <img src={logo} alt="Tardid Technologies Logo" className="logo-img" />
          <p className="header-title">Tardid Technologies</p>
        </div>
      </header>

      <main className="welcomemain-content">
        {activePanel === 'login' && <Login onPanelChange={handlePanelChange} />}
        {activePanel === 'signup' && <Signup onPanelChange={handlePanelChange} />}
        {activePanel === 'business-details' && (
          <RetailerForm onPanelChange={handlePanelChange} userData={userData} />
        )}
        {activePanel === 'otp' && (
          <OTPVerification onPanelChange={handlePanelChange} email={userEmail} phone={userPhone} />
        )}
        {activePanel === 'confirmation' && (
          <Confirmation onPanelChange={handlePanelChange} userData={userData} />
        )}
      </main>
    </div>
  );
};

export default WelcomeWindow;
