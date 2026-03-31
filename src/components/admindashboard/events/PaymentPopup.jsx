import React, { useState, useRef } from "react";
import { useUpdatePaymentDetails, useGetUserDetails } from "../../../api/hooks";
import "./PaymentPopup.css";
import { useAuth } from "../../../context/AuthContext";
import { LoaderIcon } from "../../icons/Loader";
import paymentQr from "../../../assets/paymentQR.png" 


/* ─── Step Indicator ─── */
function StepIndicator({ currentStep }) {
  const steps = ["Email", "Payment", "Verify"];
  return (
    <div className="step-indicator">
      {steps.map((label, i) => (
        <React.Fragment key={i}>
          <div className={`step-item ${currentStep === i ? "active" : currentStep > i ? "done" : ""}`}>
            <div className="step-circle">
              {currentStep > i ? (
                <svg viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              ) : (
                <span>{i + 1}</span>
              )}
            </div>
            <span className="step-label">{label}</span>
          </div>
          {i < steps.length - 1 && <div className={`step-line ${currentStep > i ? "filled" : ""}`} />}
        </React.Fragment>
      ))}
    </div>
  );
}
import { useNavigate } from "react-router-dom";
import { useAppNavigate } from "../../../helpers/navigateHelper";

/* ─── Email Input Panel ─── */
function EmailPanel({ onNext, email, setEmail ,setShowPayment}) {
  const { setAuthUser } = useAuth();
  const { data: userDetails, isLoading, error, refetch } = useGetUserDetails(email);

  const canProceed = email.trim().length > 0 && email.includes("@");
  const navigate=useAppNavigate();

  React.useEffect(() => {
    if (userDetails?.success && userDetails?.data) {
      setAuthUser(userDetails.data);
    }
  }, [userDetails, setAuthUser]);

  React.useEffect(() => {
    if (error) console.error("Failed to get user details:", error);
  }, [error]);

  const handleNext = async () => {
    if (!canProceed) return;
    await refetch();
  };

  const canProceedToPayment = userDetails?.success && userDetails?.data;

  return (
    <div className="panel email-panel">
      <div className="panel-eyebrow">Step 1 of 3</div>
      <h2 className="panel-title">Enter your email</h2>
      <p className="panel-subtitle">We'll look up your account to get started</p>

      <div className="field-group">
        <label className="field-label">Email Address</label>
        <div className="input-wrapper">
          <svg className="input-icon" viewBox="0 0 24 24" fill="none">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="1.5"/>
            <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
          <input
            className="field-input-pay"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (canProceedToPayment ? onNext() : handleNext())}
          />
        </div>
      </div>

      {canProceedToPayment && (
        <div className="user-found-badge">
          <span className="badge-dot" />
          <span>Found: <strong>{userDetails.data.fullName}</strong></span>
        </div>
      )}

      {error && (
        <div className="error-badge">
          <span>⚠</span>
          <span>Could not find account. Please check your email.</span>
        </div>
      )}

      <button
        className="action-btn-css"
        disabled={!canProceed || isLoading}
        onClick={canProceedToPayment ? onNext : handleNext}
      >
        {isLoading ? (
          <span className="btn-loader" />
        ) : canProceedToPayment ? (
          <>Continue to Payment <span className="btn-arrow">→</span></>
        ) : (
          <>Look up account <span className="btn-arrow">→</span></>
        )}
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
  );
}

