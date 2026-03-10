import { useState, useEffect } from "react";
import {
  Mail, Lock, Eye, EyeOff, Phone, User, Stethoscope,
  X, ArrowRight, ChevronLeft, Activity, ClipboardPlus,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import PaymentPopup from "./admindashboard/events/PaymentPopup";
import "./DNALogin.css";
import { IoMdClose, IoMdCloseCircle } from "react-icons/io";

/* ── SVG medical decorations ── */
const MedicalBg = () => (
  <svg className="dna-medical-bg" viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice">
    <rect x="288" y="55"  width="12" height="38" rx="3" fill="white"/>
    <rect x="275" y="68"  width="38" height="12" rx="3" fill="white"/>
    <rect x="285" y="340" width="64" height="80" rx="5" fill="none" stroke="white" strokeWidth="1.8"/>
    <rect x="302" y="332" width="30" height="12" rx="3" fill="none" stroke="white" strokeWidth="1.8"/>
    <line x1="299" y1="368" x2="337" y2="368" stroke="white" strokeWidth="1.4"/>
    <line x1="299" y1="382" x2="337" y2="382" stroke="white" strokeWidth="1.4"/>
    <line x1="299" y1="396" x2="322" y2="396" stroke="white" strokeWidth="1.4"/>
    <circle cx="200" cy="220" r="130" fill="none" stroke="white" strokeWidth="0.7" strokeDasharray="5 10"/>
    <circle cx="200" cy="220" r="180" fill="none" stroke="white" strokeWidth="0.4" strokeDasharray="2 14"/>
  </svg>
);

/* ── Reusable controlled text input ── */
const InputField = ({ label, icon: Icon, type = "text", placeholder, name, value, onChange, error, inputClass = "" }) => (
  <div className="dna-field">
    <label>{label}</label>
    <div className="dna-input-wrap">
      <span className="dna-input-icon">
        <Icon size={14} strokeWidth={1.8} />
      </span>
      <input
        type={type}
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={onChange}
        className={`dna-input ${inputClass} ${error ? "dna-input--error" : ""}`}
      />
    </div>
    {error && <span className="dna-error-msg">{error}</span>}
  </div>
);

/* ── Controlled password field ── */
const PasswordField = ({ label, placeholder, name, value, onChange, error }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="dna-field">
      <label>{label}</label>
      <div className="dna-input-wrap">
        <span className="dna-input-icon">
          <Lock size={14} strokeWidth={1.8} />
        </span>
        <input
          type={show ? "text" : "password"}
          placeholder={placeholder}
          name={name}
          value={value}
          onChange={onChange}
          className={`dna-input dna-input--pr ${error ? "dna-input--error" : ""}`}
        />
        <button className="dna-eye-btn" type="button" onClick={() => setShow(s => !s)}>
          {show ? <EyeOff size={15} strokeWidth={1.8} /> : <Eye size={15} strokeWidth={1.8} />}
        </button>
      </div>
      {error && <span className="dna-error-msg">{error}</span>}
    </div>
  );
};

/* ── CTA Button ── */
const CtaButton = ({ children, onClick, disabled }) => (
  <button className="dna-cta" type="button" onClick={onClick} disabled={disabled}>
    {children}
  </button>
);

/* ── Divider ── */
const Divider = () => (
  <div className="dna-divider">
    <div className="dna-divider-line" />
    <Stethoscope size={13} strokeWidth={1.5} />
    <div className="dna-divider-line" />
  </div>
);

/* ── Tab bar ── */
const TabBar = ({ isLogin, onSwitch, dark }) => (
  <div className={`dna-tabs ${dark ? "dna-tabs--dark" : "dna-tabs--light"}`}>
    {[["Login", true], ["Register", false]].map(([label, forLogin]) => (
      <button
        key={label}
        className={`dna-tab ${isLogin === forLogin ? "active" : ""}`}
        onClick={() => onSwitch(forLogin)}
        type="button"
      >
        {label}
      </button>
    ))}
  </div>
);

