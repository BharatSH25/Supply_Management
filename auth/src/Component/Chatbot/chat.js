// import React, { useState, useEffect, useRef } from 'react';
// import './chatbot.css';
// import { FiSend, FiPlus } from 'react-icons/fi';
// import { BsMicFill } from 'react-icons/bs';
// import { FaRobot, FaUser } from 'react-icons/fa';
// import { BiPencil, BiSearch } from 'react-icons/bi';
// import { FiFileText, FiBarChart2, FiSettings } from 'react-icons/fi';

// const Chatbot = () => {
//   const [message, setMessage] = useState('');
//   const [chatHistory, setChatHistory] = useState([]);
//   const [isTyping, setIsTyping] = useState(false);
//   const [selectedImage, setSelectedImage] = useState(null);

//   // const chatEndRef = useRef(null);
//   const fileInputRef = useRef(null);
//   const inputRef = useRef(null);

//   const scrollContainerRef = useRef(null);
//   useEffect(() => {
//     // Scroll to the bottom of the scrollable container
//     if (scrollContainerRef.current) {
//       scrollContainerRef.current.scrollTop =
//         scrollContainerRef.current.scrollHeight;
//     }
//   }, [chatHistory]);

//   // // Auto scroll to bottom of chat
//   // useEffect(() => {
//   //   chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   // }, [chatHistory, isTyping]);

//   const handleInputChange = (e) => {
//     setMessage(e.target.value);
//   };

//   const sendMessage = async () => {
//     if (!message.trim() && !selectedImage) return;

//     // Handle image upload
//     if (selectedImage) {
//       const imageUploadMessage = {
//         id: Date.now(),
//         text: `📷 Uploaded image: ${selectedImage.name}`,
//         sender: "user",
//         timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//       };

//       setChatHistory(prev => [...prev, imageUploadMessage]);
//       setSelectedImage(null);
//       setMessage('');
//       setIsTyping(true);

//       await new Promise(resolve => setTimeout(resolve, 2500));
//       setIsTyping(false);

//       const imageResponseData = [
//         {
//           "IndentNo": "00BBC0011",
//           "VendorCode": "K9035B",
//           "OrderDate": "10/10/2000 00:00:00",
//           "OrderLineNo": 1,
//           "ItemCode": "N0584-9964686",
//           "ConsigneeCode": "CWH(MB)",
//           "Qty": 2027,
//           "UnitCostCC": 6.42
//         },
//         {
//           "IndentNo": "00BBC0011",
//           "VendorCode": "K9035B",
//           "OrderDate": "10/10/2000 00:00:00",
//           "OrderLineNo": 2,
//           "ItemCode": "N0584-9965343",
//           "ConsigneeCode": "CWH(MB)",
//           "Qty": 4073,
//           "UnitCostCC": 5.93
//         }
//       ];

//       const botResponse = {
//         id: Date.now() + 2,
//         text: "I've analyzed your uploaded image and extracted the following data:",
//         data: imageResponseData,
//         sender: "bot",
//         isTable: true,
//         timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//       };

//       setChatHistory(prev => [...prev, botResponse]);
//       return;
//     }

//     // Handle regular text message
//     const newMessage = {
//       id: Date.now(),
//       text: message,
//       sender: 'user',
//       timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//     };

//     setChatHistory(prev => [...prev, newMessage]);
//     const currentMessage = message;
//     setMessage('');
//     setIsTyping(true);

//     // Simulate typing delay
//     await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));

//     setIsTyping(false);

//     let botResponseData = null;
//     let isTable = true;
//     let responseText = "";

