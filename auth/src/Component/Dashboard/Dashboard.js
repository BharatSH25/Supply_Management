// import React, { useState, useEffect, useRef } from 'react';
// import './Dashboard.css';
// import logo from "./Logo.png";
// import { FiZap, FiHome, FiSend, FiBarChart2, FiSettings, FiLifeBuoy, FiBell, FiPlus, FiFileText } from 'react-icons/fi';
// import { BsMicFill, BsCameraFill, BsTrash2 } from 'react-icons/bs';
// import { FaUser } from 'react-icons/fa';
// import { BiPencil, BiSearch } from 'react-icons/bi';

// const Dashboard = () => {
//   const [message, setMessage] = useState('');
//   const [chatHistory, setChatHistory] = useState([]);
//   const [demandSpecial, setDemandSpecial] = useState(0);
//   const [demandCustomerRequest, setDemandCustomerRequest] = useState(0);
//   const [unapprovedIndent, setUnapprovedIndent] = useState(0);
//   const [gatePass, setGatePass] = useState(0);
  
//   const eventSources = useRef([]);
//   const fileInputRef = useRef(null); // Ref for the hidden file input

//   useEffect(() => {
//     // Initialize all SSE connections
//     const initializeSSE = () => {
//       // Demand Special
//       const es1 = new EventSource("http://192.168.1.110:5000/demand1");
//       es1.addEventListener("demand_special", function (event) {
//         const data = JSON.parse(event.data);
//         setDemandSpecial(data);
//       });
//       es1.onerror = function (error) {
//         console.error("Error occurred in SSE:", error);
//         es1.close();
//       };
//       eventSources.current.push(es1);

//       // Demand Customer Request
//       const es2 = new EventSource("http://192.168.1.110:5000/demand2");
//       es2.addEventListener("demand_customer_request", function (event) {
//         const data = JSON.parse(event.data);
//         setDemandCustomerRequest(data);
//       });
//       es2.onerror = function (error) {
//         console.error("Error occurred in SSE:", error);
//         es2.close();
//       };
//       eventSources.current.push(es2);

//       // Unapproved Indent
//       const es3 = new EventSource("http://192.168.1.110:5000/indent1");
//       es3.addEventListener("indent", function (event) {
//         const data = JSON.parse(event.data);
//         setUnapprovedIndent(data);
//       });
//       es3.onerror = function (error) {
//         console.error("Error occurred in SSE:", error);
//         es3.close();
//       };
//       eventSources.current.push(es3);

//       // Gate Pass
//       const es4 = new EventSource("http://192.168.1.110:5000/gate_in_response");
//       es4.addEventListener("gate_pass", function (event) {
//         const data = JSON.parse(event.data);
//         setGatePass(data);
//       });
//       es4.onerror = function (error) {
//         console.error("Error occurred in SSE:", error);
//         es4.close();
//       };
//       eventSources.current.push(es4);
//     };

//     initializeSSE();

//     // Cleanup function to close all SSE connections
//     return () => {
//       eventSources.current.forEach(es => {
//         if (es) es.close();
//       });
//     };
//   }, []);

//   const handleInputChange = (e) => {
//     setMessage(e.target.value);
//   };

//   const sendMessage = () => {
//     if (message.trim()) {
//       const newMessage = { id: Date.now(), text: message, sender: 'user' };
//       setChatHistory(prev => [...prev, newMessage]);
      
//       // Add "Please wait..." message
//       const waitingMessage = { id: Date.now() + 1, text: "Please wait...", sender: 'system' };
//       setChatHistory(prev => [...prev, waitingMessage]);
//       setMessage('');

//       const url = "http://192.168.1.110:5000/chat";
//       const payload = {
//         param: message,
//       };

//       fetch(url, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       })
//         .then((response) => {
//           if (!response.ok) {
//             throw new Error(`HTTP error! Status: ${response.status}`);
//           }
//           return response.json();
//         })
//         .then((data) => {
//           // Remove "Please wait..." message
//           setChatHistory(prev => prev.filter(msg => msg.sender !== 'system'));
          
//           if (typeof data.data === 'string') {
//             const errorMessage = { 
//               id: Date.now(), 
//               text: "Please correct your query!", 
//               sender: 'error' 
//             };
//             setChatHistory(prev => [...prev, errorMessage]);
//             return;
//           }

      
//           if (data.status === "success" && data.data && data.data.length > 0) {
//             const responseData = data.data[0];
            
