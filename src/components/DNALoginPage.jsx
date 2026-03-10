import { useState } from "react";
import "./DNALogin.css";



/* Stethoscope SVG doodle */
function Stethoscope({ size = 80, alpha = 0.22 }) {
  const s = `rgba(200,0,26,${alpha})`;
  const f = `rgba(200,0,26,${alpha * 0.4})`;
  return (
    <svg width={size} height={size * 1.35} viewBox="0 0 80 108" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 8 C18 8 12 8 10 15 C8 22 10 32 10 32" stroke={s} strokeWidth="4" strokeLinecap="round"/>
      <path d="M54 8 C54 8 60 8 62 15 C64 22 62 32 62 32" stroke={s} strokeWidth="4" strokeLinecap="round"/>
      <circle cx="18" cy="6" r="4.5" fill={f} stroke={s} strokeWidth="2.5"/>
      <circle cx="54" cy="6" r="4.5" fill={f} stroke={s} strokeWidth="2.5"/>
      <path d="M10 32 C10 46 36 48 36 60" stroke={s} strokeWidth="4" strokeLinecap="round"/>
      <path d="M62 32 C62 46 36 48 36 60" stroke={s} strokeWidth="4" strokeLinecap="round"/>
      <path d="M36 60 L36 78" stroke={s} strokeWidth="4" strokeLinecap="round"/>
      <path d="M36 78 Q36 95 52 98" stroke={s} strokeWidth="4" strokeLinecap="round" fill="none"/>
      <circle cx="52" cy="100" r="8" fill={f} stroke={s} strokeWidth="2.5"/>
      <circle cx="52" cy="100" r="3.5" fill={s} opacity="0.5"/>
    </svg>
  );
}

/* Medical Cross SVG doodle */
function MedicalCross({ size = 60, alpha = 0.18 }) {
  const s = `rgba(200,0,26,${alpha})`;
  const f = `rgba(200,0,26,${alpha * 0.3})`;
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="32" y="8" width="16" height="64" rx="8" fill={f} stroke={s} strokeWidth="2"/>
      <rect x="8" y="32" width="64" height="16" rx="8" fill={f} stroke={s} strokeWidth="2"/>
      <circle cx="40" cy="40" r="38" fill="none" stroke={s} strokeWidth="1.5" opacity="0.5"/>
    </svg>
  );
}

/* Heartbeat SVG doodle */
function Heartbeat({ size = 100, alpha = 0.15 }) {
  const s = `rgba(200,0,26,${alpha})`;
  return (
    <svg width={size} height={size * 0.6} viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 36 L30 36 L35 20 L45 52 L55 8 L65 44 L75 28 L90 36 L120 36" 
            stroke={s} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="30" cy="36" r="2" fill={s}/>
      <circle cx="90" cy="36" r="2" fill={s}/>
    </svg>
  );
}

/* Prescription Pad SVG doodle */
function PrescriptionPad({ size = 70, alpha = 0.12 }) {
  const s = `rgba(200,0,26,${alpha})`;
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 80 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="8" width="56" height="80" rx="4" fill="none" stroke={s} strokeWidth="2"/>
      <line x1="20" y1="20" x2="60" y2="20" stroke={s} strokeWidth="1.5"/>
      <line x1="20" y1="30" x2="50" y2="30" stroke={s} strokeWidth="1.5"/>
      <line x1="20" y1="40" x2="55" y2="40" stroke={s} strokeWidth="1.5"/>
      <path d="M20 50 Q30 48 40 50 T60 50" stroke={s} strokeWidth="1.5" fill="none"/>
      <circle cx="25" cy="65" r="8" fill="none" stroke={s} strokeWidth="1.5"/>
      <path d="M25 61 L25 69 M21 65 L29 65" stroke={s} strokeWidth="1.5"/>
    </svg>
  );

}

export default function DNALoginPage() {
  const [showPwd, setShowPwd]   = useState(false);
  const [remember, setRemember] = useState(false);
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);
  const [success, setSuccess]   = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSuccess(true); }, 1900);
  };

  return (
    <div className="dna-page">

      {/* ══════════ LEFT PANEL ══════════ */}
      <div className="dna-left">
        {/* Background decorations */}
        <div className="deco-c1" />
        <div className="deco-c2" />
        <div className="deco-c3" />

        {/* Medical Doodle Decorations */}
        <div className="medical-doodles">
          <div className="doodle stethoscope-doodle">
            <Stethoscope size={70} alpha={0.8} />
          </div>
          <div className="doodle medical-cross-doodle">
            <MedicalCross size={55} alpha={0.75} />
          </div>
          <div className="doodle heartbeat-doodle">
            <Heartbeat size={90} alpha={0.7} />
          </div>
          <div className="doodle prescription-doodle">
            <PrescriptionPad size={60} alpha={0.65} />
          </div>
        </div>

        {/* ── BRAND ── */}
        <div className="brand-header">
          <div className="brand-badge">
            <span className="badge-dna">DNA</span>
            <span className="badge-sub">DOCTORS{"\n"}NETWORK</span>
          </div>
          <div className="brand-info">
            <div className="brand-name">Doctors Alliance Network</div>
            <div className="brand-tag">Transforming Healthcare Collaboration</div>
          </div>
        </div>

        {/* ── HERO ── */}
        <div className="hero-section">
          {/* Pill */}
        

          {/* Heading */}
          <div className="hero-heading">
            <span className="h-solid">Doctors.</span>
            <span className="h-italic">Alliance.</span>
            <span className="h-outline">Network.</span>
          </div>

          {/* Description */}
          <p className="hero-desc">
            Access your doctor network and connect with healthcare professionals worldwide
          </p>

         
        </div>

      </div>

      {/* ══════════ RIGHT PANEL ══════════ */}
      <div className="dna-right">
        <div className="right-blob" />
        <div className="right-accent" />
        <div className="right-accent2" />

        <div className="form-card">
          <div className="card-topbar" />

          

          <h2 className="card-title">
            Welcome <em>back,</em><br />Doctor.
          </h2>
          <p className="card-sub">Sign in to your DNA practitioner dashboard</p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label className="field-label">Email Address</label>
              <div className="input-group">
                <div className="input-icon-box">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 7l10 7 10-7"/>
                  </svg>
                </div>
                <input type="email" placeholder="doctor@dnanetwork.org"
                  value={email} onChange={e => setEmail(e.target.value)} autoComplete="email"/>
              </div>
            </div>

            <div className="field">
              <label className="field-label">Password</label>
              <div className="input-group">
                <div className="input-icon-box">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>
                  </svg>
                </div>
                <input type={showPwd ? "text" : "password"} placeholder="Enter your password"
                  value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password"/>
                <button type="button" className="eye-btn" onClick={() => setShowPwd(!showPwd)}>
                  {showPwd ? (
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="form-row">
              
              <a href="#" className="link-red text-red-500">Forgot password?</a>
            </div>

            <button type="submit"
              className={`btn-primary${success ? " btn-success" : ""}`}
              disabled={loading || success}>
              {success ? (
                <><span>Access Granted</span><span className="btn-icon">✓</span></>
              ) : loading ? (
                <><span>Verifying...</span><span className="btn-spin btn-icon">⟳</span></>
              ) : (
                <><span>Sign In to Portal</span><span className="btn-icon">→</span></>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
