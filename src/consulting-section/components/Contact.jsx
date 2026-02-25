import { useState, useEffect, useRef } from "react";

export default function Contact({ useReveal }) {
  const ref = useRef(null);
  const [form, setForm] = useState({ name:"", phone:"", email:"", location:"", message:"" });
  useEffect(() => { if (ref.current) useReveal(ref.current); }, []);
  const set = e => setForm({ ...form, [e.target.name]: e.target.value });

  const inputStyle = {
    padding:"13px 16px",
    background:"rgba(255,255,255,0.06)",
    border:"1px solid rgba(255,255,255,0.1)",
    borderRadius:8, color:"#fff",
    fontSize:"0.88rem", fontFamily:"var(--font-body)",
    outline:"none", transition:"border-color 0.3s, background 0.3s",
    width:"100%",
  };

  return (
    <section id="cs-contact" ref={ref} style={{ minHeight:580 }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1.6fr", minHeight:580 }}>
        {/* Left: red gradient */}
        <div className="cs-reveal-left" style={{
          background:"var(--c-grad)", position:"relative", overflow:"hidden",
          display:"flex", alignItems:"flex-end", justifyContent:"center",
        }}>
          {/* Grid overlay */}
          <div style={{
            position:"absolute", inset:0, pointerEvents:"none",
            backgroundImage:"repeating-linear-gradient(45deg,rgba(255,255,255,0.03) 0px,rgba(255,255,255,0.03) 1px,transparent 1px,transparent 24px),repeating-linear-gradient(-45deg,rgba(255,255,255,0.03) 0px,rgba(255,255,255,0.03) 1px,transparent 1px,transparent 24px)",
          }}/>
          {/* Vertical text */}
          <div style={{
            position:"absolute", left:16, top:"50%",
            transform:"translateY(-50%) rotate(-90deg)",
            fontFamily:"var(--font-heading)", fontSize:"clamp(2rem,5vw,3.5rem)",
            fontWeight:800, color:"rgba(255,255,255,0.1)",
            letterSpacing:"0.12em", whiteSpace:"nowrap", pointerEvents:"none",
          }}>GET A QUOTE</div>
          <img
            src="https://plus.unsplash.com/premium_vector-1765717726207-36af5c0122a8?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="consultant"
            style={{ position:"relative", zIndex:1, width:"100%", maxHeight:580, objectFit:"cover", objectPosition:"top" }}
          />
        </div>

        {/* Right: dark form */}
        <div className="cs-reveal-right" style={{
          background:"var(--c-dark)", padding:"80px 60px", display:"flex", alignItems:"center",
        }}>
          <div style={{ width:"100%", maxWidth:580 }}>
            <span className="cs-label cs-label--light">Contact Us</span>
            <h2 className="cs-heading cs-heading--light" style={{ marginBottom:32 }}>Get In Touch With Us</h2>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
              {[
                { name:"name",     ph:"Your Name" },
                { name:"phone",    ph:"Phone Number" },
                { name:"email",    ph:"Email Address" },
                { name:"location", ph:"Location" },
              ].map(f => (
                <input key={f.name} type="text" name={f.name} placeholder={f.ph}
                       value={form[f.name]} onChange={set} style={inputStyle}
                       onFocus={e=>{e.target.style.borderColor="var(--c-primary)";e.target.style.background="rgba(220,0,0,0.08)";}}
                       onBlur={e=>{e.target.style.borderColor="rgba(255,255,255,0.1)";e.target.style.background="rgba(255,255,255,0.06)";}}/>
              ))}
              <textarea name="message" placeholder="Your Message" rows={5}
                        value={form.message} onChange={set}
                        style={{ ...inputStyle, gridColumn:"1/-1", resize:"vertical" }}
                        onFocus={e=>{e.target.style.borderColor="var(--c-primary)";e.target.style.background="rgba(220,0,0,0.08)";}}
                        onBlur={e=>{e.target.style.borderColor="rgba(255,255,255,0.1)";e.target.style.background="rgba(255,255,255,0.06)";}}/>
            </div>

            <button className="cs-btn cs-btn--primary" style={{ marginTop:4 }}>
              SUBMIT <span style={{ transition:"transform 0.3s" }}>→</span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){
          #cs-contact > div{grid-template-columns:1fr!important}
          #cs-contact .cs-reveal-right{padding:60px 36px!important}
        }
        @media(max-width:560px){
          #cs-contact [style*="grid-template-columns:1fr 1fr"]{grid-template-columns:1fr!important}
          #cs-contact .cs-reveal-right{padding:44px 20px!important}
        }
      `}</style>
    </section>
  );
}