//             const botMessage = { 
//               id: Date.now(), 
//               data: responseData, // Store the data for rendering
//               text: "Query Results:", 
//               sender: 'bot',
//               isTable: true // Flag to indicate this is a table
//             };
//             setChatHistory(prev => [...prev, botMessage]);
//           } else {
//             const botMessage = { 
//               id: Date.now(), 
//               text: "No data found for your query.", 
//               sender: 'bot' 
//             };
//             setChatHistory(prev => [...prev, botMessage]);
//           }
//         })
//         .catch((error) => {
//           console.error("Error occurred:", error);
//           // Remove "Please wait..." message on error
//           setChatHistory(prev => prev.filter(msg => msg.sender !== 'system'));
          
//           const errorMessage = { 
//             id: Date.now(), 
//             text: "An error occurred while processing your request.", 
//             sender: 'error' 
//           };
//           setChatHistory(prev => [...prev, errorMessage]);
//         });
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === 'Enter') {
//       sendMessage();
//     }
//   };

//   const handleImageUploadClick = () => {
//     fileInputRef.current.click(); // Programmatically click the hidden file input
//   };

//   const handleFileChange = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       console.log("Selected file:", file);
//       // Here you would typically upload the file or process it.
//       // For now, let's just add a message to the chat history.
//       const imageUploadMessage = { 
//         id: Date.now(), 
//         text: `Image uploaded: ${file.name}`, 
//         sender: 'user' 
//       };
//       setChatHistory(prev => [...prev, imageUploadMessage]);
//     }
//   };

//   return (
//     <div className="dashboard-container">
//       {/* Top Navigation Bar */}
//       <header className="top-nav">
//         <div className="logo">
//           <img src={logo} alt="Tardid Technologies Logo" className="logo-icon" />
//           <span>Tardid Technologies</span>
//         </div>
//         <div className="user-profile">
//           <div className="notification-bell">
//             <FiBell className="bell-icon" />
//             <span className="notification-count">3</span>
//           </div>
//           <div className="user-avatar">
//             <FaUser/>
//           </div>
//         </div>
//       </header>

//       {/* Main Content Area */}
//       <div className="main-content">
//         {/* Left Sidebar */}
//         {/* <aside className="sidebar">
//           <ul>
//             <li>
//               <a href="#home">
//                 <FiHome className="icon" />
//                 <span className="menu-text">Home</span>
//               </a>
//             </li>
//             <li>
//               <a href="#discover">
//                 <FiSend className="icon" />
//                 <span className="menu-text">Discover</span>
//               </a>
//             </li>
//             <li>
//               <a href="#analytics">
//                 <FiBarChart2 className="icon" />
//                 <span className="menu-text">Analytics</span>
//               </a>
//             </li>
//             <li>
//               <a href="#system">
//                 <FiSettings className="icon" />
//                 <span className="menu-text">System</span>
//               </a>
//             </li>
//             <li>
//               <a href="#support">
//                 <FiLifeBuoy className="icon" />
//                 <span className="menu-text">Support</span>
//               </a>
//             </li>
//           </ul>
      
//         </aside> */}

//         {/* Main Dashboard Area */}
//         <div className="dashboard-main">
//           {/* Dashboard Widgets/Cards */}
//           <section className="dashboard-widgets">
//             <div className="widget blue">
//               <h3>{demandSpecial}</h3>
//               <p>Demand - S</p>
//               <span className="more-info">More info &rarr;</span>
//             </div>
//             <div className="widget green">
//               <h3>{demandCustomerRequest}</h3>
//               <p>Demand - C R</p>
//               <span className="more-info">More info &rarr;</span>
//             </div>
//             <div className="widget orange">
//               <h3>{unapprovedIndent}</h3>
//               <p>Unapproved Indent</p>
//               <span className="more-info">More info &rarr;</span>
//             </div>
//             <div className="widget red">
//               <h3>{gatePass}</h3>
//               <p>Gate Pass</p>
//               <span className="more-info">More info &rarr;</span>
//             </div>
//           </section>

//           {/* Perplexity Section */}
//           <section className="perplexity-section">
//             <div className='perplexity-section2'> 
//               <h2>STAR Ai</h2>
//               <h3 style={{textAlign:"center",fontSize:"18px",margin:"0",padding:"0",marginBottom:"15px"}}>Redefing the Future of Inventory Intelligence</h3>
              
//               {/* Chat History Display */}
//               {chatHistory.length > 0 ? (
//                 <div className="chat-history">
//                   {chatHistory.map((msg) => (
//                     <div key={msg.id} className={`chat-message ${msg.sender}`}>
//                       {msg.sender === 'bot' ? (
//                         <pre>{msg.text}</pre>
//                       ) : (
//                         msg.text
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               ): (<div className='empty-chat-history'/>)}

