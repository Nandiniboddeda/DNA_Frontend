import React, { useState, useRef } from "react";
import { useUpdatePaymentDetails, useGetUserDetails } from "../../../api/hooks";
import "./PaymentPopup.css";
import { useAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";

/* ─── Email Input Panel ─── */
function EmailPanel({ onNext, email, setEmail ,setShowPayment}) {
  const { setAuthUser } = useAuth();
  const { data: userDetails, isLoading, error, refetch } = useGetUserDetails(email);
  
  const canProceed = email.trim().length > 0 && email.includes('@');
  const navigate=useNavigate();

  React.useEffect(() => {
    if (userDetails?.success && userDetails?.data) {
      // Store the user data in auth context
      setAuthUser(userDetails.data);
      // Show success message or enable proceed button
    }
  }, [userDetails, setAuthUser]);

  React.useEffect(() => {
    if (error) {
      console.error('Failed to get user details:', error);
    }
  }, [error]);

  const handleNext = async () => {
    if (!canProceed) return;
    // Manually trigger the API call when Next button is clicked
    await refetch();
  };

  const canProceedToPayment = userDetails?.success && userDetails?.data;

  return (
    <div className="popup-panel-email">
      <div className="panel-blob" />

      {/* Header */}
      <div className="popup-header">
        <div>
          <div className="popup-title">Enter Email</div>
          <div className="popup-subtitle">Please provide your email address</div>
        </div>
      </div>

      {/* Email input */}
      <div className="emailsection">
      <div className="field-wrap">
        <label className="field-label">Email Address</label>
        <input
          className="field-input"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      {/* Success message */}
      {canProceedToPayment && (
        <div style={{ color: 'green', fontSize: '14px', marginBottom: '10px' }}>
          ✓ User found: {userDetails.data.fullName}
        </div>
      )}

      {/* Next/Proceed button */}
      <button
        className="submit-btn"
        disabled={!canProceed || isLoading}
        onClick={canProceedToPayment ? onNext : handleNext}
      >
        <span className="shimmer" />
        {isLoading ? 'Loading...' : canProceedToPayment ? 'Proceed to Payment →' : 'Next →'}
      </button>
      <p className="dna-switch-row mt-4!">
        New to Doctors Alliance?{" "}
        <button className="dna-switch-btn" type="button" onClick={() => setShowPayment(false)}>
          Register Here
        </button>
      </p>
       <p className="dna-switch-row mt-2!">
          Already registered?{" "}
          <button className="dna-switch-btn" type="button" onClick={() => navigate("/login")}>
            Sign In
          </button>
      </p>
      </div>
    </div>
  );
}

/* ─── Panel 1: Payment Details ─── */
function PaymentPanel({ onSubmit }) {
  const [file, setFile] = useState(null);
  const [paymentRefId, setPaymentId] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef();

  const {mutate : paymentDetails } = useUpdatePaymentDetails();

  const handleFile = (e) => {
    const f = e.target.files?.[0];
    if (f) setFile(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f) setFile(f);
  };

  const canSubmit = file && paymentRefId.trim().length > 0;

  const handleSubmit = () => {
    if (canSubmit) {
      const formData = new FormData();
      formData.append('paymentRefId', paymentRefId);
      formData.append('paymentRefImg', file);
      onSubmit(formData);
    }
  };

  return (
    <div className="popup-panel">

      {/* Header */}
      <div className="popup-header">
        
        <div>
          <div className="popup-title">Payment Details</div>
          <div className="popup-subtitle">Complete your payment verification</div>
        </div>
      </div>

      <div className="paymentsection">
      {/* QR Code */}
      <div className="qr-code-section">
        <div className="section-label">Scan QR Code for Payment</div>
        <div className="qr-code-container">
          <img 
            src="/src/assets/qr-code.jpeg" 
            alt="Payment QR Code"
            className="qr-code-image"
          />
        </div>
      </div>

      {/* Upload screenshot */}
      <div className="section-label">Upload Payment Screenshot</div>
      <div
        className={`screenshot-upload-zone ${dragOver ? "screenshot-upload-zone--dragging" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <input type="file" accept="image/*" onChange={handleFile} ref={fileRef} className="screenshot-upload-input" />
        <div className="screenshot-upload-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 15V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M17 8L12 3L7 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 3V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        {!file ? (
          <>
            <div className="screenshot-upload-content">
              <div className="screenshot-upload-title">Drop your payment screenshot here</div>
            </div>
          </>
        ) : (
          <>
            <div className="screenshot-upload-success">
              ✓ Screenshot uploaded successfully
            </div>
            <div className="screenshot-preview">
              <span className="screenshot-preview-icon">📎</span>
              <span className="screenshot-preview-name">{file.name}</span>
              <span className="screenshot-preview-size">
                ({(file.size / 1024).toFixed(1)} KB)
              </span>
            </div>
          </>
        )}
      </div>
      

      {/* Payment ID input */}
      <div className="field-wrap">
        <label className="field-label">Add Payment ID</label>
        <input
          className="field-input"
          type="text"
          placeholder="e.g. TXN8472910XYZ"
          value={paymentRefId}
          onChange={(e) => setPaymentId(e.target.value)}
        />
      </div>

      {/* Submit */}
      <button
        className="submit-btn"
        disabled={!canSubmit}
        onClick={handleSubmit}
      >
        <span className="shimmer" />
        Submit Payment →
      </button>
      </div>
    </div>
  );
}

/* ─── Panel 2: Waiting Screen ─── */
function WaitPanel() {
  return (
    <div className="popup-panel wait-panel">
      <div className="wait-badge">Processing</div>

      <div className="orbit-loader">
        <div className="orbit-ring" />
        <div className="orbit-ring" />
        <div className="orbit-core" />
      </div>

      <div className="wait-heading">
        Please wait while Admin<br />checks your payment
      </div>

      <div className="wait-body">
        Our team is reviewing your payment details.
        Once verified, you'll receive a{" "}
        <strong>confirmation message</strong> from us.
        This usually takes a few minutes.
      </div>

      <div className="progress-bar-wrap">
        <div className="progress-bar-fill" />
      </div>

      <div className="wait-steps">
        <div className="step-dot active" />
        <div className="step-dot active" />
        <div className="step-dot" />
        <div className="step-dot" />
      </div>
    </div>
  );
}

/* ─── Main Popup ─── */
function PaymentPopup({ onClose ,setShowPayment}) {
  const [submitted, setSubmitted] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const [email, setEmail] = useState("");
  const { mutate: paymentDetails } = useUpdatePaymentDetails();
  const { authUser, fromrequest } = useAuth();
  const userId = authUser?._id || authUser?.userId; // Handle both _id and userId from API response
  
  console.log("authUSer", authUser);
  console.log("fromrequest", fromrequest);
  console.log("userId", userId);

  // Check if we need to show email input first
  React.useEffect(() => {
    if (fromrequest === true) {
      setShowEmail(true);
    }
  }, [fromrequest]);

  const handleSubmit = (paymentData) => {
    paymentDetails(
      { userId, body: paymentData },
      {
        onSuccess: () => {
          setSubmitted(true);
        },
        onError: (error) => {
          console.error('Payment submission failed:', error);
          // Handle error if needed
        }
      }
    );
  };

  const handleEmailNext = () => {
    setShowEmail(false);
  };

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="popup-track">
        <button className="close-btn" onClick={onClose} aria-label="Close">✕</button>
        <div className={`popup-slides ${submitted ? "slide-right" : ""}`}>
          {showEmail && fromrequest === true ? (
            <EmailPanel 
            onNext={handleEmailNext} 
            email={email} 
            setEmail={setEmail} 
            setShowPayment={setShowPayment}
            />
          ) : (
            <PaymentPanel onSubmit={handleSubmit} />
          )}
          <WaitPanel />
        </div>
      </div>
    </div>
  );
}

export default PaymentPopup;
