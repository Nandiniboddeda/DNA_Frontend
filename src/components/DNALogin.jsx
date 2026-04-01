// DNALogin.jsx — Login page (with forgot password flow)
// Route: /login

import { useState, useEffect } from "react";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { IoMdCloseCircle } from "react-icons/io";
import { DNALeftPanel, InputField, PasswordField, CtaButton, Divider } from "./DNAShared";
import "./DNALogin.css";
import { useAuthCheck } from "../api/hooks";
import { useAppNavigate } from "../helpers/navigateHelper";
import { trackActivity } from "../helpers/activityTracker";

// subView: "main" | "forgot-email" | "forgot-otp" | "forgot-reset"
export default function DNALogin({ onClose }) {
  const { login, forgotPassword, verifyOTP, resetPassword } = useAuth();
  const navigate = useAppNavigate();

  const [visible,   setVisible]   = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [subView,   setSubView]   = useState("main");

  /* ── Login form ── */
  const [loginData,   setLoginData]   = useState({ email: "", password: "" });
  const [loginErrors, setLoginErrors] = useState({});

  /* ── Forgot password ── */
  const [forgotEmail,   setForgotEmail]   = useState("");
  const [otpValue,      setOtpValue]      = useState("");
  const [otpError,      setOtpError]      = useState("");
  const [newPass,       setNewPass]       = useState({ newPassword: "", confirmPassword: "" });
  const [newPassErrors, setNewPassErrors] = useState({});

   const{data}=useAuthCheck()
    if(data?.message==="Authorization Successfull"){
        navigate("/dashboard")
    }
    console.log("dataaa in login",data)

  useEffect(() => { setTimeout(() => setVisible(true), 60); }, []);

  /* ── Login handlers ── */
  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData(p => ({ ...p, [name]: value }));
    if (loginErrors[name]) setLoginErrors(p => ({ ...p, [name]: "" }));
  };

  const validateLogin = () => {
    const errors = {};
    if (!loginData.email.trim())                     errors.email    = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(loginData.email)) errors.email    = "Email is invalid";
    if (!loginData.password)                         errors.password = "Password is required";
    setLoginErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleLoginSubmit = async () => {
    if (!validateLogin()) return;
    setIsLoading(true);
    try {
      await login(loginData, "login");
      trackActivity('login', loginData.email);
      navigate("/dashboard");
    } catch(error) {
      console.log("error in dnalogin",error)
      setLoginErrors({ general: error.message||"Invalid email or password. Please check your credentials." });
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
    if (!newPass.newPassword || newPass.newPassword.length < 6) errors.newPassword     = "Min. 6 characters";
    if (newPass.newPassword !== newPass.confirmPassword)        errors.confirmPassword = "Passwords do not match";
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

  const handleClose = () => {
    if (onClose) onClose();
    else window.location.href = "https://dev.dna.mba/";
  };

  const onKeyDown = (e) => {
    if (e.keyCode === 13) handleLoginSubmit();
  };

  const isForgot = subView.startsWith("forgot");

  return (
    <div className={`dna-overlay ${visible ? "visible" : ""}`} onKeyDown={onKeyDown}>
      <div className={`dna-card ${visible ? "visible" : ""}`}>

        {/* ══ LEFT BRANDING PANEL ══ */}
        <DNALeftPanel />

        {/* ══ RIGHT FORM PANEL ══ */}
        <div className="dna-right">
          {/* <div className="dna-top-bar" /> */}

          <button className="border-none! absolute! right-4 top-3" type="button" aria-label="Close" onClick={handleClose}>
            <IoMdCloseCircle className="text-[red]! h-7! w-7!" />
          </button>

          {/* Mobile tab strip — navigates to /register */}
          {!isForgot && (
            <div className="dna-mobile-tabs">
              <div className="dna-tabs dna-tabs--light">
                <button className="dna-tab active" type="button">Login</button>
                <button className="dna-tab" type="button" onClick={() => navigate("/register")}>
                  Register
                </button>
              </div>
            </div>
          )}

          <div className="dna-form-area">

            {/* ── FORGOT: EMAIL ── */}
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
                      type="email" placeholder="your@registered.email"
                      value={forgotEmail} onChange={e => setForgotEmail(e.target.value)}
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

            {/* ── FORGOT: OTP ── */}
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
                      type="text" placeholder="6-digit OTP"
                      value={otpValue} maxLength={6}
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

            {/* ── FORGOT: RESET PASSWORD ── */}
            {subView === "forgot-reset" && (
              <div className="dna-forgot-panel">
                <div className="dna-forgot-icon"><Lock size={22} strokeWidth={1.6} /></div>
                <div>
                  <h2>New <em>Password</em></h2>
                  <p>Create your new password below.</p>
                </div>
                <Divider />
                <PasswordField
                  label="New Password"     placeholder="Min. 6 characters"
                  name="newPassword"       value={newPass.newPassword}
                  onChange={e => setNewPass(p => ({ ...p, newPassword: e.target.value }))}
                  error={newPassErrors.newPassword}
                />
                <PasswordField
                  label="Confirm Password" placeholder="Re-enter new password"
                  name="confirmPassword"   value={newPass.confirmPassword}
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

            {/* ── MAIN: LOGIN FORM ── */}
            {subView === "main" && (
              <>
                <div className="dna-heading">
                  <h2>Welcome <em>back,</em>Doctor.</h2>
                  <p>Sign in to your DNA dashboard</p>
                </div>
                <div className="dna-fields">
                  {loginErrors.general && (
                    <div className="dna-general-error">{loginErrors.general}</div>
                  )}

                  <InputField
                    label="Email Address" icon={Mail} type="email"
                    placeholder="doctor@dnanetwork.org"
                    name="email"          value={loginData.email}
                    onChange={handleLoginChange} error={loginErrors.email}
                  />
                  <PasswordField
                    label="Password"  placeholder="Enter your password"
                    name="password"   value={loginData.password}
                    onChange={handleLoginChange} error={loginErrors.password}
                  />

                  <button className="dna-forgot-link" type="button" onClick={() => setSubView("forgot-email")}>
                    Forgot password?
                  </button>

                  <CtaButton onClick={handleLoginSubmit} disabled={isLoading}>
                    {isLoading
                      ? "Signing in…"
                      : <> Sign In to Portal <ArrowRight size={16} strokeWidth={2.2} /></>
                    }
                  </CtaButton>

                  <p className="dna-switch-row">
                    New to Doctors Alliance?{" "}
                    <button className="dna-switch-btn" type="button" onClick={() => navigate("/register")}>
                      Register Here
                    </button>
                  </p>
                </div>
              </>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
