import React, { useState } from "react";
import { FiBell } from "react-icons/fi";
import { FaUser } from "react-icons/fa";
import logo from "../Images/Logo.png";
import smallLogo from "../Images/navy logo.png";
import { useSession } from '../auth/SessionContext'; // adjust path accordingly
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;


const TopNav = () => {
  const [showMenu, setShowMenu] = useState(false);
  const { session, updateSession, fetchSession } = useSession();
  // const handleLogout = () => {
  //   // logout logic
  //   localStorage.removeItem("authToken");
  //   window.location.href = "/"; // redirect to login
  // };
  const handleLogout = async () => {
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
    <>
      <style>{`
        .top-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 10px;
          height: 50px;
          background-color: #121212;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
          border-bottom: 1px solid #1e2a3a;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .logo {
          display: flex;
          align-items: center;
          font-weight: 600;
          font-size: 18px;
          color: #ffffff;
          margin-left: 14px;
        }

        .logo-icon {
          margin-right: 28px;
          height: 32px;
        }

        .dashboard-title {
          font-size: 18px;
          font-weight: 600;
          color: #e0e0e0;
          text-align: center;
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-right:130px;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 20px;
          position: relative;
        }

        .notification-bell {
          position: relative;
          cursor: pointer;
          font-size: 1.2em;
          color: #e0e0e0;
          margin-top: 6px;
        }

        .notification-count {
          position: absolute;
          top: -8px;
          right: -6px;
          background-color: #e74c3c;
          color: white;
          border-radius: 50%;
          width: 14px;
          height: 14px;
          font-size: 0.55em;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
        }

        .user-avatar {
          width: 28px;
          height: 28px;
          background-color: teal;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1em;
          color: white;
          cursor: pointer;
        }

        /* Dropdown menu */
        .dropdown-menu {
          position: absolute;
          top: 40px;
          right: 0;
          background: #1e1e1e;
          border: 1px solid #333;
          border-radius: 8px;
          min-width: 140px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.5);
          display: flex;
          flex-direction: column;
          z-index: 999;
        }

        .dropdown-menu button {
          padding: 10px;
          border: none;
          background: none;
          color: #e0e0e0;
          text-align: left;
          cursor: pointer;
        }

        .dropdown-menu button:hover {
          background: #2a2a2a;
        }
      `}</style>

      <header className="top-nav">
        <div  className="logo">
          <img src={logo} alt="Tardid Technologies Logo" className="logo-icon" />
          <span>TARDID TECHNOLOGIES</span>
        </div>

        <div className="dashboard-title">
          <span>INDIAN NAVY MO</span>
        </div>

        <div className="user-profile">
          <div className="notification-bell">
            <FiBell />
            <span className="notification-count">3</span>
          </div>

          <div
            className="user-avatar"
            onClick={() => setShowMenu(!showMenu)}
          >
            <FaUser />
          </div>

          {showMenu && (
            <div className="dropdown-menu">
              <button onClick={() => alert("Profile Clicked")}>Profile</button>
              <button onClick={() => alert("Settings Clicked")}>Settings</button>
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default TopNav;
