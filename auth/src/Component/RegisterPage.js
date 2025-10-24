import React from 'react';
import RetailerForm from './RegForm';
import './RegisterPage.css';
import logo from './Images/Logo.png';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { LiaFileDownloadSolid } from "react-icons/lia"
import { FiDownload } from 'react-icons/fi';

 
const RegisterPage = () => {
  const handleDownload = () => {
    const input = document.getElementById('retailer-form');
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('retailer-application.pdf');
    });
  };
 
  return (
    <div className="register-page">
      {/* Header */}
      <header className="register-header">
        <div className="logo-container">
          <img src={logo} alt="Tardid Technologies Logo" className="logo-img" />
          <h1 className="header-title">Tardid Technologies</h1>
        </div>
      </header>
 
      {/* Main content */}
      <main className="register-main">
        {/* Form card */}
        <div className="form-container">
          <div className="form-header">
            <h2>Create New Account</h2>
          </div>
          <RetailerForm />
        </div>
 
        {/* Download button outside the card */}
        <div className="download-button-container">
          <button
            type="button"
            // onClick={handleDownload}
            className="download-button"
          >
           {<FiDownload  size={28}/>}
          </button>
        </div>
      </main>
    </div>
  );
};
 
export default RegisterPage;
 