//               <div className="search-box">
//                 {/* Hidden file input */}
//                 <input
//                   type="file"
//                   accept="image/*"
//                   ref={fileInputRef}
//                   style={{ display: 'none' }}
//                   onChange={handleFileChange}
//                 />
//                 <button className="icon-button" onClick={handleImageUploadClick}>
//                   <FiPlus /> {/* Image upload icon */}
//                 </button>
//                 <input
//                   type="text"
//                   placeholder="Ask anything..."
//                   value={message}
//                   onChange={handleInputChange}
//                   onKeyPress={handleKeyPress}
//                 />
//                 <div className="search-icons">
//                   <button className="icon-button"><BsMicFill /></button>
//                   <button className="icon-button"><BsCameraFill /></button>
//                   <button className="search-button" onClick={sendMessage}><FiSend /></button>
//                 </div>
//               </div>
            
// {chatHistory.length <= 0 && (
//   <div className="suggestions grid grid-cols-2 gap-4 mt-6 max-w-xl mx-auto">
//     <div className="suggestion-card flex items-center justify-center gap-2 p-3 rounded-xl shadow-md bg-neutral-900 text-white hover:bg-neutral-800 cursor-pointer">
//       <FiPlus size={16} /> Add Information
//     </div>
//     <div className="suggestion-card flex items-center justify-center gap-2 p-3 rounded-xl shadow-md bg-neutral-900 text-white hover:bg-neutral-800 cursor-pointer">
//       <BiPencil size={16} /> Update Information
//     </div>
//     <div className="suggestion-card flex items-center justify-center gap-2 p-3 rounded-xl shadow-md bg-neutral-900 text-white hover:bg-neutral-800 cursor-pointer">
//       <BiSearch size={16} /> Retrieve Information
//     </div>
//     <div className="suggestion-card flex items-center justify-center gap-2 p-3 rounded-xl shadow-md bg-neutral-900 text-white hover:bg-neutral-800 cursor-pointer">
//       <BsTrash2 size={16} /> Delete Information
//     </div>
//     <div className="suggestion-card flex items-center justify-center gap-2 p-3 rounded-xl shadow-md bg-neutral-900 text-white hover:bg-neutral-800 cursor-pointer col-span-2">
//       <FiFileText size={16} /> Generate Report
//     </div>
//   </div>
// )}

//             </div>
//           </section>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;















// import React, { useState, useEffect, useRef } from 'react';
// import './Dashboard.css';
// import logo from "./Logo.png";
// import { FiZap, FiHome, FiSend, FiBarChart2, FiSettings, FiLifeBuoy, FiBell, FiPlus, FiFileText } from 'react-icons/fi';
// import { BsMicFill, BsCameraFill, BsTrash2 } from 'react-icons/bs';
// import { FaRobot, FaUser } from 'react-icons/fa';
// import { BiPencil, BiSearch } from 'react-icons/bi';
// import { Link } from 'react-router-dom';
// // import Sidebar from './Sidebar';
// // import TopNav from './Nav';
// import Chatbot from './chat';

// const Dashboard = () => {
//   const [message, setMessage] = useState('');
//   const [chatHistory, setChatHistory] = useState([]);
//   const [demandSpecial, setDemandSpecial] = useState(0);
//   const [demandCustomerRequest, setDemandCustomerRequest] = useState(0);
//   const [unapprovedIndent, setUnapprovedIndent] = useState(0);
//   const [gatePass, setGatePass] = useState(0);
  
//   const eventSources = useRef([]);
//   const fileInputRef = useRef(null);

//   useEffect(() => {
//     setDemandSpecial(15); 
//     setDemandCustomerRequest(25);
//     setUnapprovedIndent(2);
//     setGatePass(8);

//     return () => {
//       eventSources.current.forEach(es => {
//         if (es) es.close();
//       });
//     };
//   }, []);

//   const handleInputChange = (e) => {
//     setMessage(e.target.value);
//   };

//   const sendMessage = () => {
//     if (message.trim()) {
//       const newMessage = { id: Date.now(), text: message, sender: 'user' };
//       setChatHistory(prev => [...prev, newMessage]);
      
//       const waitingMessage = { id: Date.now() + 1, text: "Please wait...", sender: 'system' };
//       setChatHistory(prev => [...prev, waitingMessage]);
//       setMessage('');