/* ─── Payment Details Panel ─── */
function PaymentPanel({ onSubmit, ispaymentLoading }) {
  const [file, setFile] = useState(null);
  const [paymentRefId, setPaymentId] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef();

  const handleFile = (e) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
    }
  };

  const handleFileRemove = () => {
    setFile(null);
    if (fileRef.current) {
      fileRef.current.value = '';
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f) setFile(f);
  };

  const canSubmit = file && paymentRefId.trim().length > 0;

  const handleSubmit = () => {
    if (!canSubmit) return;
    const formData = new FormData();
    formData.append("paymentRefId", paymentRefId);
    formData.append("paymentRefImg", file);
    onSubmit(formData);
  };

  return (
    <div className="panel payment-panel">
      <div className="panel-eyebrow">Step 2 of 3</div>
      <h2 className="panel-title">Complete payment</h2>
      <p className="panel-subtitle">Scan the QR code and upload your receipt</p>

      {/* QR Code */}
      <div className="qr-section">
        <div className="qr-label">
          <svg viewBox="0 0 24 24" fill="none" width="14" height="14">
            <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5"/>
            <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5"/>
            <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z" fill="currentColor"/>
          </svg>
          Scan to pay
        </div>
        <div className="qr-frame flex flex-col gap-2">
          <img src={paymentQr} alt="Payment QR Code" className="qr-image" />
          <a href="upi://pay?pa=healt77994816@barodampay&pn=HEALTH%20HUB%20MEDIA%20PRIVATE%20LIMITED&am=20000&cu=INR&tn=DNA.Mba" className="block md:hidden"><button className="hidden-disktop">Paynow</button></a>
        </div>
      </div>

      {/* Upload */}
      <div className="field-group">
        <label className="field-label">Upload Payment Screenshot</label>
        <div
          className={`drop-zone ${dragOver ? "dragging" : ""} ${file ? "has-file" : ""}`}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
        >
          <input type="file" accept="image/*" onChange={handleFile} ref={fileRef} className="drop-input" onClick={(e) => e.stopPropagation()}/>
          {!file ? (
            <div className="drop-content">
              <div className="drop-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <polyline points="17 8 12 3 7 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="12" y1="3" x2="12" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="drop-text">
                <span className="drop-title">Drop screenshot here</span>
                <span className="drop-hint">or click to browse</span>
              </div>
            </div>
          ) : (
            <div className="file-preview">
              <div className="file-icon">✓</div>
              <div className="file-info">
                <span className="file-name">{file.name}</span>
                <span className="file-size">{(file.size / 1024).toFixed(1)} KB</span>
              </div>
              <button className="file-remove" onClick={(e) => { e.stopPropagation(); handleFileRemove(); }}>✕</button>
            </div>
          )}
        </div>
      </div>

      {/* Payment ID */}
      <div className="field-group">
        <label className="field-label">Payment Reference ID</label>
        <div className="input-wrapper">
          <svg className="input-icon" viewBox="0 0 24 24" fill="none">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="currentColor" strokeWidth="1.5"/>
            <rect x="9" y="3" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
          <input
            className="field-input-pay"
            type="text"
            placeholder="e.g. TXN8472910XYZ"
            value={paymentRefId}
            onChange={(e) => setPaymentId(e.target.value)}
          />
        </div>
      </div>

      <button className="action-btn-css" disabled={!canSubmit || ispaymentLoading} onClick={handleSubmit}>
        {ispaymentLoading ? (
          <><LoaderIcon /></>
        ) : (
          <>Submit Payment <span className="btn-arrow">→</span></>
        )}
      </button>
    </div>
  );
}

/* ─── Wait / Processing Panel ─── */
function WaitPanel() {
  return (
    <div className="panel wait-panel">
      <div className="wait-visual">
        <div className="pulse-rings">
          <div className="pulse-ring r1" />
          <div className="pulse-ring r2" />
          <div className="pulse-ring r3" />
        </div>
        <div className="wait-icon-circle">
          <svg viewBox="0 0 24 24" fill="none" width="28" height="28">
            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
      </div>

      <div className="wait-badge-pill">
        <span className="live-dot" />
        Reviewing your payment
      </div>

      <h2 className="wait-title">Payment Under Review</h2>
      <p className="wait-body">
        Your payment is being reviewed by our admin team.
  Once approved, the doctor will be notified via email.
  This usually takes just a few minutes.
      </p>

      <div className="wait-steps-track">
        <div className="track-step done">
          <div className="track-dot" />
          <span>Email verified</span>
        </div>
        <div className="track-connector filled" />
        <div className="track-step done">
          <div className="track-dot" />
          <span>Payment submitted</span>
        </div>
        <div className="track-connector" />
        <div className="track-step pending">
          <div className="track-dot pulse" />
          <span>Admin review</span>
        </div>
        <div className="track-connector" />
        <div className="track-step">
          <div className="track-dot" />
          <span>Confirmed</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Popup ─── */
function PaymentPopup({ onClose ,setShowPayment}) {
  const [step, setStep] = useState(0); // 0 = email, 1 = payment, 2 = wait
  const [email, setEmail] = useState("");
  const { mutate: paymentDetails , isPending: ispaymentLoading} = useUpdatePaymentDetails();
  const { authUser, fromrequest } = useAuth();
  const userId = authUser?._id || authUser?.userId;

  React.useEffect(() => {
    if (fromrequest === true) {
      setStep(0);
    } else {
      setStep(1);
    }
  }, [fromrequest]);

  const handleSubmit = (paymentData) => {
    paymentDetails(
      { userId, body: paymentData },
      {
        onSuccess: () => setStep(2),
        onError: (err) => console.error("Payment submission failed:", err),
      }
    );
  };

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="popup-card">
        {/* Header */}
        <div className="popup-header-pay">
          <div className="brand-mark">
            <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
              <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="brand-name">Payment</span>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Step indicator — hide on wait screen */}
        {step < 2 && <StepIndicator currentStep={step} />}

        {/* Panels — conditional render */}
        <div className="panel-body">
          {step === 0 && (
            <EmailPanel 
            onNext={() => setStep(1)} 
            email={email} 
            setEmail={setEmail} 
            setShowPayment={setShowPayment}
            />
          )}
          {step === 1 && (
            <PaymentPanel onSubmit={handleSubmit} ispaymentLoading={ispaymentLoading} />
          )}
          {step === 2 && (
            <WaitPanel />
          )}
        </div>
      </div>
    </div>
  );
}

export default PaymentPopup;