/* ════════════════════════════════════════ */
export default function DNAAuthPopup({ onClose }) {
  const { login, register, forgotPassword, verifyOTP, resetPassword, setfromrequest } = useAuth();
  const navigate = useNavigate();

  /* ── UI state ── */
  const [isLogin,       setIsLogin]       = useState(true);
  const [animating,     setAnimating]     = useState(false);
  const [visible,       setVisible]       = useState(false);
  const [isLoading,     setIsLoading]     = useState(false);

  /* ── Sub-view state ── */
  // "main" | "forgot-email" | "forgot-otp" | "forgot-reset" | "payment"
  const [subView, setSubView] = useState("main");

  /* ── Login form ── */
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [loginErrors, setLoginErrors] = useState({});

  /* ── Register form ── */
  const [regData, setRegData] = useState({
    fullName: "", email: "", password: "", confirmPassword: "", phoneNo: "", designation: "",
  });
  const [regErrors, setRegErrors] = useState({});

  /* ── Forgot password ── */
  const [forgotEmail,  setForgotEmail]  = useState("");
  const [otpValue,     setOtpValue]     = useState("");
  const [otpError,     setOtpError]     = useState("");
  const [newPass,      setNewPass]      = useState({ newPassword: "", confirmPassword: "" });
  const [newPassErrors, setNewPassErrors] = useState({});

  useEffect(() => { setTimeout(() => setVisible(true), 60); }, []);

  /* ── Tab switch ── */
  const switchTab = (toLogin) => {
    if (toLogin === isLogin) return;
    setAnimating(true);
    setTimeout(() => {
      setIsLogin(toLogin);
      setSubView("main");
      setLoginErrors({});
      setRegErrors({});
      setAnimating(false);
    }, 280);
  };

  /* ── Login handlers ── */
  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData(p => ({ ...p, [name]: value }));
    if (loginErrors[name]) setLoginErrors(p => ({ ...p, [name]: "" }));
  };

  const validateLogin = () => {
    const errors = {};
    if (!loginData.email.trim()) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(loginData.email)) errors.email = "Email is invalid";
    if (!loginData.password) errors.password = "Password is required";
    setLoginErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleLoginSubmit = async () => {
    if (!validateLogin()) return;
    setIsLoading(true);
    try {
      await login(loginData, "login");
      navigate("/dashboard");
    } catch {
      setLoginErrors({ general: "Invalid email or password. Please check your credentials." });
    } finally {
      setIsLoading(false);
    }
  };

  /* ── Register handlers ── */
  const handleRegChange = (e) => {
    const { name, value } = e.target;
    setRegData(p => ({ ...p, [name]: value }));
    if (regErrors[name]) setRegErrors(p => ({ ...p, [name]: "" }));
  };

  const validateRegister = () => {
    const errors = {};
    if (!regData.fullName.trim())       errors.fullName    = "Full Name is required";
    if (!regData.email.trim())          errors.email       = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(regData.email)) errors.email = "Email is invalid";
    if (!regData.password)              errors.password    = "Password is required";
    else if (regData.password.length < 8) errors.password  = "Password must be at least 8 characters";
    if (!regData.confirmPassword)       errors.confirmPassword = "Please confirm your password";
    else if (regData.password !== regData.confirmPassword) errors.confirmPassword = "Passwords do not match";
    if (!regData.phoneNo.trim())        errors.phoneNo     = "Phone number is required";
    else if (!/^\d{10}$/.test(regData.phoneNo.replace(/\s/g, ""))) errors.phoneNo = "Phone number must be 10 digits";
    if (!regData.designation.trim())    errors.designation = "Designation is required";
    setRegErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleRegisterSubmit = async () => {
    if (!validateRegister()) return;
    setIsLoading(true);
    try {
      await register(regData);
      setSubView("payment");
    } catch (error) {
      console.error("Registration failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  /* ── Forgot password handlers ── */
  const handleForgotSubmit = async () => {
    if (!forgotEmail.trim() || !/\S+@\S+\.\S+/.test(forgotEmail)) return;
    try {
      await forgotPassword({ email: forgotEmail });
      setSubView("forgot-otp");
    } catch {}
  };

  const handleOtpSubmit = async () => {
    if (!/^\d{6}$/.test(otpValue)) { setOtpError("OTP must be 6 digits"); return; }
    try {
      await verifyOTP({ email: forgotEmail, otp: otpValue });
      setSubView("forgot-reset");
    } catch {}
  };

  const handleResetSubmit = async () => {
    const errors = {};
    if (!newPass.newPassword || newPass.newPassword.length < 6) errors.newPassword = "Min. 6 characters";
    if (newPass.newPassword !== newPass.confirmPassword) errors.confirmPassword = "Passwords do not match";
    setNewPassErrors(errors);
    if (Object.keys(errors).length) return;
    try {
      await resetPassword({ email: forgotEmail, newPassword: newPass.newPassword });
      resetForgotFlow();
    } catch {}
  };

  const resetForgotFlow = () => {
    setForgotEmail(""); setOtpValue(""); setOtpError("");
    setNewPass({ newPassword: "", confirmPassword: "" }); setNewPassErrors({});
    setSubView("main");
  };

  /* ── Payment popup close ── */
  const handlePaymentClose = () => {
    setfromrequest(null);
    setSubView("main");
    if (onClose) onClose();
  };

  /* ── Close entire popup ── */
  const handleClose = () => {
    if (onClose) onClose();
    else window.location.href = "https://dev.dna.mba/";
  };

  /* ── Payment popup (replaces entire card) ── */
  if (subView === "payment") {
    return <PaymentPopup onClose={handlePaymentClose} switchTab={switchTab} subView={subView} setSubView={setSubView}/>;
  }



  const isForgot = subView.startsWith("forgot");

  function onKeyDownHandle(e){
    // e.preventDefault();
    if(e.keyCode===13){

      isLogin?handleLoginSubmit():handleRegisterSubmit();
    }
  }

  return (
    <div className={`dna-overlay ${visible ? "visible" : ""}`} onKeyDown={onKeyDownHandle}>
      <div className={`dna-card ${visible ? "visible" : ""}`}>

        {/* ══ LEFT RED PANEL ══ */}
        <div className="dna-left">
          <MedicalBg />
          <div className="dna-logo">
            <div className="dna-logo-box">
              <span className="dna-logo-abbr">DNA</span>
              <span className="dna-logo-sub">DOCTORS<br />NETWORK</span>
            </div>
            <div className="dna-logo-text">
              <h3>Doctors Alliance Network</h3>
              <p>Transforming Healthcare Collaboration</p>
            </div>
          </div>

          <div className="dna-hero-login">
            <p className="dna-hero-login-line dna-hero-login-line--solid">Doctors</p>
            <p className="dna-hero-login-line dna-hero-login-line--outline">Network</p>
            <p className="dna-hero-login-line dna-hero-login-line--italic">Alliance</p>
            <p className="dna-hero-login-desc">
              Access your doctor network and connect with healthcare professionals worldwide
            </p>
            <div className="dna-features">
              {[
                [Activity,      "Live Dashboard"],
                [ClipboardPlus, "Share Knowledge"],
              ].map(([Icon, text]) => (
                <div className="dna-feature-item" key={text}>
                  <Icon size={13} strokeWidth={1.8} />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ══ RIGHT WHITE PANEL ══ */}
        <div className="dna-right">
          <div className="dna-top-bar" />

          <button className="border-none! absolute!  right-4 top-3" type="button" aria-label="Close" onClick={handleClose}>
            <IoMdCloseCircle className="text-[red]! h-7! w-7! "/>
          </button>

          {/* Mobile tab strip — hide on forgot views */}
          {!isForgot && (
            <div className="dna-mobile-tabs">
              <TabBar isLogin={isLogin} onSwitch={switchTab} dark={false} />
            </div>
          )}

          {/* Animated form area */}
          <div className={`dna-form-area ${animating ? "animating" : ""}`}>

            {/* ══ FORGOT: EMAIL ══ */}
            {subView === "forgot-email" && (
              <div className="dna-forgot-panel">
                <div className="dna-forgot-icon"><Lock size={22} strokeWidth={1.6} /></div>
                <div>
                  <h2>Reset <em>Password</em></h2>
                  <p>Enter your registered email and we'll send an OTP.</p>
                </div>
                <Divider />
                <div className="dna-field">
                  <label>Email Address</label>
                  <div className="dna-input-wrap">
                    <span className="dna-input-icon"><Mail size={14} strokeWidth={1.8} /></span>
                    <input
                      type="email"
                      placeholder="your@registered.email"
                      value={forgotEmail}
                      onChange={e => setForgotEmail(e.target.value)}
                      className="dna-input"
                    />
                  </div>
                </div>
                <CtaButton onClick={handleForgotSubmit}>
                  Send OTP <ArrowRight size={16} strokeWidth={2.2} />
                </CtaButton>
                <p className="dna-switch-row">
                      <button className="dna-switch-btn" type="button" onClick={resetForgotFlow}>
                          Back to Login                     
                      </button>
                </p>
                
              </div>
            )}

            {/* ══ FORGOT: OTP ══ */}
            {subView === "forgot-otp" && (
              <div className="dna-forgot-panel">
                <div className="dna-forgot-icon"><Lock size={22} strokeWidth={1.6} /></div>
                <div>
                  <h2>Verify <em>OTP</em></h2>
                  <p>Enter the 6-digit OTP sent to your email.</p>
                </div>
                <Divider />
                <div className="dna-field">
                  <label>Enter OTP</label>
                  <div className="dna-input-wrap">
                    <span className="dna-input-icon"><Lock size={14} strokeWidth={1.8} /></span>
                    <input
                      type="text"
                      placeholder="6-digit OTP"
                      value={otpValue}
                      maxLength={6}
                      onChange={e => { setOtpValue(e.target.value); setOtpError(""); }}
                      className={`dna-input ${otpError ? "dna-input--error" : ""}`}
                    />
                  </div>
                  {otpError && <span className="dna-error-msg">{otpError}</span>}
                </div>
                <CtaButton onClick={handleOtpSubmit}>
                  Verify OTP <ArrowRight size={16} strokeWidth={2.2} />
                </CtaButton>
                <p className="dna-switch-row">
                      <button className="dna-switch-btn" type="button" onClick={resetForgotFlow}>
                          Back to Login                     
                       </button>
                </p>
              </div>
            )}

            {/* ══ FORGOT: RESET PASSWORD ══ */}
            {subView === "forgot-reset" && (
              <div className="dna-forgot-panel">
                <div className="dna-forgot-icon"><Lock size={22} strokeWidth={1.6} /></div>
                <div>
                  <h2>New <em>Password</em></h2>
                  <p>Create your new password below.</p>
                </div>
                <Divider />
                <PasswordField
                  label="New Password"
                  placeholder="Min. 6 characters"
                  name="newPassword"
                  value={newPass.newPassword}
                  onChange={e => setNewPass(p => ({ ...p, newPassword: e.target.value }))}
                  error={newPassErrors.newPassword}
                />
                <PasswordField
                  label="Confirm Password"
                  placeholder="Re-enter new password"
                  name="confirmPassword"
                  value={newPass.confirmPassword}
                  onChange={e => setNewPass(p => ({ ...p, confirmPassword: e.target.value }))}
                  error={newPassErrors.confirmPassword}
                />
                <CtaButton onClick={handleResetSubmit}>
                  Reset Password <ArrowRight size={16} strokeWidth={2.2} />
                </CtaButton>
               <p className="dna-switch-row">
                      <button className="dna-switch-btn" type="button" onClick={resetForgotFlow}>
                          Back to Login                     
                       </button>
                </p>
              </div>
            )}

            {/* ══ MAIN: LOGIN / REGISTER ══ */}
            {subView === "main" && (
              <>
                <div className="dna-heading">
                  {isLogin ? (
                    <>
                      <h2>Welcome <em>back,</em></h2>
                      <h2>Doctor.</h2>
                      <p>Sign in to your DNA practitioner dashboard</p>
                    </>
                  ) : (
                    <>
                      <h2 className="register-title">Join the <em>Alliance.</em></h2>
                      <p>Register your practitioner account today</p>
                    </>
                  )}
                </div>

                <Divider />

                {/* ── LOGIN FIELDS ── */}
                {isLogin ? (
                  <div className="dna-fields">
                    {loginErrors.general && (
                      <div className="dna-general-error">{loginErrors.general}</div>
                    )}

                    <InputField
                      label="Email Address"
                      icon={Mail}
                      type="email"
                      placeholder="doctor@dnanetwork.org"
                      name="email"
                      value={loginData.email}
                      onChange={handleLoginChange}
                      error={loginErrors.email}
                    />
                    <PasswordField
                      label="Password"
                      placeholder="Enter your password"
                      name="password"
                      value={loginData.password}
                      onChange={handleLoginChange}
                      error={loginErrors.password}
                    />

                    <button
                      className="dna-forgot-link"
                      type="button"
                      onClick={() => setSubView("forgot-email")}
                    >
                      Forgot password?
                    </button>

                    <CtaButton onClick={handleLoginSubmit} disabled={isLoading}>
                      {isLoading ? "Signing in…" : <>Sign In to Portal <ArrowRight size={16} strokeWidth={2.2} /></>}
                    </CtaButton>

                    <p className="dna-switch-row">
                      New to Doctors Alliance?{" "}
                      <button className="dna-switch-btn" type="button" onClick={() => switchTab(false)}>
                        Register Here
                      </button>
                    </p>
                  </div>

                ) : (
                  /* ── REGISTER FIELDS ── */
                  <div className="dna-fields dna-fields--register">
                    <div className="dna-grid-2">
                      <InputField
                        label="Full Name"   icon={User}        placeholder="Dr. Full Name"
                        name="fullName"     value={regData.fullName}  onChange={handleRegChange} error={regErrors.fullName}
                      />
                      <InputField
                        label="Designation" icon={Stethoscope} placeholder="e.g. Cardiologist"
                        name="designation"  value={regData.designation} onChange={handleRegChange} error={regErrors.designation}
                      />
                    </div>

                    <InputField
                      label="Email Address" icon={Mail}  type="email" placeholder="your@email.com"
                      name="email"          value={regData.email}   onChange={handleRegChange} error={regErrors.email}
                    />
                    <InputField
                      label="Phone Number"  icon={Phone} type="tel"   placeholder="10-digit number"
                      name="phoneNo"        value={regData.phoneNo} onChange={handleRegChange} error={regErrors.phoneNo}
                    />

                    <div className="dna-grid-2">
                      <PasswordField
                        label="Password"         placeholder="Min. 8 chars"
                        name="password"          value={regData.password}        onChange={handleRegChange} error={regErrors.password}
                      />
                      <PasswordField
                        label="Confirm Password" placeholder="Re-enter"
                        name="confirmPassword"   value={regData.confirmPassword} onChange={handleRegChange} error={regErrors.confirmPassword}
                      />
                    </div>

                    {/* "Already registered? Open Payment" shortcut */}
                    

                    <CtaButton onClick={handleRegisterSubmit} disabled={isLoading}>
                      {isLoading ? "Registering…" : <>Create Account <ArrowRight size={16} strokeWidth={2.2} /></>}
                    </CtaButton>

                    <p className="dna-switch-row">
                      Already registered?{" "}
                      <button className="dna-switch-btn" type="button" onClick={() => switchTab(true)}>
                        Sign In
                      </button>
                    </p>

                    <p className="dna-switch-row" style={{ marginBottom: 0 }}>
                      Payment Pending?{" "}
                      <button
                        className="dna-switch-btn"
                        type="button"
                        onClick={() => { setfromrequest(true); setSubView("payment"); }}
                      >
                        Open Payment
                      </button>
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}