//       let botResponseData = null;
//       let isTable = true;

//       if (message.toLowerCase().includes("all the unapproved indent")) {
//         botResponseData = [
//           { "Unapproved_Indent": 2 }
//         ];
//       } else if (message.toLowerCase().includes("highest price issued for item")) {
//         botResponseData = [
//           { "ItemCode": "N8120-000002", "DemandNo": "13R0003", "PriceRs": 14175.8, "CustomerCode": 1004, "DateRaised": "01/07/2013 00:00:00", "DateTimeRegistered": "01/07/2013 00:00:00" }
//         ];
//       } else if (message.toLowerCase().includes("details of items that have been released from stock and then issued")) {
//         botResponseData = [
//           { "ItemCode": "N0443-9422210", "DemandNo": "04R0001", "CustomerCode": 1001, "IssueDateTime": "2004-06-11 13:53:00", "Qty": 1000, "PriceRs": 3030.0, "IssuedBy": "c139660" },
//           { "ItemCode": "N0443-9422210", "DemandNo": "04R0002", "CustomerCode": 1001, "IssueDateTime": "2004-06-11 14:01:00", "Qty": 150, "PriceRs": 3030.0, "IssuedBy": "c139660" },
//           { "ItemCode": "N8120-000053", "DemandNo": "04R0003", "CustomerCode": 1001, "IssueDateTime": "2004-06-11 14:49:00", "Qty": 1100, "PriceRs": 3030.0, "IssuedBy": "c139660" },
//           { "ItemCode": "N8120-000002", "DemandNo": "04R0005", "CustomerCode": 1001, "IssueDateTime": "2004-06-11 14:31:00", "Qty": 50, "PriceRs": 3060.0, "IssuedBy": "c139660" },
//           { "ItemCode": "N8120-000053", "DemandNo": "04R0006", "CustomerCode": 1001, "IssueDateTime": "2004-06-11 14:52:00", "Qty": 250, "PriceRs": 3030.0, "IssuedBy": "c139660" },
//           { "ItemCode": "N0443-R100008", "DemandNo": "04R0007", "CustomerCode": 1001, "IssueDateTime": "2004-06-22 10:21:00", "Qty": 1250, "PriceRs": 220.0, "IssuedBy": "c139660" },
//           { "ItemCode": "N0443-9422210", "DemandNo": "04R0008", "CustomerCode": 1001, "IssueDateTime": "2004-10-06 11:54:00", "Qty": 1000, "PriceRs": 3030.0, "IssuedBy": "c440943" },
//           { "ItemCode": "N0443-0009026", "DemandNo": "05R0001", "CustomerCode": 1001, "IssueDateTime": "2005-08-10 09:56:00", "Qty": 1500, "PriceRs": 2369.0, "IssuedBy": "c440943" },
//           { "ItemCode": "N8120-000002", "DemandNo": "05R0001", "CustomerCode": 1001, "IssueDateTime": "2005-04-26 14:19:00", "Qty": 100, "PriceRs": 3090.0, "IssuedBy": "c440943" }
//         ];
//       } else if (message.toLowerCase().includes("unique items that has been demanded by the customer 1001") && message.toLowerCase().includes("station k")) {
//         botResponseData = [
//           { "ItemCode": "N0443-9422210" },
//           { "ItemCode": "N8120-000053" },
//           { "ItemCode": "N8120-000002" },
//           { "ItemCode": "N0443-R100008" },
//           { "ItemCode": "N8120-000007" }
//         ];
//       } else {
//         isTable = false;
//         botResponseData = "I'm sorry, I don't have a pre-defined answer for that query. Please try one of the specific questions provided.";
//       }

//       setTimeout(() => {
//         setChatHistory(prev => prev.filter(msg => msg.sender !== 'system'));
        
