import React, { useState, useEffect, useRef } from 'react';
import './RegForm.css'; // Importamos el CSS
import electricLogo from './Images/image.png'; // Importamos el logo
import { useNavigate } from 'react-router-dom';
import Confirmation from './WelcomePage/Confirmation';

import Spinner from "./Spinner/Spinner";
import { useSession } from "../Component/auth/SessionContext";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

// Mapeo de códigos postales a estados (versión extendida)
const pincodeToState = {
    '11': 'Delhi', '12': 'Haryana', '13': 'Haryana', '14': 'Punjab', '15': 'Punjab', '16': 'Chandigarh', '17': 'Himachal Pradesh',
    '18': 'Jammu and Kashmir', '19': 'Uttar Pradesh', '20': 'Uttar Pradesh', '21': 'Uttar Pradesh', '22': 'Uttar Pradesh', '23': 'Uttar Pradesh',
    '24': 'Uttar Pradesh', '25': 'Haryana', '26': 'Uttar Pradesh', '27': 'Uttar Pradesh', '28': 'Uttar Pradesh', '30': 'Rajasthan',
    '31': 'Rajasthan', '32': 'Rajasthan', '33': 'Rajasthan', '34': 'Rajasthan', '36': 'Gujarat', '37': 'Gujarat', '38': 'Gujarat',
    '39': 'Gujarat', '40': 'Maharashtra', '41': 'Maharashtra', '42': 'Maharashtra', '43': 'Maharashtra', '44': 'Maharashtra', '45': 'Madhya Pradesh',
    '46': 'Madhya Pradesh', '47': 'Madhya Pradesh', '48': 'Madhya Pradesh', '49': 'Chhattisgarh', '50': 'Telangana', '51': 'Andhra Pradesh',
    '52': 'Andhra Pradesh', '53': 'Andhra Pradesh', '56': 'Karnataka', '57': 'Karnataka', '58': 'Karnataka', '59': 'Karnataka',
    '60': 'Tamil Nadu', '61': 'Tamil Nadu', '62': 'Tamil Nadu', '63': 'Tamil Nadu', '64': 'Tamil Nadu', '67': 'Kerala', '68': 'Kerala',
    '69': 'Kerala', '70': 'West Bengal', '71': 'West Bengal', '72': 'West Bengal', '73': 'West Bengal', '74': 'West Bengal', '75': 'Odisha',
    '76': 'Odisha', '77': 'Odisha', '78': 'Assam', '79': 'Assam', '80': 'Bihar', '81': 'Bihar', '82': 'Jharkhand', '83': 'Jharkhand',
    '84': 'Uttar Pradesh', '85': 'Bihar'
};