//     if (currentMessage.toLowerCase().includes("all the unapproved indent")) {
//       botResponseData = [
//         { "Unapproved_Indent": 2 }
//       ];
//       responseText = "Here are the current unapproved indents:";
//     } else if (currentMessage.toLowerCase().includes("highest price issued for item")) {
//       botResponseData = [
//         { "ItemCode": "N8120-000002", "DemandNo": "13R0003", "PriceRs": 14175.8, "CustomerCode": 1004, "DateRaised": "01/07/2013 00:00:00", "DateTimeRegistered": "01/07/2013 00:00:00" }
//       ];
//       responseText = "I found the item with the highest price issued:";
//     } else if (currentMessage.toLowerCase().includes("details of items that have been released from stock and then issued")) {
//       botResponseData = [
//         { "ItemCode": "N0443-9422210", "DemandNo": "04R0001", "CustomerCode": 1001, "IssueDateTime": "2004-06-11 13:53:00", "Qty": 1000, "PriceRs": 3030.0, "IssuedBy": "c139660" },
//         { "ItemCode": "N0443-9422210", "DemandNo": "04R0002", "CustomerCode": 1001, "IssueDateTime": "2004-06-11 14:01:00", "Qty": 150, "PriceRs": 3030.0, "IssuedBy": "c139660" },
//         { "ItemCode": "N8120-000053", "DemandNo": "04R0003", "CustomerCode": 1001, "IssueDateTime": "2004-06-11 14:49:00", "Qty": 1100, "PriceRs": 3030.0, "IssuedBy": "c139660" }
//       ];
//       responseText = "Here are the items that have been released from stock and issued:";
//     } else if (currentMessage.toLowerCase().includes("unique items that has been demanded by the customer 1001")) {
//       botResponseData = [
//         { "ItemCode": "N0443-9422210" },
//         { "ItemCode": "N8120-000053" },
//         { "ItemCode": "N8120-000002" },
//         { "ItemCode": "N0443-R100008" },
//         { "ItemCode": "N8120-000007" }
//       ];
//       responseText = "These are the unique items demanded by customer 1001:";
//     } else {
//       isTable = false;
//       responseText = "I understand you're looking for information about inventory management. I can help you with queries about unapproved indents, item prices, stock releases, and customer demands. Could you please be more specific about what you'd like to know?";
//     }

//     const botMessage = {
//       id: Date.now() + 1,
//       text: responseText,
//       data: isTable ? botResponseData : null,
//       sender: 'bot',
//       isTable: isTable,
//       timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//     };

//     setChatHistory(prev => [...prev, botMessage]);
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       sendMessage();
//     }
//   };

//   const handleImageUploadClick = () => {
//     fileInputRef.current.click();
//   };

//   const handleFileChange = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       setSelectedImage(file);
//       setMessage(`📷 Image selected: ${file.name}`);
//       inputRef.current?.focus();
//       event.target.value = '';
//     }
//   };

//   const clearSelectedImage = () => {
//     setSelectedImage(null);
//     setMessage('');
//     inputRef.current?.focus();
//   };

//   const handleSuggestionClick = (suggestion) => {
//     setMessage(suggestion);
//     inputRef.current?.focus();
//   };

//   const renderTable = (data) => {
//     if (!data || data.length === 0) {
//       return <p className="no-data">No data to display.</p>;
//     }

//     const headers = Object.keys(data[0]);

//     return (
//       <div className="chat-table-container">
//         <table className="chat-data-table">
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

//   const TypingIndicator = () => (
//     <div className="typing-indicator">
//       <div className="typing-content">
//         <FaRobot className="bot-typing-icon" />
//         <div className="typing-dots">
//           <div className="typing-dot dot-1"></div>
//           <div className="typing-dot dot-2"></div>
//           <div className="typing-dot dot-3"></div>
//         </div>
//         <span className="typing-text">AI is typing...</span>
//       </div>
//     </div>
//   );

//   return (
//     <div className="chatbot-container">
//       <div className="chat-interface">
//         {/* Chat Header */}
//         <div className="chat-header">
//           <div className="chat-header-content">
//             {/* <div className="assistant-avatar">
//               <FaRobot />
//             </div> */}
//             <div  style={{marginLeft:"530px"}}className="assistant-info">
//               <h3  style={{fontSize:"28px"}}  className="assistant-name">STAR Ai</h3>
//               <p className="assistant-status">
//                 <div className="status-dot"></div>
//                 Online
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Chat Messages */}
//         <div className="chat-messages" ref={scrollContainerRef}>
//           {chatHistory.length === 0 ? (
//             <div className="empty-chat">
//               <div className="welcome-avatar">
//                 <FaRobot />
//               </div>

//               <h3 className="welcome-title">Redefining the Future of Inventory Intelligence</h3>
//               <p className="welcome-subtitle">How can I help you with your inventory management today?</p>

