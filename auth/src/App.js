import React, { useState } from "react";
import { MemoryRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Order from "./Component/OrdersHistory/Order";
import DemandStatusTracker from "./Component/Tracker";
import ForecastTable from "./Component/TablePage/Tables";
import TopNav from "./Component/Navbar/Nav";
import Sidebar from "./Component/Sidebar/Sidebar";
import Login from "./Component/WelcomePage/WelcomeWindow.js";
import RegisterPage from "./Component/RegisterPage";
import './App.css';
import Dashboard from "./Component/Dashboard/Dashboard";
import WelcomeWindow from "./Component/WelcomePage/WelcomeWindow.js";
import ProtectedRoute from "./Component/auth/ProtectedRoute";
import { SessionProvider } from "./Component/auth/SessionContext";
 
function AppLayout() {
  const location = useLocation();
 
  // ✅ Hide sidebar on login & register pages
  const isAuthPage = location.pathname === "/" || location.pathname === "/register";
 
  // Theme state
  const [theme, setTheme] = useState("dark");
  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));
 
  return (
    <div className={`App ${theme}`}>
      {/* TopNav visible only on non-auth pages */}
      {!isAuthPage && <TopNav onToggleTheme={toggleTheme} currentTheme={theme} />}
 
      <div className="layout">
        {/* Sidebar hidden for login/register */}
        {!isAuthPage && <Sidebar />}
 
        <div className="content">
          {/* <Routes> */}
            {/* Auth pages */}
            {/* <Route path="/" element={<WelcomeWindow />} /> */}
            {/* <Route path="/register" element={<RegisterPage />} /> */}
          
 
            {/* Dashboard pages */}
            {/* <Route path="/dashboard" element={<Dashboard />} /> */}
            {/* <Route path="/order" element={<Order />} /> */}
            {/* <Route path="/tracker" element={<DemandStatusTracker />} /> */}
            {/* <Route path="/table" element={<ForecastTable />} /> */}
          {/* </Routes> */}

          <Routes>
              {/* Auth pages */}
              <Route path="/" element={<WelcomeWindow />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Protected (Dashboard pages) */}
              <Route path="/dashboard" element={<ProtectedRoute element={Dashboard} />} />
              <Route path="/order" element={<ProtectedRoute element={Order} />} />
              <Route path="/tracker" element={<ProtectedRoute element={DemandStatusTracker} />} />
              <Route path="/table" element={<ProtectedRoute element={ForecastTable} />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
 
function App() {
  return (
    <Router>
      <SessionProvider>
        <AppLayout />
      </SessionProvider>
    </Router>
  );
}
 
export default App;