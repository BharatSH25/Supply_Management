// src/Component/common/Spinner.jsx
import React from "react";
import "./Spinner.css";

const Spinner = ({ message = "Loading..." }) => {
  return (
    <div className="spinner-overlay">
      <div className="spinner-container">
        <div className="spinner" />
        <p className="spinner-text">{message}</p>
      </div>
    </div>
  );
};

export default Spinner;