const RetailerForm = ({onPanelChange}) => {
    const { session } = useSession();
    const { updateSession } = useSession();
    const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
    const [formData, setFormData] = useState({    siNo: '',
        firmName: '', regAddress: '', po: '', ps: '', district: '', state: '', landmark: '', pincode: '', pan: '', establishmentDate: '', gst: '', gstDate: '',
        telephone: '', mobile: '', email: '', constitution: '', owner1Name: '', owner1FatherName: '', owner1Address: '', owner1PO: '', owner1PS: '', owner1District: '',
        owner1State: '', owner1Landmark: '', owner1Pin: '', owner1Pan: '', owner1DOB: '', owner1ID: '', owner1Mobile: '', owner1Resi: '', owner1Email: '',
        owner2Name: '', owner2FatherName: '', owner2Address: '', owner2PO: '', owner2PS: '', owner2District: '', owner2State: '', owner2Landmark: '',
        owner2Pin: '', owner2Pan: '', owner2DOB: '', owner2Mobile: '', owner2Email: '', asset1Type: '', asset1Location: '', asset1Area: '', asset1Covered: '',
        asset1Ownership: '', asset2Type: '', asset2Location: '', asset2Area: '', asset2Covered: '', asset2Ownership: '', asset3Type: '', asset3Location: '',
        asset3Area: '', asset3Covered: '', asset3Ownership: '', bankName: '', bankBranch: '', bankAccount: '', bankAccountType: '', bankIFSC: '', bankSignatory: '',
        priorBrand1: '', priorQty1_1: '', priorQty1_2: '', priorRemarks1: '', priorBrand2: '', priorQty2_1: '', priorQty2_2: '', priorRemarks2: '',
        presentItem1: '', presentBrand1: '', presentQty1: '', presentItem2: '', presentBrand2: '', presentQty2: '', contactName: '', contactDesignation: '',
        contactMobile: '', contactEmail: '', contactDOB: '', contactID: '', contactClosingDay: '', appArea: '', appConsumption: '', existingBrand1: '',
        existingNonBranded1: '', existingQty1: '', existingBrand2: '', existingNonBranded2: '', existingQty2: '', appSalesCommitment: '', appSupport: '',
        ref1Name: '', ref1Mobile: '', ref1Address: '', ref2Name: '', ref2Mobile: '', ref2Address: '', appRemarks: '',    declarationName: '', // Add this for the Name field
    declarationPlace: '', 
    declarationDate: '', 
    });
  const [showCustomAlert, setShowCustomAlert] = useState(false);
    const [errors, setErrors] = useState({});
    const [isPincodeLoading, setIsPincodeLoading] = useState(false);
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);
    

    const [logoPreview, setLogoPreview] = useState(null);
    const [signaturePreview1, setSignaturePreview1] = useState(null);
    const [signaturePreview2, setSignaturePreview2] = useState(null);
    const [specimenSignaturePreview, setSpecimenSignaturePreview] = useState(null);
    const [declarationSignaturePreview, setDeclarationSignaturePreview] = useState(null);


    const logoUploadRef = useRef(null);
    const signature1UploadRef = useRef(null);
    const signature2UploadRef = useRef(null);
    const specimenSignatureUploadRef = useRef(null);
    const declarationSignatureUploadRef = useRef(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [userData, setUserData] = useState({});

  useEffect(() => {
    console.log("This sis uigd",session)
    if (session.loading) return; // Wait for session
    if (session.loggedIn) {
      if (session.verified === "applied") {
        setShowConfirmation(true);
      } 
    } 
  }, [session]);
    // ✅ Show spinner while session is loading

    useEffect(() => {
        if (formData.pincode.length === 6) {
            setIsPincodeLoading(true);
            setTimeout(() => {
                const prefix = formData.pincode.substring(0, 2);
                const state = pincodeToState[prefix] || 'Unknown State';
                setFormData(prev => ({ ...prev, state }));
                setIsPincodeLoading(false);
            }, 1000);
        } else if (formData.pincode.length === 0) {
            setFormData(prev => ({ ...prev, state: '' }));
        }
    }, [formData.pincode]);

 
    const handleFileUpload = (event, setPreview) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setPreview(reader.result);
            reader.readAsDataURL(file);
        }
    };


    const validateField = (name, value, currentFormData) => {
        let error = '';
        const fieldElement = document.getElementById(name);
        const isRequired = fieldElement?.hasAttribute('required');

        if (isRequired && !value.trim()) {
            error = 'This field is required';
        } else if (value) { 
            switch (name) {
                case 'email':
                    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Please enter a valid email';
                    break;
                case 'pan':
                    if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(value)) error = 'Invalid PAN format (e.g., ABCDE1234F)';
                    break;
                case 'gst':
                    if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(value)) error = 'Invalid GST format';
                    break;
                case 'pincode':
                    if (!/^\d{6}$/.test(value)) error = 'postal code must have 6 digits';
                    break;
                case 'mobile':
                    if (!/^\d{10}$/.test(value)) error = 'mobile number must have 10 digits.';
                    break;
                default:
                    break;
            }
        }
        

        if (name === 'constitution' && isRequired && !currentFormData.constitution) {
             error = 'Please select a type';
        }

        setErrors(prev => ({...prev, [name]: error}));
        return !error;
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const val = type === 'radio' ? value : value;
        
        setFormData(prev => ({ ...prev, [name]: val }));

        if (errors[name]) {
            validateField(name, val, { ...formData, [name]: val });
        }
    };
    

    const handleBlur = (e) => {
        const { name, value } = e.target;
        validateField(name, value, formData);
    };

//    const handleSubmit = (e) => {
//   e.preventDefault();
//   let isFormValid = true;

//   for (const name in formData) {
//     if (!validateField(name, formData[name], formData)) {
//       isFormValid = false;
//     }
//   }

//   if (isFormValid) {
//     setShowSuccessMessage(true);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//     console.log("Form submitted:", formData);

//     // 👇 Alert message here
//     alert("Thank you for registering! We will get back to you within 24 hours.");
//   } else {
//     console.log("The form contains errors.");
//   }
// };


// const handleSubmit = (e) => {
//   e.preventDefault();
//   // yahan aap form data handle kar sakte hain

//   alert("Thank you for registering! We will get back to you within 24 hours.");
//    navigate("/");
// };
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // No validation - directly show custom alert
//     console.log("Form submitted without validation:", formData);
    
//     // Show custom alert instead of browser alert
//     setShowCustomAlert(true);
//   };

//  const handleSubmit = (e) => {
//     e.preventDefault();
//     setIsLoading(true); // Show the loader

//     // Simulate a network request or processing time
//     setTimeout(() => {
//         console.log("Form submitted:", formData);

//         // Store user data for the confirmation page
//         setUserData({
//           email: formData.email,
//           phone: formData.mobile
//         });

//         setIsLoading(false); // Hide the loader
//         setShowConfirmation(true); // Show the confirmation page
//     }, 2000); // 2-second delay for demonstration
// };

const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
        // Make POST request to backend
        const response = await fetch(`${API_BASE_URL}/auth/user/submit_form`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify(formData),
        });

        const result = await response.json();

        if (response.ok) {
            console.log("Form submitted successfully:", result);

            // Store minimal data for confirmation page
            setUserData({
                email: formData.email,
                phone: formData.mobile
            });
            updateSession({ verified: "applied" });
            setShowConfirmation(true); // Show confirmation page
        } else {
            console.error("Submission failed:", result.detail);
            console.log(result.detail || "Failed to submit form. Please try again.");
        }
    } catch (error) {
        console.error("Error submitting form:", error);
        console.log("Something went wrong. Please try again later.");
    } finally {
        setIsLoading(false);
    }
};


  const handleBackToLogin = async() => {
    
    navigate("/login");
  };
  if (session.loading ) {
    return <Spinner message="Checking session..." />;
  }
 