//         if (botResponseData && (Array.isArray(botResponseData) && botResponseData.length > 0 || typeof botResponseData === 'string')) {
//           const botMessage = { 
//             id: Date.now(), 
//             data: isTable ? botResponseData : null,
//             sender: 'bot',
//             isTable: isTable
//           };
//           setChatHistory(prev => [...prev, botMessage]);
//         } else {
//           const botMessage = { 
//             id: Date.now(), 
//             text: "No data found for your query.", 
//             sender: 'bot' 
//           };
//           setChatHistory(prev => [...prev, botMessage]);
//         }
//       }, 1000);
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === 'Enter') {
//       sendMessage();
//     }
//   };

//   const handleImageUploadClick = () => {
//     fileInputRef.current.click();
//   };

//   const handleFileChange = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       // User message
//       const imageUploadMessage = {
//         id: Date.now(),
//         text: `Image uploaded: ${file.name}`,
//         sender: "user",
//       };
      
//       // Add waiting message
//       const waitingMessage = {
//         id: Date.now() + 1,
//         text: "Processing image...",
//         sender: "system"
//       };
      
//       setChatHistory(prev => [...prev, imageUploadMessage, waitingMessage]);

//       // Simulate image processing and return the table data
//       setTimeout(() => {
//         // Remove waiting message
//         setChatHistory(prev => prev.filter(msg => msg.sender !== 'system'));
        
//         // Table data for image upload response
//         const imageResponseData = [
//           { 
//             "IndentNo": "00BBC0011", 
//             "VendorCode": "K9035B", 
//             "OrderDate": "10/10/2000 00:00:00", 
//             "OrderLineNo": 1, 
//             "ItemCode": "N0584-9964686", 
//             "ConsigneeCode": "CWH(MB)", 
//             "OrderLineDRB": "31/08/2001 00:00:00", 
//             "Specs": "IS:2592:1980", 
//             "Qty": 2027, 
//             "UnitCostCC": 6.42, 
//             "MIQPQty": 1, 
//             "PackType": "B6", 
//             "StationCode": "B" 
//           },
//           { 
//             "IndentNo": "00BBC0011", 
//             "VendorCode": "K9035B", 
//             "OrderDate": "10/10/2000 00:00:00", 
//             "OrderLineNo": 2, 
//             "ItemCode": "N0584-9965343", 
//             "ConsigneeCode": "CWH(MB)", 
//             "OrderLineDRB": "31/08/2001 00:00:00", 
//             "Specs": "IS:2592:1980", 
//             "Qty": 4073, 
//             "UnitCostCC": 5.93, 
//             "MIQPQty": 1, 
//             "PackType": "B6", 
//             "StationCode": "B" 
//           },
//           { 
//             "IndentNo": "00BBC0011", 
//             "VendorCode": "K9035B", 
//             "OrderDate": "10/10/2000 00:00:00", 
//             "OrderLineNo": 3, 
//             "ItemCode": "N6240-000542", 
//             "ConsigneeCode": "CWH(MB)", 
//             "OrderLineDRB": "31/08/2001 00:00:00", 
//             "Specs": "IS:2592:1980", 
//             "Qty": 57050, 
//             "UnitCostCC": 5.68, 
//             "MIQPQty": 1, 
//             "PackType": "B6", 
//             "StationCode": "B" 
//           },
//           { 
//             "IndentNo": "00BBC0011", 
//             "VendorCode": "K9035B", 
//             "OrderDate": "10/10/2000 00:00:00", 
//             "OrderLineNo": 4, 
//             "ItemCode": "N6240-000551", 
//             "ConsigneeCode": "CWH(MB)", 
//             "OrderLineDRB": "31/08/2001 00:00:00", 
//             "Specs": "IS:2592:1980", 
//             "Qty": 62713, 
//             "UnitCostCC": 6.17, 
//             "MIQPQty": 1, 
//             "PackType": "B6", 
//             "StationCode": "B" 
//           }
//         ];

//         const botResponse = {
//           id: Date.now() + 2,
//           data: imageResponseData,
//           sender: "bot",
//           isTable: true
//         };

//         setChatHistory(prev => [...prev, botResponse]);
//       }, 2000);
//     }
//   };

//   const renderTable = (data) => {
//     if (!data || data.length === 0) {
//       return <p>No data to display.</p>;
//     }

//     const headers = Object.keys(data[0]);

//     return (
//       <div className="table-container">
//         <table className="chat-table">
//           <thead>
//             <tr>
//               {headers.map(header => (
//                 <th key={header}>{header}</th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {data.map((row, rowIndex) => (
//               <tr key={rowIndex}>
//                 {headers.map((header, colIndex) => (
//                   <td key={colIndex}>{row[header]}</td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     );
//   };

//   return (
//     <div className="dashboard-container">
//       {/* Top Navigation Bar */}
//     {/* <TopNav/> */}
//       {/* Main Content Area */}
//       <div className="main-content">
//            {/* <aside className="sidebar">
//       <ul>
//         <li>
//           <Link to="/">
//             <FiHome className="icon" />
//             <span className="menu-text">Home</span>
//           </Link>
//         </li>
//         <li>
//           <Link to="/order">
//             <FiSend className="icon" />
//             <span className="menu-text">Order</span>
//           </Link>
//         </li>
//         <li>
//           <Link to="/analytics">
//             <FiBarChart2 className="icon" />
//             <span className="menu-text">Analytics</span>
//           </Link>
//         </li>
//         <li>
//           <Link to="/system">
//             <FiSettings className="icon" />
//             <span className="menu-text">System</span>
//           </Link>
//         </li>
//         <li>
//           <Link to="/support">
//             <FiLifeBuoy className="icon" />
//             <span className="menu-text">Support</span>
//           </Link>
//         </li>
//       </ul>
//     </aside> */}
//     {/* <Sidebar/> */}
//         {/* Main Dashboard Area */}
//         <div className="dashboard-main">
//           {/* Dashboard Widgets/Cards */}
//           <section className="dashboard-widgets">
//             <div className="widget blue">
//               <h3>{demandSpecial}</h3>
//               <p>Demand - S</p>
//               <span className="more-info">More info &rarr;</span>
//             </div>
//             <div className="widget green">
//               <h3>{demandCustomerRequest}</h3>
//               <p>Demand - C R</p>
//               <span className="more-info">More info &rarr;</span>
//             </div>
//             <div className="widget orange">
//               <h3>{unapprovedIndent}</h3>
//               <p>Unapproved Indent</p>
//               <span className="more-info">More info &rarr;</span>
//             </div>
//             <div className="widget red">
//               <h3>{gatePass}</h3>
//               <p>Gate Pass</p>
//               <span className="more-info">More info &rarr;</span>
//             </div>
//           </section>

//           {/* Perplexity Section */}
//        <Chatbot/>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
import React, { useState, useEffect, useRef } from 'react';
import './dashboard2.css';
import logo from "../Images/Logo.png";
import { FiHome, FiSend, FiBarChart2, FiSettings, FiLifeBuoy } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Chatbot from '../Chatbot/chat';


const Dashboard = () => {
  const [demandSpecial, setDemandSpecial] = useState(0);
  const [demandCustomerRequest, setDemandCustomerRequest] = useState(0);
  const [unapprovedIndent, setUnapprovedIndent] = useState(0);
  const [gatePass, setGatePass] = useState(0);
  const [isChatbotActive, setIsChatbotActive] = useState(false);
  const [hasChatbotBeenUsed, setHasChatbotBeenUsed] = useState(false);

  const eventSources = useRef([]);

  useEffect(() => {
    setDemandSpecial(15);
    setDemandCustomerRequest(25);
    setUnapprovedIndent(2);
    setGatePass(8);

    return () => {
      eventSources.current.forEach(es => {
        if (es) es.close();
      });
    };
  }, []);

  // Function to handle chatbot activation
  const handleChatbotActivation = (active) => {
    setIsChatbotActive(active);
    // If chatbot was active at any point, mark it as used
    if (active) {
      setHasChatbotBeenUsed(true);
    }
  };

  return (
    <div className="dashboard-container">
      {/* Main Content Area */}
      <div className="main-content">
        {/* Main Dashboard Area */}
        <div className="dashboard-main">
          {/* Dashboard Widgets/Cards - Conditionally rendered */}
          {/* Hide widgets if chatbot is active OR has been used */}
          {!isChatbotActive && !hasChatbotBeenUsed && (
            <section className="dashboard-widgets">
              <div className="widget blue">
                <h3>{demandSpecial}</h3>
                <p>Demand - S</p>
                <span className="more-info">More info &rarr;</span>
              </div>
              <div className="widget green">
                <h3>{demandCustomerRequest}</h3>
                <p>Demand - C R</p>
                <span className="more-info">More info &rarr;</span>
              </div>
              <div className="widget orange">
                <h3>{unapprovedIndent}</h3>
                <p>Unapproved Indent</p>
                <span className="more-info">More info &rarr;</span>
              </div>
              <div className="widget red">
                <h3>{gatePass}</h3>
                <p>Gate Pass</p>
                <span className="more-info">More info &rarr;</span>
              </div>
            </section>
          )}

          {/* Chatbot Section */}

          
        {/* <Chatbot style = {{height: hasChatbotBeenUsed ? "180%":"100%"}} onActivationChange={handleChatbotActivation} />1 */}
        {/* <div> */}
          <Chatbot   style={{ height: hasChatbotBeenUsed ? "1000px" : "0" }} onActivationChange={handleChatbotActivation} />
        {/* </div> */}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;