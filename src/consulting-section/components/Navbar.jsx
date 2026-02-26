import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "HOME",     href: "#cs-home" },
  { label: "ABOUT",    href: "#cs-about" },
  { label: "SERVICES", href: "#cs-services" },
  { label: "CASES",    href: "#cs-cases" },
  { label: "TEAM",     href: "#cs-team" },
  { label: "CONTACT",  href: "#cs-contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [active, setActive]       = useState("HOME");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(10,10,10,0.97)" : "rgba(10,10,10,0.85)",
      backdropFilter: "blur(12px)",
      borderBottom: scrolled ? "1px solid rgba(255,0,0,0.2)" : "1px solid transparent",
      transition: "all 0.35s ease",
      boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.5)" : "none",
    }}>
      <div className="cs-container" style={{ display:"flex", alignItems:"center", height:68, gap:32 }}>

        {/* Logo */}
        <a href="#cs-home" style={{ display:"flex", alignItems:"center", gap:10, flexShrink:0 }}>
          <div style={{
            width:36, height:36, borderRadius:8,
            background:"var(--c-grad)", display:"flex", alignItems:"center", justifyContent:"center",
          }}>
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
              <path d="M8 6L16 2L24 6L28 14L24 22L16 26L8 22L4 14Z" fill="rgba(255,255,255,0.9)"/>
              <path d="M12 10L16 8L20 10L22 14L20 18L16 20L12 18L10 14Z" fill="rgba(255,0,0,0.7)"/>
            </svg>
          </div>
          <div style={{ lineHeight:1 }}>
            <div style={{ fontFamily:"var(--font-heading)", fontSize:"1.1rem", fontWeight:700, color:"#fff" }}>Syntax</div>
            <div style={{ fontSize:"0.5rem", letterSpacing:"0.22em", color:"var(--c-primary)", fontWeight:700 }}>CONSULTING</div>
          </div>
        </a>

        {/* Desktop links */}
        <ul style={{ display:"flex", listStyle:"none", gap:28, flex:1, justifyContent:"center" }}
            className="cs-nav-links-desktop">
          {NAV_LINKS.map(l => (
            <li key={l.label}>
              <a href={l.href}
                 onClick={() => setActive(l.label)}
                 style={{
                   fontSize:"0.75rem", fontWeight:700, letterSpacing:"0.1em",
                   color: active === l.label ? "var(--c-primary)" : "rgba(255,255,255,0.75)",
                   position:"relative", paddingBottom:3,
                   transition:"color 0.25s",
                 }}>
                {l.label}
                <span style={{
                  position:"absolute", bottom:0, left:0,
                  height:2, borderRadius:2,
                  background:"var(--c-grad)",
                  width: active === l.label ? "100%" : "0",
                  transition:"width 0.3s ease",
                }}/>
              </a>
            </li>
          ))}
        </ul>

        {/* Phone pill */}
        <div style={{
          display:"flex", alignItems:"center", gap:10, flexShrink:0,
          background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,0,0,0.2)",
          borderRadius:"var(--radius-pill)", padding:"7px 16px",
        }} className="cs-nav-phone">
          <div style={{
            width:32, height:32, borderRadius:"50%",
            background:"var(--c-grad)", display:"flex", alignItems:"center", justifyContent:"center",
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.89 11.65a19.79 19.79 0 01-3.07-8.63A2 2 0 012.81 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L7.09 8.91a16 16 0 006 6l.97-.97a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize:"0.6rem", color:"rgba(255,255,255,0.45)" }}>Have Any Question?</div>
            <div style={{ fontSize:"0.8rem", fontWeight:700, color:"#fff" }}>+61 3 8376 6284</div>
          </div>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="cs-hamburger"
          style={{ display:"none", flexDirection:"column", gap:5, background:"none", padding:4 }}
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display:"block", width:24, height:2,
              background: "#fff", borderRadius:2,
              transition:"all 0.3s ease",
              transform: menuOpen
                ? i===0 ? "rotate(45deg) translate(5px,5px)"
                  : i===2 ? "rotate(-45deg) translate(5px,-5px)" : "scaleX(0)"
                : "none",
              opacity: menuOpen && i===1 ? 0 : 1,
            }}/>
          ))}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div style={{
        maxHeight: menuOpen ? "400px" : "0",
        overflow:"hidden",
        background:"rgba(10,10,10,0.98)",
        transition:"max-height 0.4s ease",
        borderTop: menuOpen ? "1px solid rgba(255,0,0,0.15)" : "none",
      }}>
        {NAV_LINKS.map(l => (
          <a key={l.label} href={l.href}
             onClick={() => { setMenuOpen(false); setActive(l.label); }}
             style={{
               display:"block", padding:"14px 24px",
               fontSize:"0.82rem", fontWeight:700, letterSpacing:"0.1em",
               color: active===l.label ? "var(--c-primary)" : "rgba(255,255,255,0.7)",
               borderBottom:"1px solid rgba(255,255,255,0.05)",
               transition:"color 0.25s, background 0.25s",
             }}>
            {l.label}
          </a>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) { .cs-nav-phone { display: none !important; } }
        @media (max-width: 768px) {
          .cs-nav-links-desktop { display: none !important; }
          .cs-hamburger { display: flex !important; margin-left: auto; }
        }
      `}</style>
    </nav>
  );
}
