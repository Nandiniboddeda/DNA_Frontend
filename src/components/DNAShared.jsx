// DNAShared.jsx — shared components used by both DNALogin and DNARegister

import { useState } from "react";
import { Lock, Stethoscope, Eye, EyeOff, Activity, ClipboardPlus } from "lucide-react";
import DNALogo from "./doctorDashboard/Common/DNALogo";

/* ── SVG medical decorations ── */
export const MedicalBg = () => (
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

/* ── Left branding panel (shared) ── */
export const DNALeftPanel = () => (
  <div className="dna-left">
    <MedicalBg />
    <div className="dna-logo">
      <div className="dna-logo-box bg-white">
              <DNALogo size={70}/>

        {/* <span className="dna-logo-abbr">DNA</span>
        <span className="dna-logo-sub">DOCTORS<br />NETWORK</span> */}
      </div>
      <div className="dna-logo-text">
        <h3>Doctors Network Alliance</h3>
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
);

/* ── Reusable controlled text input ── */
export const InputField = ({ label, icon: Icon, type = "text", placeholder, name, value, onChange, error, inputClass = "",note }) => (
  <div className="dna-field">
    <div className="flex flex-col">
      <label>{label}</label>
    {note&&<p className="note text-sm text-gray-400 h-3">{note}</p>}
    </div>
    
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
export const PasswordField = ({ label, placeholder, name, value, onChange, error }) => {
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
export const CtaButton = ({ children, onClick, disabled }) => (
  <button className="dna-cta" type="button" onClick={onClick} disabled={disabled}>
    {children}
  </button>
);

/* ── Divider ── */
export const Divider = () => (
  <div className="dna-divider">
    <div className="dna-divider-line" />
    <Stethoscope size={13} strokeWidth={1.5} />
    <div className="dna-divider-line" />
  </div>
);
