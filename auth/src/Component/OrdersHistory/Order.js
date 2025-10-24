import React, { useState } from 'react';
import './order.css';
// import Sidebar from './Sidebar';
// import TopNav from './Nav';
 
const Order = () => {
  const [activeNav, setActiveNav] = useState('Order Insights');
  
  const navItems = [
    { id: 1, name: 'Home', icon: '🏠' },
    { id: 2, name: 'Order Insights', icon: '📊' },
    { id: 3, name: 'Analysis', icon: '📈', hasArrow: true },
    { id: 4, name: 'Inventory Tables', icon: '📋', hasArrow: true },
    { id: 5, name: 'Track Orders', icon: '📦', hasArrow: true }
  ];
 
  const statsData = [
    // First row
    { label: 'Total Stock - Distinct', value: 20, border: 'blue' },
    { label: 'Total Issued Items', value: 98, border: 'green' },
    { label: 'Pending Deliveries', value: 73, border: 'orange' },
    { label: 'Completed Deliveries', value: 27, border: 'gray' },
    
    // Second row
    { label: 'Total Demand - F', value: 90, border: 'blue' },
    { label: 'Total Demand Partial Closed', value: 98, border: 'green' },
    { label: 'Unapproved Orders', value: 1, border: 'orange' },
    { label: 'Total Indent - Approved', value: 1, border: 'gray' },
    
    // Third row
    { label: 'Total Demand NAC', value: 0, border: 'blue' },
    { label: 'New Demand', value: 0, border: 'green' },
    { label: 'Pending Stock', value: 8, border: 'orange' },
    { label: 'Unapproved - Gate Pass', value: 2, border: 'gray' }
  ];
 
  return (
    <div className="dashboard-container">
      {/* Header */}
      {/* <TopNav/> */}
 
      <div className="main-content">
        {/* Sidebar */}
        {/* <Sidebar/> */}
 
        {/* Dashboard Content */}
        <main className="dashboard-content">
          <div className="stats-grid">
            {statsData.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className={`stat-border ${stat.border}-border`}></div>
                <div className="stat-content">
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-value">{stat.value}</div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
 
      
 
      {/* Settings Button */}
      <div className="settings-btn">⚙️</div>
    </div>
  );
};
 
export default Order;