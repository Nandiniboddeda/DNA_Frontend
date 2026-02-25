import { useState, useEffect, useRef } from "react";

const FAQS = [
  { q:"1. How do I log in?",   a:"To log in, you must first complete the registration process,Click on the Register button and fill in all the required details in the registration form.After submitting the form, you will be redirected to a QR code payment page.Complete the payment and upload a screenshot of the transaction along with the transaction ID.Submit the payment details for verification.Our team will review and verify your payment. Once approved, you will receive a confirmation email. After receiving the confirmation, you can log in using your registered credentials." },
  { q:"2.Who can join the platform?",           a:`Our platform is exclusively designed for verified medical professionals. Registered doctors, specialists, and approved healthcare practitioners can create an account, connect with peers, join chapters, and attend events. We maintain a verification process to ensure a trusted and professional community.` },
  { q:"3. How does following and networking work?",     a:"Doctors can follow other professionals across specialties to stay updated with their activities, insights, and event participation. This enables meaningful professional connections, collaboration opportunities, and knowledge sharing within a secure medical-only network." },
];

export default function FAQ({ useReveal }) {
  const [open, setOpen] = useState(0);
  const ref = useRef(null);
  useEffect(() => { if (ref.current) useReveal(ref.current); }, []);

  return (
    <section id="cs-faq" className="cs-section" ref={ref} style={{ background:"#fff" }}>
      <div className="cs-container" style={{
        display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center",
      }}>
        {/* Accordion */}
        <div className="cs-reveal-left" style={{ display:"flex", flexDirection:"column", gap:22 }}>
          <span className="cs-label">Question Answers</span>
          <h2 className="cs-heading">You Have Questions<br/>We Have Answers</h2>

          <div style={{ marginTop:8 }}>
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={i} onClick={() => setOpen(isOpen ? -1 : i)}
                     style={{
                       border:`1px solid ${isOpen ? "var(--c-primary)" : "rgba(220,0,0,0.15)"}`,
                       borderRadius:8, marginBottom:12, overflow:"hidden", cursor:"pointer",
                       boxShadow: isOpen ? "0 6px 24px rgba(220,0,0,0.1)" : "none",
                       transition:"border-color 0.3s, box-shadow 0.3s",
                     }}>
                  <div style={{
                    display:"flex", justifyContent:"space-between", alignItems:"center",
                    padding:"17px 20px", gap:12,
                    fontSize:"0.78rem", fontWeight:700, letterSpacing:"0.07em",
                    color: isOpen ? "var(--c-primary)" : "#333",
                    transition:"color 0.3s",
                  }}>
                    <span>{f.q}</span>
                    <span style={{
                      width:28, height:28, borderRadius:"50%",
                      border:`1.5px solid ${isOpen ? "var(--c-primary)" : "#ccc"}`,
                      display:"flex", alignItems:"center", justifyContent:"center",
                      fontSize:"1.1rem", flexShrink:0,
                      background: isOpen ? "var(--c-grad)" : "transparent",
                      color: isOpen ? "#fff" : "#666",
                      transition:"all 0.3s",
                    }}>{isOpen ? "−" : "+"}</span>
                  </div>
                  <div style={{
                    maxHeight: isOpen ? "200px" : "0",
                    overflow:"hidden",
                    transition:"max-height 0.4s ease",
                  }}>
                    <p style={{ padding:"0 20px 18px", fontSize:"0.9rem", color:"#666", lineHeight:1.7 }}>{f.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Image */}
        <div className="cs-reveal-right" style={{ position:"relative" }}>
          {/* Decorative shapes */}
          <div style={{
            position:"absolute", top:-18, left:-18, width:70, height:70,
            background:"var(--c-grad)", zIndex:0, borderRadius:4,
            clipPath:"polygon(0 0, 100% 0, 0 100%)", opacity:0.7,
          }}/>
          <img
            src="https://plus.unsplash.com/premium_photo-1673953509986-9b2bfe934ae5?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="FAQ"
            style={{ width:"100%", height:460, objectFit:"cover", borderRadius:12, position:"relative", zIndex:1, boxShadow:"var(--shadow-dark)" }}
          />
          <div style={{
            position:"absolute", bottom:-14, right:-14, width:56, height:56,
            background:"rgba(220,0,0,0.3)", borderRadius:6, zIndex:0,
          }}/>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){ #cs-faq .cs-container{grid-template-columns:1fr!important;gap:50px!important} }
        @media(max-width:560px){ #cs-faq img{height:300px!important} }
      `}</style>
    </section>
  );
}