//               <div className="quick-actions">
//                 <button
//                   className="quick-action-btn"
//                   onClick={() => handleSuggestionClick('Show me inventory status')}
//                 >
//                   <BiSearch className="quick-action-icon" />
//                   <span>Check Inventory</span>
//                 </button>
//                 <button
//                   className="quick-action-btn"
//                   onClick={() => handleSuggestionClick('Generate inventory report')}
//                 >
//                   <FiFileText className="quick-action-icon" />
//                   <span>Generate Report</span>
//                 </button>
//                 <button
//                   className="quick-action-btn"
//                   onClick={() => handleSuggestionClick('Show analytics dashboard')}
//                 >
//                   <FiBarChart2 className="quick-action-icon" />
//                   <span>View Analytics</span>
//                 </button>
//                 <button
//                   className="quick-action-btn"
//                   onClick={() => handleSuggestionClick('Check system status')}
//                 >
//                   <FiSettings className="quick-action-icon" />
//                   <span>System Status</span>
//                 </button>
//               </div>
//             </div>
//           ) : (
//             <>
//               {chatHistory.map((msg) => (
//                 <div key={msg.id} className={`message-wrapper ${msg.sender === 'user' ? 'user-message' : 'bot-message'}`}>
//                   <div className="message-container">
//                     <div className="message-avatar">
//                       {msg.sender === 'user' ? <FaUser /> : <FaRobot />}
//                     </div>
//                     <div className="message-bubble">
//                       <p className="message-text">{msg.text}</p>
//                       {msg.isTable && msg.data && renderTable(msg.data)}
//                       <p className="message-timestamp">{msg.timestamp}</p>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//               {isTyping && (
//                 <div className="message-wrapper bot-message">
//                   <TypingIndicator />
//                 </div>
//               )}
//             </>
//           )
//         }
//         </div>

//         {/* Chat Input */}
//         <div className="chat-input-container">
//           <div className="chat-input-wrapper">
//             <input
//               type="file"
//               accept="image/*"
//               ref={fileInputRef}
//               style={{ display: 'none' }}
//               onChange={handleFileChange}
//             />
//             <button
//               onClick={handleImageUploadClick}
//               className="input-action-btn"
//             >
//               <FiPlus />
//             </button>
//             <div className="input-field-container">
//               <input
//                 ref={inputRef}
//                 type="text"
//                 value={message}
//                 onChange={handleInputChange}
//                 onKeyPress={handleKeyPress}
//                 placeholder="Type your message..."
//                 className="message-input"
//                 readOnly={selectedImage ? true : false}
//               />
//               {selectedImage && (
//                 <button
//                   onClick={clearSelectedImage}
//                   className="clear-image-btn"
//                   type="button"
//                 >
//                   ✕
//                 </button>
//               )}
//               <button
//                 onClick={sendMessage}
//                 disabled={(!message.trim() && !selectedImage) || isTyping}
//                 className="send-button"
//               >
//                 <FiSend />
//               </button>
//             </div>
//             <button className="input-action-btn">
//               <BsMicFill />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Chatbot;

