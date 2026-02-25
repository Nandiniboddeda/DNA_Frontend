import { useEffect, useRef } from "react";

export default function About({ useReveal }) {
  const ref = useRef(null);
  useEffect(() => { if (ref.current) useReveal(ref.current); }, []);

  return (
    <section id="cs-about" className="cs-section" ref={ref} style={{ background:"#fff" }}>
      <div className="cs-container" style={{
        display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center",
      }}>
        {/* Images left */}
        <div className="cs-reveal-left" style={{ position:"relative", height:560 }}>
          {/* Main image */}
          <div style={{ position:"absolute", top:0, left:0, width:"68%" }}>
            <img
              src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=600&q=80"
              alt="meeting"
              style={{ width:"100%", height:350, objectFit:"cover", borderRadius:12, boxShadow:"var(--shadow-dark)" }}
            />
            {/* Vertical red line accent */}
            <div style={{
              position:"absolute", top:-18, right:-10, width:3, height:90,
              background:"linear-gradient(to bottom, var(--c-primary), transparent)",
            }}/>
          </div>
          {/* Second image */}
          <div style={{ position:"absolute", bottom:0, right:0, width:"60%" }}>
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80"
              alt="team"
              style={{ width:"100%", height:250, objectFit:"cover", borderRadius:12, filter:"grayscale(80%)", boxShadow:"var(--shadow-dark)" }}
            />
          </div>
          {/* Badge */}
          {/* <div style={{
            position:"absolute", bottom:52, left:"44%", transform:"translateX(-50%)",
            background:"var(--c-grad)", color:"#fff",
            padding:"16px 22px", borderRadius:10,
            display:"flex", gap:12, alignItems:"center",
            boxShadow:"var(--shadow-red)", zIndex:5,
            clipPath:"polygon(12px 0, 100% 0, 100% 100%, 0 100%, 0 30%, 12px 0)",
          }}>
            <span style={{ fontFamily:"var(--font-heading)", fontSize:"2rem", fontWeight:800, lineHeight:1 }}>+25</span>
            <span style={{ fontSize:"0.82rem", fontWeight:700, lineHeight:1.35 }}>Years<br/>Of Experience</span>
          </div> */}
          {/* Bottom red line */}
          <div style={{
            position:"absolute", bottom:28, left:0, width:110, height:3,
            background:"linear-gradient(to right, var(--c-primary), rgba(220,0,0,0.1))",
            borderRadius:2,
          }}/>
        </div>

        {/* Text right */}
        <div className="cs-reveal-right" style={{ display:"flex", flexDirection:"column", gap:20 }}>
          <span className="cs-label">About Our Company</span>
          <h2 className="cs-heading">DNA</h2>
          <p style={{ fontSize:"0.95rem", lineHeight:1.75, color:"#555" }}>
           At DNA, we are building the future of medical collaboration.
          We are a professional networking platform designed exclusively for doctors to connect, collaborate, and grow together. Our mission is to create a trusted digital ecosystem where medical professionals can follow peers, join specialized chapters, attend industry events, and share knowledge seamlessly.
We believe that healthcare advances faster when doctors are connected. By bringing medical professionals onto one unified platform, we empower them to exchange ideas, stay updated with the latest advancements, and build meaningful professional relationships.
From networking and event participation to chapter creation and community building,
          </p>
          <blockquote style={{
            fontStyle:"italic", color:"var(--c-primary)", fontSize:"1rem",
            lineHeight:1.6, borderLeft:"3px solid var(--c-primary)",
            paddingLeft:16, fontWeight:400,
          }}>
            " DNA is designed to strengthen the medical community — digitally and globally."
          </blockquote>
          {/* CTA row */}
          <div style={{ display:"flex", alignItems:"center", gap:20, flexWrap:"wrap", marginTop:8,color:"white" }}>
            <a href="#cs-services" className="cs-btn cs-btn--primary">READ MORE →</a>
            <div style={{
              display:"flex", alignItems:"center", gap:12,
              background:"#111", padding:"10px 16px", borderRadius:"var(--radius-pill)",
            }}>
              <div style={{ display:"flex" }}>
                {[10,11,12,13].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/40?img=${i}`} alt=""
                       style={{ width:28, height:28, borderRadius:"50%", border:"2px solid #111", objectFit:"cover", marginLeft: i===10?0:-8 }}/>
                ))}
              </div>
              <div>
                <div style={{ color:"#f59e0b", fontSize:"0.72rem" }}>★★★★★</div>
                <div style={{ color:"rgba(255,255,255,0.6)", fontSize:"0.65rem" }}>Original reviews</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){
          #cs-about .cs-container{grid-template-columns:1fr!important; gap:50px!important}
        }
        @media(max-width:560px){
          #cs-about [style*="height:560"]{height:380px!important}
        }
      `}</style>
    </section>
  );
}