if (isLoading) {
    return (
        <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Submitting Application...</p>
        </div>
    );
}

if (showConfirmation) {
    return (
        <Confirmation
            onPanelChange={onPanelChange}
            userData={userData}
        />
    );
}
    return (
        <div className="container">
         
            <div className="header">
                <div className="logo-left">
                    <div className="upload-box" onClick={() => logoUploadRef.current.click()}>
                        {logoPreview ? <img src={logoPreview} alt="Logo Preview" style={{ display: 'block' }} /> : <span>Upload Logo<br />(Click here)</span>}
                        <input type="file" ref={logoUploadRef} onChange={e => handleFileUpload(e, setLogoPreview)} accept="image/*" style={{ display: 'none' }} />
                    </div>
                </div>
                <div className="logo-right">
                    <img src={electricLogo} alt="Electric Logo" className="electric-logo" />
                </div>
            </div>

          <div className="form-row">
    <div className="form-group" style={{ flex: '0 1 250px', marginBottom: '15px' }}>
        <label htmlFor="siNo">SI. No.:</label>
        <input
            type="text"
            id="siNo"
            name="siNo"
            value={formData.siNo}
            onChange={handleChange}
        />
    </div>
</div>

            <div className="form-title">RETAILER APPLICATION</div>
            
            {showSuccessMessage && (
                <div className="success-message" id="successMessage" style={{ display: 'block' }}>
                    Form submitted successfully!
                </div>
            )}

          {/* --- START OF FORM --- */}

            <form id="dealershipForm" onSubmit={handleSubmit} noValidate>
        {/* --- SECTION A: COMPANY DETAILS --- */}

                <div className="section">
                    <div className="section-title">A) DETAILS OF APPLICANT FIRM:</div>
                    
                    <div className="form-row">
                        <div className="form-group full-width">
                            <label htmlFor="firmName">1) Name</label>
                            <input type="text" id="firmName" name="firmName" value={formData.firmName} onChange={handleChange} onBlur={handleBlur} required />
                            {errors.firmName && <div className="error">{errors.firmName}</div>}
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group full-width">
                            <label htmlFor="regAddress">ii) Reg.Address</label>
                            <input type="text" id="regAddress" name="regAddress" value={formData.regAddress} onChange={handleChange} onBlur={handleBlur} required />
                            {errors.regAddress && <div className="error">{errors.regAddress}</div>}
                        </div>
                    </div>
                    <div className="address-section">
                        <div className="form-row">
                            <div className="form-group"><label htmlFor="po">P.O</label><input type="text" id="po" name="po" value={formData.po} onChange={handleChange} onBlur={handleBlur} required />{errors.po && <div className="error">{errors.po}</div>}</div>
                            <div className="form-group"><label htmlFor="ps">P.S</label><input type="text" id="ps" name="ps" value={formData.ps} onChange={handleChange} onBlur={handleBlur} required />{errors.ps && <div className="error">{errors.ps}</div>}</div>
                        </div>
                        <div className="form-row">
                            <div className="form-group"><label htmlFor="district">Dist.</label><input type="text" id="district" name="district" value={formData.district} onChange={handleChange} onBlur={handleBlur} required />{errors.district && <div className="error">{errors.district}</div>}</div>
                            <div className="form-group"><label htmlFor="state">State</label><input type="text" id="state" name="state" value={formData.state} onChange={handleChange} readOnly /></div>
                        </div>
                        <div className="form-row">
                            <div className="form-group"><label htmlFor="landmark">Landmark (Near by)</label><input type="text" id="landmark" name="landmark" value={formData.landmark} onChange={handleChange} /></div>
                            <div className="form-group"><label htmlFor="pincode">Pin</label><input type="text" id="pincode" name="pincode" value={formData.pincode} onChange={handleChange} onBlur={handleBlur} maxLength="6" required />{isPincodeLoading && <span className="loading"></span>}{errors.pincode && <div className="error">{errors.pincode}</div>}</div>
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group"><label htmlFor="pan">iii) Pan</label><input type="text" id="pan" name="pan" value={formData.pan} onChange={handleChange} onBlur={handleBlur} pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}" title="Please enter a valid PAN number (e.g., ABCDE1234F)" required />{errors.pan && <div className="error">{errors.pan}</div>}</div>
                        <div className="form-group"><label htmlFor="establishmentDate">Date of Establishment</label><input type="date" id="establishmentDate" name="establishmentDate" value={formData.establishmentDate} onChange={handleChange} onBlur={handleBlur} required />{errors.establishmentDate && <div className="error">{errors.establishmentDate}</div>}</div>
                    </div>
                    <div className="form-row">
                        <div className="form-group"><label htmlFor="gst">iv) GST No.</label><input type="text" id="gst" name="gst" value={formData.gst} onChange={handleChange} onBlur={handleBlur} pattern="[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}" title="Please enter a valid GST number" required />{errors.gst && <div className="error">{errors.gst}</div>}</div>
                        <div className="form-group"><label htmlFor="gstDate">Date</label><input type="date" id="gstDate" name="gstDate" value={formData.gstDate} onChange={handleChange} onBlur={handleBlur} required />{errors.gstDate && <div className="error">{errors.gstDate}</div>}</div>
                    </div>
                    <div className="form-row">
                        <div className="form-group"><label htmlFor="telephone">v) Telephone No.</label><input type="tel" id="telephone" name="telephone" value={formData.telephone} onChange={handleChange} onBlur={handleBlur} pattern="[0-9]{10,11}" />{errors.telephone && <div className="error">{errors.telephone}</div>}</div>
                        <div className="form-group"><label htmlFor="mobile">Mobile:</label><input type="tel" id="mobile" name="mobile" value={formData.mobile} onChange={handleChange} onBlur={handleBlur} pattern="[0-9]{10}" required />{errors.mobile && <div className="error">{errors.mobile}</div>}</div>
                    </div>
                    <div className="form-row">
                        <div className="form-group full-width"><label htmlFor="email">vi) E-mail ID</label><input type="email" id="email" name="email" value={formData.email} onChange={handleChange} onBlur={handleBlur} required />{errors.email && <div className="error">{errors.email}</div>}</div>
                    </div>
                    <div className="form-row">
                        <div className="form-group full-width">
                            <label>vii) Constitution of Firm:</label>
                            <div className="radio-group" style={{ marginLeft: '10px', marginTop: '1%' }}>
                                <label><input type="radio" id="constitution" name="constitution" value="proprietorship" checked={formData.constitution === 'proprietorship'} onChange={handleChange} onBlur={handleBlur} required/> Proprietorship</label>
                                <label><input type="radio" name="constitution" value="partnership" checked={formData.constitution === 'partnership'} onChange={handleChange} /> Partnership</label>
                                <label><input type="radio" name="constitution" value="huf" checked={formData.constitution === 'huf'} onChange={handleChange} /> HUF</label>
                                <label><input type="radio" name="constitution" value="pvt-ltd" checked={formData.constitution === 'pvt-ltd'} onChange={handleChange} /> Pvt. Ltd.</label>
                            </div>
                            {errors.constitution && <div className="error">{errors.constitution}</div>}
                        </div>
                    </div>
                </div>

           {/* --- SECTION B: OWNER DETAILS --- */}
{/* Owner 1 */}

                <div className="section">
                    <div className="section-title">B) DETAILS OF OWNER:*</div>
                 
                    <div className="owner-section">
                        <h4>1. Owner/Partner Details</h4>
                        <div className="form-row">
                            <div className="form-group"><label>i) Name</label><input type="text" name="owner1Name" value={formData.owner1Name} onChange={handleChange} /></div>
                            <div className="signature-container">
                                <div className="upload-box" onClick={() => signature1UploadRef.current.click()}>{signaturePreview1 ? <img src={signaturePreview1} alt="Signature Preview" style={{display: 'block'}}/> : <span>Upload Photo<br />(Click here)</span>}<input type="file" ref={signature1UploadRef} onChange={e => handleFileUpload(e, setSignaturePreview1)} accept="image/*" style={{ display: 'none' }} /></div>
                                <label>Signature</label>
                            </div>
                        </div>
                        <div className="form-row"><div className="form-group full-width"><label>ii) Father's/Husband's Name:</label><input type="text" name="owner1FatherName" value={formData.owner1FatherName} onChange={handleChange} style={{ flex: 1}} /></div></div>
                        <div className="form-row"><div className="form-group full-width"><label>iii) Residential Address</label><input type="text" name="owner1Address" value={formData.owner1Address} onChange={handleChange} style={{ flex: 1 }} /></div></div>
                        <div className="address-section">
                            <div className="form-row"><div className="form-group"><label>P.O</label><input type="text" name="owner1PO" value={formData.owner1PO} onChange={handleChange} /></div><div className="form-group"><label>P.S</label><input type="text" name="owner1PS" value={formData.owner1PS} onChange={handleChange} /></div></div>
                            <div className="form-row"><div className="form-group"><label>Dist.</label><input type="text" name="owner1District" value={formData.owner1District} onChange={handleChange} /></div><div className="form-group"><label>State</label><input type="text" name="owner1State" value={formData.owner1State} onChange={handleChange} /></div></div>
                            <div className="form-row"><div className="form-group"><label>Landmark (Nearly)</label><input type="text" name="owner1Landmark" value={formData.owner1Landmark} onChange={handleChange} /></div><div className="form-group"><label>Pin</label><input type="text" name="owner1Pin" value={formData.owner1Pin} onChange={handleChange} /></div></div>
                        </div>
                        <div className="form-row"><div className="form-group"><label>iv) Pan</label><input type="text" name="owner1Pan" value={formData.owner1Pan} onChange={handleChange} /></div><div className="form-group"><label>D.O.B</label><input type="date" name="owner1DOB" value={formData.owner1DOB} onChange={handleChange} /></div></div>
                        <div className="form-row"><div className="form-group full-width"><label>v) ID Proof</label><input type="text" placeholder="(Aadhaar Card)" name="owner1ID" value={formData.owner1ID} onChange={handleChange} style={{ flex: 1 }} /></div></div>
                        <div className="form-row"><div className="form-group"><label>vi) Mobile No.</label><input type="tel" name="owner1Mobile" value={formData.owner1Mobile} onChange={handleChange} /></div><div className="form-group"><label>Res.</label><input type="tel" name="owner1Resi" value={formData.owner1Resi} onChange={handleChange} /></div></div>
                        <div className="form-row"><div className="form-group full-width"><label>vii) E-Mail ID</label><input type="email" name="owner1Email" value={formData.owner1Email} onChange={handleChange} style={{ flex: 1 }} /></div></div>
                    </div>
              {/* Owner 2 */}

                    <div className="owner-section">
                        <h4>2. Additional Owner/Partner Details</h4>
                        <div className="form-row">
                            <div className="form-group"><label>i) Name</label><input type="text" name="owner2Name" value={formData.owner2Name} onChange={handleChange} /></div>
                            <div className="signature-container">
                                <div className="upload-box" onClick={() => signature2UploadRef.current.click()}>{signaturePreview2 ? <img src={signaturePreview2} alt="Signature Preview" style={{display: 'block'}} /> : <span>Upload Photo<br />(Click here)</span>}<input type="file" ref={signature2UploadRef} onChange={e => handleFileUpload(e, setSignaturePreview2)} accept="image/*" style={{ display: 'none' }} /></div>
                                <label>Signature</label>
                            </div>
                        </div>
                        <div className="form-row"><div className="form-group full-width"><label>ii) Father's/Husband's Name:</label><input type="text" name="owner2FatherName" value={formData.owner2FatherName} onChange={handleChange} style={{ flex: 1 }} /></div></div>
                        <div className="form-row"><div className="form-group full-width"><label>iii) Residential Address</label><textarea rows="2" name="owner2Address" value={formData.owner2Address} onChange={handleChange} style={{ flex: 1 }}></textarea></div></div>
                        <div className="address-section">
                             <div className="form-row"><div className="form-group"><label>P.O</label><input type="text" name="owner2PO" value={formData.owner2PO} onChange={handleChange} /></div><div className="form-group"><label>P.S</label><input type="text" name="owner2PS" value={formData.owner2PS} onChange={handleChange} /></div></div>
                            <div className="form-row"><div className="form-group"><label>Dist.</label><input type="text" name="owner2District" value={formData.owner2District} onChange={handleChange} /></div><div className="form-group"><label>State</label><input type="text" name="owner2State" value={formData.owner2State} onChange={handleChange} /></div></div>
                            <div className="form-row"><div className="form-group"><label>Landmark (Nearly)</label><input type="text" name="owner2Landmark" value={formData.owner2Landmark} onChange={handleChange} /></div><div className="form-group"><label>Pin</label><input type="text" name="owner2Pin" value={formData.owner2Pin} onChange={handleChange} /></div></div>
                        </div>
                        <div className="form-row"><div className="form-group"><label>iv) Pan</label><input type="text" name="owner2Pan" value={formData.owner2Pan} onChange={handleChange} /></div><div className="form-group"><label>D.O.B</label><input type="date" name="owner2DOB" value={formData.owner2DOB} onChange={handleChange} /></div></div>
                        <div className="form-row"><div className="form-group"><label>vi) Mobile No.</label><input type="tel" name="owner2Mobile" value={formData.owner2Mobile} onChange={handleChange} /></div><div className="form-group"><label>vii) E-mail ID</label><input type="email" name="owner2Email" value={formData.owner2Email} onChange={handleChange} /></div></div>
                    </div>
                    <p style={{ fontSize: '12px', marginTop: '10px' }}>* If more than 3 Partners or Owners, kindly add copy of this sheet for filling it up.</p>
                </div>

                {/* --- RESTO DE SECCIONES (C, D, E, F, G, H...) --- */}
                {/* --- Section C: Details of Assets --- */}
                <div className="section">
                    <div className="section-title">C) DETAILS OF ASSETS:</div>
                    <table>
                        <thead><tr><th>Office / Shop / Godown</th><th>Location</th><th>Area</th><th>Open / Covered</th><th>Own / Rented</th></tr></thead>
                        <tbody>
                            <tr><td><input type="text" name="asset1Type" value={formData.asset1Type} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td><td><input type="text" name="asset1Location" value={formData.asset1Location} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td><td><input type="text" name="asset1Area" value={formData.asset1Area} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td><td><input type="text" name="asset1Covered" value={formData.asset1Covered} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td><td><input type="text" name="asset1Ownership" value={formData.asset1Ownership} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td></tr>
                            <tr><td><input type="text" name="asset2Type" value={formData.asset2Type} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td><td><input type="text" name="asset2Location" value={formData.asset2Location} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td><td><input type="text" name="asset2Area" value={formData.asset2Area} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td><td><input type="text" name="asset2Covered" value={formData.asset2Covered} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td><td><input type="text" name="asset2Ownership" value={formData.asset2Ownership} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td></tr>
                            <tr><td><input type="text" name="asset3Type" value={formData.asset3Type} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td><td><input type="text" name="asset3Location" value={formData.asset3Location} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td><td><input type="text" name="asset3Area" value={formData.asset3Area} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td><td><input type="text" name="asset3Covered" value={formData.asset3Covered} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td><td><input type="text" name="asset3Ownership" value={formData.asset3Ownership} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td></tr>
                        </tbody>
                    </table>
                </div>

                {/* --- Section D: Details of Bank --- */}
                <div className="section">
                    <div className="section-title">D) DETAILS OF BANK:</div>
                    <div className="form-row"><div className="form-group"><label>Name</label><input type="text" name="bankName" value={formData.bankName} onChange={handleChange} /></div><div className="form-group"><label>Branch</label><input type="text" name="bankBranch" value={formData.bankBranch} onChange={handleChange} /></div></div>
                    <div className="form-row"><div className="form-group"><label>Account. No.</label><input type="text" name="bankAccount" value={formData.bankAccount} onChange={handleChange} /></div><div className="form-group"><label>Account. Type</label><input type="text" name="bankAccountType" value={formData.bankAccountType} onChange={handleChange} /></div></div>
                    <div className="form-row"><div className="form-group full-width"><label>IFSC Code</label><input type="text" name="bankIFSC" value={formData.bankIFSC} onChange={handleChange} style={{ flex: 1 }} /></div></div>
                    <div className="form-row"><div className="form-group full-width"><label>Authorized Signatory</label><input type="text" name="bankSignatory" value={formData.bankSignatory} onChange={handleChange} style={{ flex: 1 }} /></div></div>
                    <div className="form-row">
                        <div className="form-group full-width">
                            <label>Specimen Signature</label>
                            <div className="upload-box" style={{ flex: 1, marginLeft: '10px', height: '80px' }} onClick={() => specimenSignatureUploadRef.current.click()}>
                                {specimenSignaturePreview ? <img src={specimenSignaturePreview} alt="Specimen Signature Preview" style={{ display: 'block' }} /> : <span>Upload Signature<br />(Click here)</span>}
                                <input type="file" ref={specimenSignatureUploadRef} onChange={e => handleFileUpload(e, setSpecimenSignaturePreview)} accept="image/*" style={{ display: 'none' }} />
                            </div>
                        </div>
                    </div>
                    <p style={{ marginTop: '10px', fontSize: '12px' }}>Attach copy of audited Balance Sheet for <strong>last 3 years (Mandatory)</strong>.</p>
                </div>
                
                {/* All other sections converted similarly */}
                
                {/* --- DECLARATION AND SIGNATURES --- */}
                {/* All other sections converted similarly */}

                {/* Section E: Prior Representation */}
                <div className="section">
                    <div className="section-title">E) DETAILS OF PRIOR REPRESENTATION OF RELATED BUSINESS CATEGORY</div>
                    <table >
                        <thead>
                            <tr>
                                <th>Dealing Brand</th>
                                <th>Qty. Sold in Last FY-1</th>
                                <th>Last FY-2</th>
                                <th>Remarks</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><input type="text" name="priorBrand1" value={formData.priorBrand1} onChange={handleChange} style={{ border: 'none', width: '100%' ,textAlign:"center"}} /></td>
                                <td><input type="text" name="priorQty1_1" value={formData.priorQty1_1} onChange={handleChange} style={{ border: 'none', width: '100%' ,textAlign:"center"}} /></td>
                                <td><input type="text" name="priorQty1_2" value={formData.priorQty1_2} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center" }} /></td>
                                <td><input type="text" name="priorRemarks1" value={formData.priorRemarks1} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center" }} /></td>
                            </tr>
                            <tr>
                                <td><input type="text" name="priorBrand2" value={formData.priorBrand2} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center" }} /></td>
                                <td><input type="text" name="priorQty2_1" value={formData.priorQty2_1} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center" }} /></td>
                                <td><input type="text" name="priorQty2_2" value={formData.priorQty2_2} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center"}} /></td>
                                <td><input type="text" name="priorRemarks2" value={formData.priorRemarks2} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center" }} /></td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Section F: Present Business */}
                <div className="section">
                    <div className="section-title">F) DETAILS OF PRESENT BUSINESS IN OTHER ITEMS:</div>
                    <table>
                        <thead>
                            <tr>
                                <th>Items</th>
                                <th>Brand</th>
                                <th>Sold Qty. in Last FY</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><input type="text" name="presentItem1" value={formData.presentItem1} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center" }} /></td>
                                <td><input type="text" name="presentBrand1" value={formData.presentBrand1} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center" }} /></td>
                                <td><input type="text" name="presentQty1" value={formData.presentQty1} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center" }} /></td>
                            </tr>
                            <tr>
                                <td><input type="text" name="presentItem2" value={formData.presentItem2} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center" }} /></td>
                                <td><input type="text" name="presentBrand2" value={formData.presentBrand2} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center" }} /></td>
                                <td><input type="text" name="presentQty2" value={formData.presentQty2} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center" }} /></td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Section G: Contact Person */}
                <div className="section">
                    <div className="section-title">G) DETAILS OF CONTRACT PERSON:</div>
                    <div className="form-row">
                        <div className="form-group full-width">
                            <label>Name</label>
                            <input type="text" name="contactName" value={formData.contactName} onChange={handleChange} style={{ flex: 1 }} />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Designation</label>
                            <input type="text" name="contactDesignation" value={formData.contactDesignation} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label>Mob</label>
                            <input type="tel" name="contactMobile" value={formData.contactMobile} onChange={handleChange} />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group full-width">
                            <label>E-mail ID</label>
                            <input type="email" name="contactEmail" value={formData.contactEmail} onChange={handleChange} style={{ flex: 1 }} />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>D.O.B</label>
                            <input type="date" name="contactDOB" value={formData.contactDOB} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label>ID</label>
                            <input type="text" name="contactID" value={formData.contactID} onChange={handleChange} />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group full-width">
                            <label>vii) Weekly Closing Day</label>
                            <input type="text" name="contactClosingDay" value={formData.contactClosingDay} onChange={handleChange} style={{ flex: 1 }} />
                        </div>
                    </div>
                </div>

                {/* Section H: Application Details */}
                <div className="section">
                    <div className="section-title">H) DETAILS FOR APPLICATION OF RETAILER:</div>
                    <div className="form-row">
                        <div className="form-group full-width">
                            <label>i) Area of Operation</label>
                            <input type="text" name="appArea" value={formData.appArea} onChange={handleChange} style={{ flex: 1 }} />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group full-width">
                            <label>ii) Approx Consumption of OBM in the Area</label>
                            <input type="text" name="appConsumption" value={formData.appConsumption} onChange={handleChange} style={{ flex: 1 }} />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group full-width">
                            <label>iii) Existing Brands of OBM in the Area</label>
                        </div>
                    </div>
                    <table style={{ marginTop: '10px' }}>
                        <thead>
                            <tr>
                                <th>Brand</th>
                                <th>Non-Branded</th>
                                <th>Qty in MT (Monthly Average)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><input type="text" name="existingBrand1" value={formData.existingBrand1} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td>
                                <td><input type="text" name="existingNonBranded1" value={formData.existingNonBranded1} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center" ,textAlign:"center"}} /></td>
                                <td><input type="text" name="existingQty1" value={formData.existingQty1} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td>
                            </tr>
                            <tr>
                                <td><input type="text" name="existingBrand2" value={formData.existingBrand2} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td>
                                <td><input type="text" name="existingNonBranded2" value={formData.existingNonBranded2} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center"}} /></td>
                                <td><input type="text" name="existingQty2" value={formData.existingQty2} onChange={handleChange} style={{ border: 'none', width: '100%',textAlign:"center",textAlign:"center" }} /></td>
                            </tr>
                        </tbody>
                    </table>
                    <div className="form-row" style={{ marginTop: '15px' }}>
                        <div className="form-group full-width">
                            <label>iv) Minimum Sales Commitment for the "EBM"</label>
                            <input type="text" name="appSalesCommitment" value={formData.appSalesCommitment} onChange={handleChange} style={{ flex: 1 }} />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group full-width">
                            <label>v) Sales & Marketing Support Required:</label>
                            <textarea rows="3" name="appSupport" value={formData.appSupport} onChange={handleChange} style={{ flex: 1, marginLeft: '10px' }}></textarea>
                        </div>
                    </div>
                    <div style={{ marginTop: '15px' }}>
                        <p><strong>vi) Reference (Preferred Some one from the Same Industry)</strong></p>
                        <div style={{ marginLeft: '20px', marginTop: '10px' }}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>a) Name</label>
                                    <input type="text" name="ref1Name" value={formData.ref1Name} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label>Mob</label>
                                    <input type="tel" name="ref1Mobile" value={formData.ref1Mobile} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group full-width">
                                    <label>Address</label>
                                    <input type="text" name="ref1Address" value={formData.ref1Address} onChange={handleChange} style={{ flex: 1 }} />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>b) Name</label>
                                    <input type="text" name="ref2Name" value={formData.ref2Name} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label>Mob</label>
                                    <input type="tel" name="ref2Mobile" value={formData.ref2Mobile} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group full-width">
                                    <label>Address</label>
                                    <input type="text" name="ref2Address" value={formData.ref2Address} onChange={handleChange} style={{ flex: 1 }} />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="form-row" style={{ marginTop: '15px' }}>
                        <div className="form-group full-width">
                            <label>vii) Any Special Remarks:</label>
                            <textarea rows="2" name="appRemarks" value={formData.appRemarks} onChange={handleChange} style={{ flex: 1, marginLeft: '10px' }}></textarea>
                        </div>
                    </div>
                </div>

                {/* --- DECLARATION AND SIGNATURES --- */}
           {/* --- REQUIREMENTS TABLE --- */}

                <div className="declaration">
                    <p>I/we hereby confirm that all the details & information provided above are true & best of my/our knowledge.</p><br />
                    <p>We request your good self to consider my/our application for opportunity myself/ourselves as your Authorised Retailer for the mentioned area. I/we assure to sell/market your products through legal & transparent means only and within the terms & conditions of the company.</p>
                </div>
               <div className="signature-section">
    <div className="signature-field">
        <div className="form-group">
            <label htmlFor="declarationName">Name:</label>
            <input
                type="text"
                id="declarationName"
                name="declarationName"
                value={formData.declarationName}
                onChange={handleChange}
                   style={{marginBottom:"10px"}}
            />
        </div>
    </div>
    <div className="signature-field">
        <div className="form-group">
            <label htmlFor="declarationPlace">Place:</label>
            <input
                type="text"
                id="declarationPlace"
                name="declarationPlace"
                value={formData.declarationPlace}
                onChange={handleChange}
                   style={{marginBottom:"10px"}}
            />
        </div>
    </div>