import React, { useState, useEffect, useRef } from "react";
import "./chatbot.css";
import { FiSend, FiPlus, FiEdit, FiTrash2 } from "react-icons/fi";
import { BsMicFill } from "react-icons/bs";
import { FaRobot, FaUser } from "react-icons/fa";
import { BiPencil, BiPlusCircle, BiSearch } from "react-icons/bi";
import { FiFileText, FiBarChart2, FiSettings } from "react-icons/fi";
import starui from "../Images/STAR AI.png";
const Chatbot = ({ onActivationChange }) => {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const fileInputRef = useRef(null);
  const inputRef = useRef(null);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop =
        scrollContainerRef.current.scrollHeight;
    }
  }, [isTyping, chatHistory]);

  useEffect(() => {
    // Check if there's any message content or selected image
    const isActive = message.trim().length > 0 || selectedImage !== null;
    onActivationChange(isActive);
  }, [message, selectedImage, onActivationChange]);

  let inputActive;
  const handleInputChange = (e) => {
    setMessage(e.target.value);
  };

  const handleInputFocus = () => {
    onActivationChange(true);
  };

  const handleInputBlur = () => {
    // Only deactivate if there's no content
    if (!message.trim() && !selectedImage) {
      onActivationChange(false);
    }
  };
  const sendMessage = async () => {
    if (!message.trim() && !selectedImage) return;

    // Handle image upload
    if (selectedImage) {
      const imageUploadMessage = {
        id: Date.now(),
        text: `📷 Uploaded image: ${selectedImage.name}`,
        sender: "user",
        imageUrl: imagePreview, // Add the image preview URL
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setChatHistory((prev) => [...prev, imageUploadMessage]);
      setSelectedImage(null);
      setImagePreview(null);
      setMessage("");
      setIsTyping(true);

      await new Promise((resolve) => setTimeout(resolve, 2500));
      setIsTyping(false);

      const imageResponseData = [
        {
          IndentNo: "00BBC0011",
          VendorCode: "K9035B",
          OrderDate: "10/10/2000 00:00:00",
          OrderLineNo: 1,
          ItemCode: "N0584-9964686",
          ConsigneeCode: "CWH(MB)",
          OrderLineDRB: "31/08/2001 00:00:00",
          Specs: "IS:2592:1980",
          Qty: 2027,
          UnitCostCC: 6.42,
          MIQPQty: 1,
          PackType: "B6",
          StationCode: "B",
        },
        {
          IndentNo: "00BBC0011",
          VendorCode: "K9035B",
          OrderDate: "10/10/2000 00:00:00",
          OrderLineNo: 2,
          ItemCode: "N0584-9965343",
          ConsigneeCode: "CWH(MB)",
          OrderLineDRB: "31/08/2001 00:00:00",
          Specs: "IS:2592:1980",
          Qty: 4073,
          UnitCostCC: 5.93,
          MIQPQty: 1,
          PackType: "B6",
          StationCode: "B",
        },
        {
          IndentNo: "00BBC0011",
          VendorCode: "K9035B",
          OrderDate: "10/10/2000 00:00:00",
          OrderLineNo: 3,
          ItemCode: "N6240-000542",
          ConsigneeCode: "CWH(MB)",
          OrderLineDRB: "31/08/2001 00:00:00",
          Specs: "IS:2592:1980",
          Qty: 57050,
          UnitCostCC: 5.68,
          MIQPQty: 1,
          PackType: "B6",
          StationCode: "B",
        },
        {
          IndentNo: "00BBC0011",
          VendorCode: "K9035B",
          OrderDate: "10/10/2000 00:00:00",
          OrderLineNo: 4,
          ItemCode: "N6240-000551",
          ConsigneeCode: "CWH(MB)",
          OrderLineDRB: "31/08/2001 00:00:00",
          Specs: "IS:2592:1980",
          Qty: 62713,
          UnitCostCC: 6.17,
          MIQPQty: 1,
          PackType: "B6",
          StationCode: "B",
        },
      ];

      const botResponse = {
        id: Date.now() + 2,
        text: "I've analyzed your uploaded image and extracted the following data:",
        data: imageResponseData,
        sender: "bot",
        isTable: true,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setChatHistory((prev) => [...prev, botResponse]);
      return;
    }

    // Handle regular text message
    const newMessage = {
      id: Date.now(),
      text: message,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setChatHistory((prev) => [...prev, newMessage]);
    const currentMessage = message;
    setMessage("");
    setIsTyping(true);

    // Simulate typing delay
    await new Promise((resolve) =>
      setTimeout(resolve, 1500 + Math.random() * 1000)
    );

    setIsTyping(false);

    let botResponseData = null;
    let isTable = true;
    let responseText = "";

    if (currentMessage.toLowerCase().includes("all the unapproved indent")) {
      botResponseData = [{ Unapproved_Indent: 2 }];
      responseText = "Here are the current unapproved indents:";
    } else if (
      currentMessage.toLowerCase().includes("highest price issued for item")
    ) {
      botResponseData = [
        {
          ItemCode: "N8120-000002",
          DemandNo: "13R0003",
          PriceRs: 14175.8,
          CustomerCode: "1004",
          DateRaised: "01/07/2013 00:00:00",
          DateTimeRegistered: "01/07/2013 00:00:00",
        },
      ];
      responseText = "I found the highest price issued for an item:";
    } else if (
      currentMessage
        .toLowerCase()
        .includes(
          "details of items that have been released from stock and then issued"
        )
    ) {
      botResponseData = [
        {
          ItemCode: "N0443-9422210",
          DemandNo: "04R0001",
          CustomerCode: "1001",
          IssueDateTime: "2004-06-11 13:53:00",
          Qty: 1000,
          PriceRs: 3030.0,
          IssuedBy: "c139660",
        },
        {
          ItemCode: "N0443-9422210",
          DemandNo: "04R0002",
          CustomerCode: "1001",
          IssueDateTime: "2004-06-11 14:01:00",
          Qty: 150,
          PriceRs: 3030.0,
          IssuedBy: "c139660",
        },
        {
          ItemCode: "N8120-000053",
          DemandNo: "04R0003",
          CustomerCode: "1001",
          IssueDateTime: "2004-06-11 14:49:00",
          Qty: 1100,
          PriceRs: 3030.0,
          IssuedBy: "c139660",
        },
        {
          ItemCode: "N8120-000002",
          DemandNo: "04R0005",
          CustomerCode: "1001",
          IssueDateTime: "2004-06-11 14:31:00",
          Qty: 50,
          PriceRs: 3060.0,
          IssuedBy: "c139660",
        },
        {
          ItemCode: "N8120-000053",
          DemandNo: "04R0006",
          CustomerCode: "1001",
          IssueDateTime: "2004-06-11 14:52:00",
          Qty: 250,
          PriceRs: 3030.0,
          IssuedBy: "c139660",
        },
        {
          ItemCode: "N0443-R100008",
          DemandNo: "04R0007",
          CustomerCode: "1001",
          IssueDateTime: "2004-06-22 10:21:00",
          Qty: 1250,
          PriceRs: 220.0,
          IssuedBy: "c139660",
        },
        {
          ItemCode: "N0443-9422210",
          DemandNo: "04R0008",
          CustomerCode: "1001",
          IssueDateTime: "2004-10-06 11:54:00",
          Qty: 1000,
          PriceRs: 3030.0,
          IssuedBy: "c440943",
        },
        {
          ItemCode: "N0443-0009026",
          DemandNo: "05R0001",
          CustomerCode: "1001",
          IssueDateTime: "2005-08-10 09:56:00",
          Qty: 1500,
          PriceRs: 2369.0,
          IssuedBy: "c440943",
        },
        {
          ItemCode: "N8120-000002",
          DemandNo: "05R0001",
          CustomerCode: "1001",
          IssueDateTime: "2005-04-26 14:19:00",
          Qty: 100,
          PriceRs: 3090.0,
          IssuedBy: "c440943",
        },
      ];
      responseText =
        "Here are the details of items released from stock and then issued:";
    } else if (
      currentMessage
        .toLowerCase()
        .includes("unique items that has been demanded by the customer 1001")
    ) {
      botResponseData = [
        { ItemCode: "N0443-9422210" },
        { ItemCode: "N8120-000053" },
        { ItemCode: "N8120-000002" },
        { ItemCode: "N0443-R100008" },
        { ItemCode: "N8120-000007" },
      ];
      responseText =
        "These are the unique items demanded by customer 1001 and issued from Station K:";
    }

    const botMessage = {
      id: Date.now() + 1,
      text: responseText,
      data: isTable ? botResponseData : null,
      sender: "bot",
      isTable: isTable,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setChatHistory((prev) => [...prev, botMessage]);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleImageUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);

      // Create a preview of the image
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);

      setMessage(`📷 Image selected: ${file.name}`);
      inputRef.current?.focus();
      event.target.value = "";
    }
  };

  const clearSelectedImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setMessage("");
    inputRef.current?.focus();
  };

  const handleSuggestionClick = (suggestion) => {
    setMessage(suggestion);
    inputRef.current?.focus();
  };

  const renderTable = (data) => {
    if (!data || data.length === 0) {
      return <p className="no-data">No data to display.</p>;
    }

    const headers = Object.keys(data[0]);

    return (
      <div className="chat-table-container">
        <table className="chat-data-table">
          <thead>
            <tr>
              {headers.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {headers.map((header, colIndex) => (
                  <td key={colIndex}>{row[header]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const TypingIndicator = () => (
    <div className="typing-indicator">
      <div className="typing-content">
        <img
          src={starui}
          alt="Bot Avatar"
          className="bot-typing-icon w-6 h-6"
        />
        <div className="typing-dots">
          <div className="typing-dot dot-1"></div>
          <div className="typing-dot dot-2"></div>
          <div className="typing-dot dot-3"></div>
        </div>
        <span className="typing-text">AI is typing...</span>
      </div>
    </div>
  );

  return (
    <div className="chatbot-container">
      <div className="chat-interface">
        {/* Chat Header */}
        <div className="chat-header">
          <div className="chat-header-content">
            <div className="assistant-info">
              <h3 style={{ fontSize: "36px" }} className="assistant-name">
                STAR AI
              </h3>
              {/* <p className="assistant-status">
                <div className="status-dot"></div>
                Online
              </p> */}
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="chat-messages" ref={scrollContainerRef}>
          {chatHistory.length === 0 ? (
            <div className="empty-chat">
              <div className="welcome-avatar">
                <img
                  src={starui}
                  alt="Robot Avatar"
                  style={{
                    width: "300px",
                    height: "300px",
                    borderRadius: "50%",
                  }}
                />
              </div>

              <h3 className="welcome-title">
                Redefining the Future of Inventory Intelligence
              </h3>
              <p className="welcome-subtitle">
                How can I help you with your Intelligent Inventory ?
              </p>

              <div className="quick-actions">
                <button
                  className="quick-action-btn"
                  onClick={() =>
                    handleSuggestionClick("Add new inventory data")
                  }
                >
                  <BiPlusCircle className="quick-action-icon" />
                  <span>Add Information</span>
                </button>

                <button
                  className="quick-action-btn"
                  onClick={() =>
                    handleSuggestionClick("Add new inventory data")
                  }
                >
                  <FiEdit className="quick-action-icon" />
                  <span>Update Information</span>
                </button>

                <button
                  className="quick-action-btn"
                  onClick={() =>
                    handleSuggestionClick("Retrieve inventory data")
                  }
                >
                  <FiBarChart2 className="quick-action-icon" />
                  <span>Retrieve Information</span>
                </button>

                <button
                  className="quick-action-btn"
                  onClick={() => handleSuggestionClick("Delete inventory data")}
                >
                  <FiTrash2 className="quick-action-icon" />
                  <span>Delete Information</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {chatHistory.map((msg) => (
                <div
                  key={msg.id}
                  className={`message-wrapper ${
                    msg.sender === "user" ? "user-message" : "bot-message"
                  }`}
                >
                  <div className="message-container">
                    <div className="message-avatar">
                      {msg.sender === "user" ? (
                        <FaUser />
                      ) : (
                        <img
                          src={starui}
                          alt="Bot Avatar"
                          style={{
                            width: "150px",
                            height: "150px",
                            borderRadius: "50%",
                            objectFit: "cover",
                          }}
                        />
                      )}
                    </div>
                    <div className="message-bubble">
                      <p className="message-text">{msg.text}</p>
                      {msg.imageUrl && (
                        <div className="uploaded-image-preview">
                          <img src={msg.imageUrl} alt="Uploaded preview" />
                        </div>
                      )}
                      {msg.isTable && msg.data && renderTable(msg.data)}
                      <p className="message-timestamp">{msg.timestamp}</p>
                    </div>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="message-wrapper bot-message">
                  <TypingIndicator />
                </div>
              )}
            </>
          )}
        </div>

        {/* Chat Input */}
        <div className="chat-input-container">
          <div className="chat-input-wrapper">
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
            <button
              onClick={handleImageUploadClick}
              className="input-action-btn"
            >
              <FiPlus size={20} />
            </button>
            <div className="input-field-container">
              <input
                ref={inputRef}
                type="text"
                value={message}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
                placeholder="Type your message..."
                className="message-input"
                readOnly={selectedImage ? true : false}
              />

              {selectedImage && (
                <button
                  onClick={clearSelectedImage}
                  className="clear-image-btn"
                  type="button"
                >
                  ✕
                </button>
              )}
              <button
                onClick={sendMessage}
                disabled={(!message.trim() && !selectedImage) || isTyping}
                className="send-button"
              >
                <FiSend size={20} />
              </button>
            </div>
            <button className="input-action-btn">
              <BsMicFill size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
