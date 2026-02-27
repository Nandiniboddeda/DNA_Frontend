import React, { useState, useRef } from "react";
import { useUpdatePaymentDetails, useGetUserDetails } from "../../../api/hooks";
import "./PaymentPopup.css";
import { useAuth } from "../../../context/AuthContext";

/* ─── Email Input Panel ─── */
function EmailPanel({ onNext, email, setEmail }) {
  const { setAuthUser } = useAuth();
  const { data: userDetails, isLoading, error, refetch } = useGetUserDetails(email);
  
  const canProceed = email.trim().length > 0 && email.includes('@');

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
          <div className="qr-code-placeholder">
            <div className="qr-icon">📱</div>
            <div className="qr-text">QR Code</div>
          </div>
        </div>
      </div>

      {/* Upload screenshot */}
      <div className="section-label">Upload Payment Screenshot</div>
      <div
        className={`upload-area ${dragOver ? "drag-over" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <input type="file" accept="image/*" onChange={handleFile} ref={fileRef} />
        <div className="upload-icon-wrap">📤</div>
        {!file ? (
          <>
            <div className="upload-title">Drop screenshot here</div>
            <div className="upload-hint">or click to browse · PNG, JPG, WEBP</div>
          </>
        ) : (
          <>
            <div className="upload-title" style={{ color: "var(--accent2)" }}>
              ✓ Screenshot uploaded
            </div>
            <div className="preview-thumb">
              <span>📎</span>
              <span className="filename">{file.name}</span>
              <span style={{ color: "var(--muted)" }}>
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
function PaymentPopup({ onClose }) {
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
            <EmailPanel onNext={handleEmailNext} email={email} setEmail={setEmail} />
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