</div>
<div className="signature-section" style={{ borderTop: 'none', paddingTop: 0 }}>
    <div className="signature-field">
        <div className="upload-box" style={{ height: '80px', marginBottom: '5px' }} onClick={() => declarationSignatureUploadRef.current.click()}>
             {declarationSignaturePreview ? <img src={declarationSignaturePreview} alt="Declaration Signature Preview" style={{ display: 'block' }} /> : <span>Upload Signature / Stamp<br />(Click here)</span>}
             <input type="file" ref={declarationSignatureUploadRef} onChange={e => handleFileUpload(e, setDeclarationSignaturePreview)} accept="image/*" style={{ display: 'none' }} />
        </div>
        <label>Signature / Stamp</label>
    </div>
    <div className="signature-field">
        <div style={{marginRight:"55px",width:"100%"}} className="form-group">
            <label htmlFor="declarationDate">Date:</label>
            <input
                type="date"
                id="declarationDate"
                name="declarationDate"
                value={formData.declarationDate}
                onChange={handleChange}
                style={{marginBottom:"10px"}}
            />
        </div>
    </div>
</div>
    
                <div className="section">
                    <div className="section-title2">MANDATORY REQUIREMENTS TO BE FOLLOWED BY RETAILERS:</div>
                    <table className="requirements-table">
                        <thead><tr><th style={{ width: '25%' }}>Zone/Area</th><th style={{ width: '75%' }}>Items/Features</th></tr></thead>
                        <tbody>
                            <tr><td className="center-header" colSpan="2">Experience Center</td></tr>
                            <tr><td><strong>Product Display Area</strong></td><td>TARDID EBM series motors (EBM-09, EBM-20, EBM-40) on display stands<br />Nameplates with specs<br />QR codes linking to digital brochures and videos</td></tr>
                            <tr><td><strong>Customer Lounge & Consultation</strong></td><td>Seating area with brochures, manuals, service-plan leaflets<br />Consultation desk with tablet for custom package configuration (motor size, battery capacity, accessories)</td></tr>
                            <tr><td><strong>Interactive Digital Kiosks</strong></td><td>VR simulation / Audio visual setup for showcasing difference in conventional OBM and EBM<br />Interactive app highlight unique features such as Torque Optimisation, Take me home feature and GPS integration</td></tr>
                            <tr><td><strong>Live Demonstration Booth</strong></td><td>Test pool or water tank setup with mounted outboard motor<br />Remote control panel for throttle/steering<br />Monitoring screens showing RPM, battery SoC, torque output, efficiency curves</td></tr>
                            <tr><td><strong>Charging Station Exhibit</strong></td><td>Insulated tool samples for safe battery handling<br />High-voltage charger and insulated cable set</td></tr>
                            <tr><td><strong>Environmental & Performance Wall</strong></td><td>Infographics comparing emissions, noise, maintenance intervals (electric vs. gasoline)<br />Live dashboard of grid vs. solar charging and carbon-offset calculations</td></tr>
                            <tr><td><strong>Accessory Showcase</strong></td><td>Propeller<br />5y<br />Extended-range battery packs<br />Insulated tool kits<br />Gear oil<br />Protective covers</td></tr>
                            <tr><td className="center-header" colSpan="2">Service Centre</td></tr>
                            <tr><td><strong>Storage</strong></td><td>Inventory and parts storage area</td></tr>
                            <tr><td><strong>Educational & Training Materials</strong></td><td>Printed/digital user manuals (maintenance schedules, lubrication, storage best practices)<br />Live workshops or technician demos schedule</td></tr>
                            <tr><td><strong>Maintenance & Service Corner</strong></td><td>Propeller inspection stand with sample debris and cleaning tools<br />Motor tear-down station showing sealed bearings, prop-shaft interface, wiring harness<br />Battery care station with storage charge indicator</td></tr>
                            <tr><td><strong>Troubleshooting & Safety Zone</strong></td><td>Fault code decoder board (e.g., E-01 Overheat, E-05 Low battery)<br />Kill-switch emergency-stop module</td></tr>
                        </tbody>
                    </table>
                </div>

            {/* --- SUBMIT BUTTON --- */}

                <div className="submit-btn2-container">
                    <button type="submit" className="submit-btn2">Submit Application</button>
                </div>
               
   
   
            </form>
        </div>
    );
};

export default RetailerForm;