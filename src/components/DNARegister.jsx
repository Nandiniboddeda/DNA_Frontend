// DNARegister.jsx — Register page
// Route: /register

import { useState, useEffect } from "react";
import { Mail, Phone, User, Stethoscope, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { IoMdCloseCircle } from "react-icons/io";
import { DNALeftPanel, InputField, PasswordField, CtaButton, Divider } from "./DNAShared";
import PaymentPopup from "./admindashboard/events/PaymentPopup";
import "./DNALogin.css";
import { useAuthCheck } from "../api/hooks";
import { useAppNavigate } from "../helpers/navigateHelper";

export default function DNARegister({ onClose }) {
  const { register, setfromrequest } = useAuth();
  const navigate = useAppNavigate();

  const [visible,      setVisible]      = useState(false);
  const [isLoading,    setIsLoading]    = useState(false);
  const [showPayment,  setShowPayment]  = useState(false);


  const{data}=useAuthCheck()
  if(data?.message==="Authorization Successfull"){
      navigate("/dashboard")
  }
  // console.log("dataaa in login",data)

  /* ── Register form ── */
  const [regData, setRegData] = useState({
    fullName: "", email: "", password: "", confirmPassword: "", phoneNo: "", designation: "",
  });
  const [regErrors, setRegErrors] = useState({});

  useEffect(() => { setTimeout(() => setVisible(true), 60); }, []);

  /* ── Handlers ── */
  const handleRegChange = (e) => {
    const { name, value } = e.target;
    setRegData(p => ({ ...p, [name]: value }));
    if (regErrors[name]) setRegErrors(p => ({ ...p, [name]: "" }));
  };

  const validateRegister = () => {
    const errors = {};
    if (!regData.fullName.trim())                              errors.fullName        = "Full Name is required";
    if (!regData.email.trim())                                 errors.email           = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(regData.email))             errors.email           = "Email is invalid";
    if (!regData.password)                                     errors.password        = "Password is required";
    else if (regData.password.length < 8)                      errors.password        = "Password must be at least 8 characters";
    if (!regData.confirmPassword)                              errors.confirmPassword = "Please confirm your password";
    else if (regData.password !== regData.confirmPassword)     errors.confirmPassword = "Passwords do not match";
    if (!regData.phoneNo.trim())                               errors.phoneNo         = "Phone number is required";
    else if (!/^\d{10}$/.test(regData.phoneNo.replace(/\s/g, ""))) errors.phoneNo    = "Phone number must be 10 digits";
    if (!regData.designation.trim())                           errors.designation     = "Designation is required";
    setRegErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleRegisterSubmit = async () => {
    if (!validateRegister()) return;
    setIsLoading(true);
    try {
      await register(regData);
      setShowPayment(true);
    } catch (error) {
      console.error("Registration failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePaymentClose = () => {
    setfromrequest(null);
    setShowPayment(false);
    if (onClose) onClose();
    else navigate("/");
  };

  const handleClose = () => {
    if (onClose) onClose();
    else window.location.href = "https://dev.dna.mba/";
  };

  const onKeyDown = (e) => {
    if (e.keyCode === 13) handleRegisterSubmit();
  };

  /* ── Payment popup takes over the whole screen ── */
  if (showPayment) {
    return <PaymentPopup onClose={handlePaymentClose} setShowPayment={setShowPayment}/>;
  }

  return (
    <div className={`dna-overlay ${visible ? "visible" : ""} `} onKeyDown={onKeyDown}>
      <div className={`dna-card ${visible ? "visible" : ""} overflow-scroll!` }>

        {/* ══ LEFT BRANDING PANEL ══ */}
        <DNALeftPanel />

        {/* ══ RIGHT FORM PANEL ══ */}
        <div className="dna-right">
          {/* <div className="dna-top-bar" /> */}

          <button className="border-none! absolute! right-4 top-3" type="button" aria-label="Close" onClick={handleClose}>
            <IoMdCloseCircle className="text-red-700 h-7! w-7!" />
          </button>

          {/* Mobile tab strip — navigates to /login */}
          <div className="dna-mobile-tabs">
            <div className="dna-tabs dna-tabs--light">
              <button className="dna-tab" type="button" onClick={() => navigate("/login")}>
                Login
              </button>
              <button className="dna-tab active" type="button">Register</button>
            </div>
          </div>

          <div className="dna-form-area">
            <div className="dna-heading">
              <h2 className="register-title">Join the <em>Alliance.</em></h2>
              <p>Register your account today</p>
            </div>

            <div className="dna-fields dna-fields--register">
              <div className="dna-grid-2">
                <InputField
                  label="Full Name"    icon={User}        placeholder="Full Name"  note="Dont include Dr in name"
                  name="fullName"      value={regData.fullName}     onChange={handleRegChange} error={regErrors.fullName}
                />
                <InputField
                  label="Designation" icon={Stethoscope} placeholder="e.g. Cardiologist"
                  name="designation"  value={regData.designation}  onChange={handleRegChange} error={regErrors.designation}
                />
              </div>

              <InputField
                label="Email Address" icon={Mail}  type="email" placeholder="your@email.com"
                name="email"          value={regData.email}    onChange={handleRegChange} error={regErrors.email}
              />
              <InputField
                label="Phone Number"  icon={Phone} type="tel"   placeholder="10-digit number"
                name="phoneNo"        value={regData.phoneNo}  onChange={handleRegChange} error={regErrors.phoneNo}
              />

              <div className="dna-grid-2">
                <PasswordField
                  label="Password"         placeholder="Min. 8 chars"
                  name="password"          value={regData.password}
                  onChange={handleRegChange} error={regErrors.password}
                />
                <PasswordField
                  label="Confirm Password" placeholder="Re-enter"
                  name="confirmPassword"   value={regData.confirmPassword}
                  onChange={handleRegChange} error={regErrors.confirmPassword}
                />
              </div>

              <CtaButton onClick={handleRegisterSubmit} disabled={isLoading}>
                {isLoading
                  ? "Registering…"
                  : <> Create Account <ArrowRight size={16} strokeWidth={2.2} /></>
                }
              </CtaButton>

              <p className="dna-switch-row">
                Already registered?{" "}
                <button className="dna-switch-btn" type="button" onClick={() => navigate("/login")}>
                  Sign In
                </button>
              </p>

              <p className="dna-switch-row">
                Payment Pending?{" "}
                <button
                  className="dna-switch-btn"
                  type="button"
                  onClick={() => { setfromrequest(true); setShowPayment(true); }}
                >
                  Open Payment
                </button>
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
